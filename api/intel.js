// Living intelligence: a self-updating event database.
//  · Cron (vercel.json, every 6h) harvests upcoming events for one city at a time with Claude + web search, in rotation,
//    and alternately re-checks the dates of one curated "check timing" event. Each re-sighting raises an item's score.
//  · Coaches confirm, correct, rate and add events (crowd learning); scores rise and fall; weak items are hidden.
//  · GET returns what the engine has learned for a city (or the latest across Africa) plus engine status.
// Needs SUPABASE_URL, SUPABASE_SERVICE_KEY (tables in SETUP.md) and ANTHROPIC_API_KEY. CRON_SECRET protects the harvester.
const { CITIES } = require("../lib/cities");
// Professions DeoCoach serves; harvested items carry "pro:<k>" tags in niches so each profession sees its own calls.
const PROK = ["coach","trainer","facilitator","mentor","speaker","mc","consultant"];
// Speaking sweep order: David's home markets first, then every other city.
const SPK_FIRST = ["london","lagos","cardiff","manchester","abuja","birmingham","washington","geneva","nairobi","accra","jhb","dubai","nyc","toronto","kigali","cpt","ph","atlanta","houston","dublin"];
const SPK_ORDER = SPK_FIRST.concat(CITIES.map((c) => c[0]).filter((i) => !SPK_FIRST.includes(i)));
const SPK_THEMES = "leadership, the future and foresight, AI and technology, digital transformation, negotiation, cybersecurity, fintech and money, careers and the future of work, HR, entrepreneurship and SMEs, women in leadership, youth, faith and ministry, wellbeing";
const CHECK = [["pmi27","PMI Global Summit Series Africa 2027"],["ciod27","CIoD Nigeria Annual Directors Conference 2027"],["cipm27","CIPM Nigeria International Conference and Exhibition 2027"],["nes27","Nigerian Economic Summit 2027"],["wimbiz27","WIMBIZ Annual Conference 2027"],["aun27","African Union Summit February 2027"],["wef27","World Economic Forum on Africa 2027"],["ahe27","Africa Health ExCon 2027"],["lfw27","Lagos Fashion Week 2027"],["atf27","Africa Tech Festival 2027"],["cict27","Cairo ICT 2027"],["hgc26","RCCG Holy Ghost Congress December 2026"],["ican","ICAN Annual Accountants Conference 2027"],["nba","Nigerian Bar Association Annual General Conference 2027"],["ipmsa","IPM South Africa Annual Convention 2027"],["bmf","Black Management Forum annual conference 2027"],["ihrm","IHRM Kenya Annual National HR Congress 2027"],["aew","African Energy Week 2027"],["agrf","Africa Food Systems Forum 2027"],["dli","Deep Learning Indaba 2027"],["sibos","Sibos 2027"],["imfwb","IMF World Bank Spring Meetings 2027"],["adipec","ADIPEC 2027"],["ceraweek","CERAWeek 2027"],["pdac","PDAC Convention 2027"],["mwc","MWC Barcelona 2027"],["gitexg","GITEX Global 2027"],["wha","World Health Assembly 2027"],["unga","UN General Assembly high-level week 2027"],["afdbam","AfDB Annual Meetings 2027"],["cannes","Cannes Lions 2027"],["iba","IBA Annual Conference 2027"],["mipim","MIPIM 2027"],["itb","ITB Berlin 2027"],["wtm","WTM London 2027"],["travind","Africa's Travel Indaba 2027"],["cop","COP32 climate conference 2027"],["iataagm","IATA AGM 2027"]];
const INDS = [["fin","Banking & financial services"],["ins","Insurance & pensions"],["energy","Oil, gas & power"],["mining","Mining & metals"],["tech","Telecoms & technology"],["fmcg","FMCG & manufacturing"],["health","Health & pharma"],["pub","Government & public sector"],["dev","Development, DFIs & NGOs"],["edu","Education & universities"],["agri","Agriculture & food"],["creative","Creative, media & entertainment"],["legal","Legal & professional services"],["faith","Faith & ministry"],["realestate","Real estate & construction"],["logistics","Transport, logistics & aviation"],["tourism","Hospitality & tourism"],["retail","Retail & e-commerce"]];
const NICHES = ["career","global","mgr","exec","sales","money","sme","faith","youth","ai","gov","family","women","coach","well","green","creative"];
const clean = (s, n) => String(s || "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
const keyOf = (name, start, city) => (clean(name, 140).toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\b(20\d\d|the|annual|edition|\d+(st|nd|rd|th))\b/g, "").replace(/\s+/g, " ").trim().slice(0, 80)) + "|" + String(start || "").slice(0, 7) + "|" + city;
const hits = new Map();
async function claude(prompt) {
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 50000);
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", signal: ctl.signal, headers: { "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: process.env.EVENTS_MODEL || process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5", max_tokens: 3000, tools: [{ type: "web_search_20250305", name: "web_search", max_uses: 5 }], messages: [{ role: "user", content: prompt }] }) });
    const j = await r.json(); if (!r.ok) throw new Error("upstream");
    const t = (j.content || []).filter((c) => c.type === "text").map((c) => c.text).join(""); const m = t.match(/[\[{][\s\S]*[\]}]/); return m ? JSON.parse(m[0]) : null;
  } finally { clearTimeout(tm); }
}
module.exports = async (req, res) => {
  const { SUPABASE_URL: url, SUPABASE_SERVICE_KEY: key } = process.env;
  if (!url || !key) return res.status(503).json({ error: "not configured" });
  const H = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  const db = (path, o = {}) => fetch(`${url}/rest/v1/${path}`, { ...o, headers: { ...H, ...(o.headers || {}) } });
  const today = new Date().toISOString().slice(0, 10);
  const getState = async () => { const r = await db("deocoach_intel_state?k=eq.engine&select=v"); const j = await r.json(); return (j[0] && j[0].v) || { i: 0, c: 0, runs: 0 }; };
  const setState = (v) => db("deocoach_intel_state", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ k: "engine", v }) });
  // Requested cities: anyone can ask for a city the 250 don't cover; it joins the sweep at the front of the queue.
  const getReq = async () => { const r = await db("deocoach_intel_state?k=eq.cityreq&select=v"); const j = await r.json(); return ((j[0] && j[0].v) || { list: [] }).list || []; };
  const setReq = (list) => db("deocoach_intel_state", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ k: "cityreq", v: { list } }) });
  async function learn(item) { // upsert with reinforcement: every re-sighting raises seen and score
    const r = await db(`deocoach_intel?key=eq.${encodeURIComponent(item.key)}&select=id,seen,score,niches`); const ex = (await r.json())[0];
    if (ex) return db(`deocoach_intel?id=eq.${ex.id}`, { method: "PATCH", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ niches: item.niches && item.niches.length ? Array.from(new Set([...(ex.niches || []), ...item.niches])).slice(0, 16) : undefined, seen: ex.seen + 1, score: ex.score + (item.confidence === "confirmed" ? 2 : 1), last_seen: new Date().toISOString(), url: item.url || undefined, end_date: item.end_date, confidence: item.confidence }) });
    return db("deocoach_intel", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify(item) });
  }
  // ---------- HARVEST (cron) ----------
  if (req.query.cron !== undefined) {
    const secret = process.env.CRON_SECRET; const auth = req.headers.authorization || "";
    if (secret && auth !== `Bearer ${secret}`) return res.status(401).end();
    if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: "AI not configured" });
    const st = await getState(); const speak = req.query.task === "speak", pros = req.query.task === "pros", buyers = req.query.task === "buyers";
    const REQ = await getReq(); const ALLC = CITIES.concat(REQ.map((r) => [r.id, r.n, r.c])); const sweepT = speak ? "s" : pros ? "p" : buyers ? "b" : "h";
    const pend = REQ.find((r) => !(r.done || {})[sweepT]); // a requested city not yet swept by this sweep jumps the queue
    const markDone = async () => { if (pend) { pend.done = Object.assign({}, pend.done, { [sweepT]: new Date().toISOString().slice(0, 10) }); await setReq(REQ); } }; if (!speak && !pros && !buyers) st.runs = (st.runs || 0) + 1; let learned = 0, task = "";
    try {
      if (buyers) { // buyers sweep: who spends on consulting, training and coaching, one industry in one city at a time (own cron, every 3h); re-sightings raise an organisation's score
        const BC = SPK_FIRST.slice(0, 12), bx = st.bx || 0; st.bx = bx + 1; let LN = ""; if (bx % 2 === 1) { try { const rn = await db("deocoach_intel_state?k=eq.niches&select=v"); const vn = ((await rn.json())[0] || {}).v || { f: {} }; const all = []; for (const [fid, m] of Object.entries(vn.f || {})) for (const [lab, c] of Object.entries(m)) if (c >= 2) all.push([lab, c]); all.sort((x, y) => y[1] - x[1]); if (all.length) LN = all[Math.floor(bx / 2) % Math.min(all.length, 25)][0]; } catch (e) {} } // every other buyers sweep adopts a niche members asked for const [iid, iname] = INDS[bx % INDS.length]; const cid = BC[Math.floor(bx / INDS.length) % BC.length]; const [, cn, cc] = ALLC.find((c) => c[0] === cid) || [cid, cid, ""]; task = "buyers " + iname + " in " + cn; if (LN) task += " · member niche: " + LN;
        const out = await claude(`Today is ${today}. Use web search to find the organisations in or near ${cn}, ${cc} in the ${iname} industry that spend most on outside consulting, training, coaching and advisory work, and those emerging as new spenders.${LN ? ` This sweep gives special attention to buyers of "${LN}" work, a niche DeoCoach members asked for.` : ""} Use annual reports, procurement notices, budgets, expansion news and funding announcements. Name organisations only, never individuals; never invent; at most 10.
Reply with ONLY a JSON array: [{"name":"","type":"","tier":1-5,"spend_band":"estimate per year","signals":"why they are spending now","wtb":0-100,"emerging":true|false,"url":""}]. tier 1 = largest budgets, 5 = smallest.`);
        for (const e of Array.isArray(out) ? out : []) {
          if (!e || !e.name) continue; const t = Math.max(1, Math.min(5, Math.round(+e.tier || 3))), w = Math.max(0, Math.min(100, Math.round(+e.wtb || 50)));
          await learn({ key: keyOf(e.name, "buyer", cid + ":" + iid), kind: "buyer", city: cid, name: clean(e.name, 140), start_date: today, end_date: "2099-12-31", venue: clean(e.type, 140), url: /^https?:\/\//.test(e.url || "") ? clean(e.url, 400) : "", audience: clean([e.spend_band, e.signals].filter(Boolean).join(" · "), 200), niches: ["tier:" + t, "wtb:" + w].concat(e.emerging ? ["emerging"] : []).concat(LN ? ["focus:" + LN.slice(0, 50)] : []), industries: [iid], mag: Math.max(1, Math.round(w / 10)), confidence: "announced" }); learned++;
        }
      } else if (speak) { // speaking sweep: calls for speakers, keynote slots, TEDx, podcasts, one city at a time (own cron, every 2h)
        const cid = pend ? pend.id : SPK_ORDER[(st.s || 0) % SPK_ORDER.length]; if (!pend) st.s = (st.s || 0) + 1; const [, cn, cc] = ALLC.find((c) => c[0] === cid); task = "speaking " + cn; await markDone();
        const out = await claude(`Today is ${today}. Use web search to find real speaking opportunities in or near ${cn}, ${cc} in the next 12 months: open calls for speakers, papers or proposals; speaker applications and nominations; conferences, summits and festivals announcing keynote speakers, panels or moderators; TEDx events taking speaker nominations; corporate, government, church and ministry, and university events that book external speakers; podcasts, radio or TV shows inviting guests; and events looking for an MC, master of ceremonies, compère, host or moderator (conferences, summits, galas, awards nights, launches and church conventions). Topics: ${SPK_THEMES}. Include only items stated on a web page; never invent; prefer the organiser's or call's own page; at most 10. Give the application or call-for-speakers deadline when one is stated.
Reply with ONLY a JSON array: [{"name":"","start":"YYYY-MM-DD","end":"YYYY-MM-DD","deadline":"YYYY-MM-DD or empty","how":"cfp|apply|nominate|invite|podcast|mc","venue":"","url":"","audience":"who attends","topics":"short list of themes","niches":["one or more of: ${NICHES.join(", ")}"],"industries":["one or more of: ${INDS.map((i) => i[0]).join(", ")}"],"magnitude":1-10,"confidence":"confirmed|announced"}]. For a podcast or show with no event date, use today's date as start. magnitude = how influential the audience is.`);
        for (const e of Array.isArray(out) ? out : []) {
          if (!e || !e.name) continue; const pod = e.how === "podcast"; let start = /^\d{4}-\d{2}-\d{2}$/.test(String(e.start || "")) ? e.start : pod ? today : "";
          if (!start) continue; let end = /^\d{4}-\d{2}-\d{2}$/.test(String(e.end || "")) ? e.end : start; if (pod && end <= today) end = new Date(Date.now() + 180 * 864e5).toISOString().slice(0, 10);
          const dl = /^\d{4}-\d{2}-\d{2}$/.test(String(e.deadline || "")) ? e.deadline : ""; if (end < today || (dl && dl < today)) continue;
          const how = ["cfp", "apply", "nominate", "invite", "podcast", "mc"].includes(e.how) ? e.how : "invite";
          await learn({ key: keyOf(e.name, start, cid), kind: "speak", city: cid, name: clean(e.name, 140), start_date: start, end_date: end, venue: clean(e.venue, 140), url: /^https?:\/\//.test(e.url || "") ? clean(e.url, 400) : "", audience: clean([e.audience, e.topics ? "Topics: " + e.topics : ""].filter(Boolean).join(" · "), 200), niches: (Array.isArray(e.niches) ? e.niches : []).filter((x) => NICHES.includes(x)).slice(0, 5).concat(["pro:speaker", "how:" + how], how === "mc" ? ["pro:mc"] : [], dl ? ["dl:" + dl] : []), industries: (Array.isArray(e.industries) ? e.industries : []).filter((x) => INDS.some((i) => i[0] === x)).slice(0, 4), mag: Math.max(1, Math.min(10, Math.round(+e.magnitude || 5))), confidence: e.confidence === "confirmed" ? "confirmed" : "announced" }); learned++;
        }
      } else if (pros) { // industry sweep for trainers, facilitators, coaches, mentors and consultants (own cron, hourly; work-to-win and own-industry alternate per city)
        const pf = st.pf || 0; if (!pend) st.pf = pf + 1; const own = !pend && pf % 2 === 1; const cid = pend ? pend.id : SPK_ORDER[Math.floor(pf / 2) % SPK_ORDER.length]; st.p = Math.floor(((st.pf || 0) + 1) / 2); const [, cn, cc] = ALLC.find((c) => c[0] === cid); await markDone(); task = (own ? "own-industry " : "industry ") + cn;
        const out = await claude(own ? `Today is ${today}. Use web search to find each profession's OWN industry events in or near ${cn}, ${cc} in the next 12 months: conferences, conventions, festivals, awards, masterclasses and association meetings for the professions themselves. Trainers and L&D professionals (ATD, CIPD, Learning Technologies, training and L&D summits); facilitators (IAF, facilitation summits and festivals); coaches (ICF, EMCC, Association for Coaching, coaching conferences and awards); mentors (mentoring conferences and networks); consultants (MCA, CMC, Institute of Consulting, consulting summits and awards); speakers (NSA, PSA, Global Speakers Federation, speaker summits and showcases); MCs and event hosts (events-industry shows, planners' expos and awards such as IMEX, MPI and ILEA, and wedding and event fairs). Include only items stated on a web page; never invent; prefer the organiser's page; at most 10.
Reply with ONLY a JSON array: [{"name":"","start":"YYYY-MM-DD","end":"YYYY-MM-DD","deadline":"YYYY-MM-DD or empty","how":"own","venue":"","url":"","audience":"which profession it serves","pros":["one or more of: trainer, facilitator, coach, mentor, consultant, speaker, mc"],"niches":["one or more of: ${NICHES.join(", ")}"],"industries":["one or more of: ${INDS.map((i) => i[0]).join(", ")}"],"magnitude":1-10,"confidence":"confirmed|announced"}]. deadline = early-bird, speaker-application or awards-entry deadline if stated.` : `Today is ${today}. Use web search to find real industry events and open calls in or near ${cn}, ${cc} in the next 12 months for trainers, facilitators, coaches, mentors and consultants: learning and development, HR and people, training and capacity-building conferences; coaching, mentoring and facilitation conferences and summits; professional body events (CIPD, ATD, SHRM, ICF, EMCC, IAF, CMI, institutes of directors and management); calls for trainers, facilitators, workshop leaders, mentors and session proposals; accelerator and programme mentor calls; and sector summits that hire consultants and facilitators. Include only items stated on a web page; never invent; prefer the organiser's page; at most 10. Give the application or proposal deadline when one is stated.
Reply with ONLY a JSON array: [{"name":"","start":"YYYY-MM-DD","end":"YYYY-MM-DD","deadline":"YYYY-MM-DD or empty","how":"cfp|apply|invite|attend","venue":"","url":"","audience":"who attends","pros":["one or more of: trainer, facilitator, coach, mentor, consultant, speaker"],"niches":["one or more of: ${NICHES.join(", ")}"],"industries":["one or more of: ${INDS.map((i) => i[0]).join(", ")}"],"magnitude":1-10,"confidence":"confirmed|announced"}]. how: cfp = call for proposals or sessions, apply = apply to take part as trainer/facilitator/mentor, invite = the organiser books outside professionals, attend = an industry event worth attending to win work.`);
        for (const e of Array.isArray(out) ? out : []) {
          if (!e || !e.name || !/^\d{4}-\d{2}-\d{2}$/.test(String(e.start || ""))) continue; const end = /^\d{4}-\d{2}-\d{2}$/.test(String(e.end || "")) ? e.end : e.start;
          const dl = /^\d{4}-\d{2}-\d{2}$/.test(String(e.deadline || "")) ? e.deadline : ""; if (end < today || (dl && dl < today)) continue;
          const how = own ? "own" : ["cfp", "apply", "invite", "attend"].includes(e.how) ? e.how : "attend"; const pr = (Array.isArray(e.pros) ? e.pros : []).filter((x) => PROK.includes(x)).slice(0, 5);
          await learn({ key: keyOf(e.name, e.start, cid), kind: "pros", city: cid, name: clean(e.name, 140), start_date: e.start, end_date: end, venue: clean(e.venue, 140), url: /^https?:\/\//.test(e.url || "") ? clean(e.url, 400) : "", audience: clean(e.audience, 200), niches: (Array.isArray(e.niches) ? e.niches : []).filter((x) => NICHES.includes(x)).slice(0, 5).concat((pr.length ? pr : ["trainer", "facilitator"]).map((x) => "pro:" + x), ["how:" + how], dl ? ["dl:" + dl] : []), industries: (Array.isArray(e.industries) ? e.industries : []).filter((x) => INDS.some((i) => i[0] === x)).slice(0, 4), mag: Math.max(1, Math.min(10, Math.round(+e.magnitude || 5))), confidence: e.confidence === "confirmed" ? "confirmed" : "announced" }); learned++;
        }
      } else if (st.runs % 3 === 0 && !pend) { // harvest an industry, Africa + worldwide
        const [iid, iname] = INDS[(st.d || 0) % INDS.length]; st.d = (st.d || 0) + 1; task = "industry " + iname;
        const ids = CITIES.map((c) => c[0] + "=" + c[1]).join(", ");
        const out = await claude(`Today is ${today}. Use web search to find the most important upcoming events in the next 12 months where the power brokers of the ${iname} industry gather — in Africa and worldwide (summits, conferences, expos, annual meetings, industry weeks). Include only events with dates stated on a web page; never invent; prefer the organiser's page; at most 10; include at least 4 in Africa if they exist.
Reply with ONLY a JSON array: [{"name":"","start":"YYYY-MM-DD","end":"YYYY-MM-DD","city":"city name","country":"","venue":"","url":"","audience":"which decision-makers attend","magnitude":1-10,"confidence":"confirmed|announced"}].`);
        for (const e of Array.isArray(out) ? out : []) {
          if (!e || !e.name || !/^\d{4}-\d{2}-\d{2}$/.test(String(e.start || "")) || String(e.end || e.start) < today) continue;
          const hit = CITIES.find((c) => c[1].toLowerCase() === String(e.city || "").toLowerCase()); const cid = hit ? hit[0] : "global";
          await learn({ key: keyOf(e.name, e.start, cid), kind: "event", city: cid, name: clean(e.name, 140), start_date: e.start, end_date: /^\d{4}-\d{2}-\d{2}$/.test(String(e.end || "")) ? e.end : e.start, venue: clean([e.venue, hit ? "" : [e.city, e.country].filter(Boolean).join(", ")].filter(Boolean).join(" · "), 160), url: /^https?:\/\//.test(e.url || "") ? clean(e.url, 400) : "", audience: clean(e.audience, 200), niches: [], industries: [iid], mag: Math.max(1, Math.min(10, Math.round(+e.magnitude || 6))), confidence: e.confidence === "confirmed" ? "confirmed" : "announced" }); learned++;
        }
      } else if (st.runs % 3 === 1 || pend) { // harvest a city (requested cities first)
        const [cid, cn, cc] = pend ? [pend.id, pend.n, pend.c] : CITIES[st.i % CITIES.length]; if (!pend) st.i = (st.i || 0) + 1; task = "harvest " + cn; await markDone();
        const out = await claude(`Today is ${today}. Use web search to find real upcoming events in or near ${cn}, ${cc} in the next 12 months where coaches, trainers, facilitators, mentors, professional speakers and consultants (executive, leadership, strategy, GRC, AI governance, HR, career, SME, faith, youth, wellbeing, women's leadership, AI-readiness, creative-economy) could meet clients, buyers or partners, or be booked: professional-body conferences, business summits, expos, HR and L&D events, open calls for speakers, training or facilitation tenders, consulting RFPs, EOIs and advisory tenders, mentoring programmes, major faith and community conventions, creative festivals.
Include only events with dates stated on a web page; never invent; prefer the organiser's page; at most 10.
Reply with ONLY a JSON array: [{"name":"","start":"YYYY-MM-DD","end":"YYYY-MM-DD","venue":"","url":"","audience":"","niches":["one or more of: ${NICHES.join(", ")}"],"pros":["which professions this suits most, one or more of: ${PROK.join(", ")}"],"industries":["one or more of: ${INDS.map((i) => i[0]).join(", ")}"],"magnitude":1-10,"confidence":"confirmed|announced"}]. magnitude = how much decision-making power and budget attends (10 = heads of state and CEOs in thousands).`);
        for (const e of Array.isArray(out) ? out : []) {
          if (!e || !e.name || !/^\d{4}-\d{2}-\d{2}$/.test(String(e.start || "")) || String(e.end || e.start) < today) continue;
          await learn({ key: keyOf(e.name, e.start, cid), kind: "event", city: cid, name: clean(e.name, 140), start_date: e.start, end_date: /^\d{4}-\d{2}-\d{2}$/.test(String(e.end || "")) ? e.end : e.start, venue: clean(e.venue, 140), url: /^https?:\/\//.test(e.url || "") ? clean(e.url, 400) : "", audience: clean(e.audience, 200), niches: (Array.isArray(e.niches) ? e.niches : []).filter((x) => NICHES.includes(x)).slice(0, 6).concat((Array.isArray(e.pros) ? e.pros : []).filter((x) => PROK.includes(x)).slice(0, 4).map((x) => "pro:" + x)), industries: (Array.isArray(e.industries) ? e.industries : []).filter((x) => INDS.some((i) => i[0] === x)).slice(0, 4), mag: Math.max(1, Math.min(10, Math.round(+e.magnitude || 5))), confidence: e.confidence === "confirmed" ? "confirmed" : "announced" }); learned++;
        }
      } else { // verify a curated "check timing" item
        const [ref, q] = CHECK[(st.c || 0) % CHECK.length]; st.c = (st.c || 0) + 1; task = "verify " + q;
        const e = await claude(`Today is ${today}. Use web search to find the officially announced dates and city of the next edition of: "${q}". Reply with ONLY JSON: {"found":true|false,"name":"","start":"YYYY-MM-DD","end":"YYYY-MM-DD","city":"","venue":"","url":"","confidence":"confirmed|announced"}. found=false if no page states the dates.`);
        if (e && e.found && /^\d{4}-\d{2}-\d{2}$/.test(String(e.start || "")) && String(e.end || e.start) >= today) {
          await learn({ key: "upd|" + ref + "|" + e.start, kind: "date_update", ref, city: clean(e.city, 60), name: clean(e.name || q, 140), start_date: e.start, end_date: /^\d{4}-\d{2}-\d{2}$/.test(String(e.end || "")) ? e.end : e.start, venue: clean(e.venue, 140), url: /^https?:\/\//.test(e.url || "") ? clean(e.url, 400) : "", confidence: e.confidence === "confirmed" ? "confirmed" : "announced", niches: [], mag: 0 }); learned++;
        }
      }
    } catch (err) { st.err = String(err.message || err).slice(0, 80); }
    // forget: hide items that have ended
    await db(`deocoach_intel?end_date=lt.${today}&status=eq.active`, { method: "PATCH", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ status: "past" }) });
    if (buyers) st.buy = { last: new Date().toISOString(), task, learned: ((st.buy && st.buy.learned) || 0) + learned };
    else if (pros) st.pro = { last: new Date().toISOString(), task, learned: ((st.pro && st.pro.learned) || 0) + learned };
    else if (speak) st.spk = { last: new Date().toISOString(), task, learned: ((st.spk && st.spk.learned) || 0) + learned };
    else { st.last = new Date().toISOString(); st.task = task; st.learned = (st.learned || 0) + learned; } await setState(st);
    return res.status(200).json({ ok: true, task, learned });
  }
  // ---------- READ ----------
  if (req.method === "GET") {
    const city = String(req.query.city || "").replace(/[^a-z]/g, "").slice(0, 20);
    const ind = String(req.query.ind || "").replace(/[^a-z,]/g, "").split(",").filter(Boolean).slice(0, 18);
    const pro = PROK.includes(String(req.query.pro || "")) ? String(req.query.pro) : "";
    const sel = "select=id,kind,ref,city,industries,name,start_date,end_date,venue,url,audience,niches,mag,confidence,score,seen,votes,first_seen,last_seen&status=eq.active&score=gt.-3&end_date=gte." + today;
    const q = pro ? `deocoach_intel?${sel}&niches=cs.%7Bpro:${pro}%7D${city ? `&city=eq.${city}` : ""}&order=score.desc,start_date.asc&limit=${city ? 100 : 400}`
      : `deocoach_intel?${sel}${city ? `&or=(city.eq.${city},kind.eq.date_update)` : ind.length ? `&or=(industries.ov.{${ind.join(",")}},kind.eq.date_update)` : ""}&order=score.desc,start_date.asc&limit=80`;
    if (req.query.kind === "buyer") { const bi = String(req.query.ind || "").replace(/[^a-z]/g, "").slice(0, 20);
      const bq = `deocoach_intel?select=id,city,industries,name,venue,url,audience,niches,mag,score,seen,first_seen,last_seen&kind=eq.buyer&status=eq.active${city ? `&city=eq.${city}` : ""}${bi ? `&industries=cs.{${bi}}` : ""}&order=score.desc&limit=60`;
      const [r2, st2] = await Promise.all([db(bq), getState()]); res.setHeader("Cache-Control", "s-maxage=600"); return res.status(200).json({ buyers: await r2.json(), engine: st2.buy || null }); }
    if (req.query.requested !== undefined) { const L = await getReq(); res.setHeader("Cache-Control", "s-maxage=120"); return res.status(200).json({ requested: L.map((x) => ({ id: x.id, n: x.n, c: x.c, votes: x.votes || 1, swept: Object.keys(x.done || {}).length })) }); }
    const [r, st] = await Promise.all([db(q), getState()]); res.setHeader("Cache-Control", "s-maxage=600");
    return res.status(200).json({ items: await r.json(), engine: { last: st.last || null, task: st.task || "", learned: st.learned || 0, runs: st.runs || 0, cities: CITIES.length, speaking: st.spk || null, speakNext: SPK_ORDER[(st.s || 0) % SPK_ORDER.length], industry: st.pro || null, industryNext: SPK_ORDER[Math.floor((st.pf || 0) / 2) % SPK_ORDER.length], order: SPK_ORDER, sCur: st.s || 0, pCur: Math.floor((st.pf || 0) / 2), harvestCur: st.i || 0, cadence: { speakPerDay: 12, industryCitiesPerDay: 12, harvestPerDay: 4 / 3 } } });
  }
  // ---------- CROWD LEARNING ----------
  if (req.method !== "POST") return res.status(405).end();
  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "anon"; const now = Date.now(); const h = (hits.get(ip) || []).filter((t) => now - t < 3600e3); if (h.length >= 30) return res.status(429).end(); h.push(now); hits.set(ip, h);
  const b = req.body || {};
  if (b.action === "requestcity") { const n = clean(b.city, 40).replace(/[^\p{L} .'-]/gu, "").trim(), c = clean(b.country, 40).replace(/[^\p{L} .'-]/gu, "").trim();
    if (n.length < 2 || c.length < 2) return res.status(400).json({ error: "Please give a city and a country." });
    const core = CITIES.find((x) => x[1].toLowerCase() === n.toLowerCase()); if (core) return res.json({ ok: true, already: true, id: core[0] });
    const L = await getReq(); const ex = L.find((x) => x.n.toLowerCase() === n.toLowerCase() && x.c.toLowerCase() === c.toLowerCase());
    if (ex) { ex.votes = (ex.votes || 1) + 1; await setReq(L); return res.json({ ok: true, id: ex.id, votes: ex.votes }); }
    if (L.length >= 200) return res.status(429).json({ error: "The request list is full this month." });
    const base = ("rq" + n.normalize("NFD").replace(/[^a-zA-Z]/g, "").toLowerCase()).slice(0, 18); let id = base, k = 0; while (L.some((x) => x.id === id) || CITIES.some((x) => x[0] === id)) id = base.slice(0, 16) + String.fromCharCode(97 + (k % 26)) + String.fromCharCode(97 + Math.floor(k++ / 26) % 26);
    L.push({ id: id.slice(0, 20), n, c, votes: 1, ts: new Date().toISOString().slice(0, 10), done: {} }); await setReq(L); return res.json({ ok: true, id: id.slice(0, 20), added: true }); }
  if (b.action === "vote") { const W = { confirm: 2, useful: 1, attended: 2, wrong: -3 }; if (!W[b.v]) return res.status(400).end();
    const id = +b.id; if (!id) return res.status(400).end(); const r = await db(`deocoach_intel?id=eq.${id}&select=id,score,votes`); const ex = (await r.json())[0]; if (!ex) return res.status(404).end();
    const votes = Object.assign({}, ex.votes || {}); votes[b.v] = (votes[b.v] || 0) + 1; const score = ex.score + W[b.v];
    await db(`deocoach_intel?id=eq.${id}`, { method: "PATCH", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ votes, score, status: score <= -3 ? "hidden" : "active" }) }); return res.status(204).end(); }
  if (b.action === "add") { const e = b.event || {}; const city = String(e.city || "").replace(/[^a-z]/g, "").slice(0, 20);
    if (!e.name || !/^\d{4}-\d{2}-\d{2}$/.test(String(e.start || "")) || !city) return res.status(400).end();
    await learn({ key: keyOf(e.name, e.start, city), kind: "crowd", city, name: clean(e.name, 140), start_date: e.start, end_date: /^\d{4}-\d{2}-\d{2}$/.test(String(e.end || "")) ? e.end : e.start, venue: clean(e.venue, 140), url: /^https?:\/\//.test(e.url || "") ? clean(e.url, 400) : "", niches: (NICHES.includes(e.niche) ? [e.niche] : []).concat(PROK.includes(e.pro) ? ["pro:" + e.pro] : [], ["cfp", "apply", "nominate", "invite", "podcast", "mc", "attend", "own"].includes(e.how) ? ["how:" + e.how] : [], /^\d{4}-\d{2}-\d{2}$/.test(String(e.deadline || "")) ? ["dl:" + e.deadline] : []), audience: clean(e.audience, 200), mag: Math.max(1, Math.min(6, Math.round(+e.mag || 4))), confidence: "announced", score: 0 });
    return res.status(204).end(); }
  res.status(400).end();
};
