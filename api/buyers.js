// Buyer Intelligence: who spends on this kind of work, how they buy, who decides (by role), what is coming, and how the consultant ranks.
// POST {niche, industry, place, pro, profile, code} → {full, summary, tiers[], emerging[], tenders[], awards[], groups[], partners[], swot, fit, rank_note, first_moves[], sources[]}
// Full maps for Firm and Gold Card members: code must be in BUYER_ACCESS_CODES (comma-separated) or equal CRON_SECRET (owner). Everyone else gets a preview.
// Organisations only: decision-makers are described by role, never by name. Needs ANTHROPIC_API_KEY.
const hits = new Map();
const clean = (s, n) => String(s || "").replace(/[\u0000-\u0008\u000b-\u001f]/g, " ").trim().slice(0, n);
function parseLoose(t) { // parse the first JSON object; if it was cut off, close open strings, arrays and objects
  const i = t.indexOf("{"); if (i < 0) return null; let s = t.slice(i); try { return JSON.parse(s.slice(0, s.lastIndexOf("}") + 1)); } catch (e) {}
  let st = [], inS = false, esc = false, last = 0;
  for (let k = 0; k < s.length; k++) { const c = s[k]; if (inS) { if (esc) esc = false; else if (c === "\\") esc = true; else if (c === '"') inS = false; continue; }
    if (c === '"') inS = true; else if (c === "{" || c === "[") st.push(c); else if (c === "}" || c === "]") { st.pop(); if (!st.length) { try { return JSON.parse(s.slice(0, k + 1)); } catch (e) { return null; } } } else if (c === ",") last = k; }
  let cut = s.slice(0, last); const st2 = []; inS = false; esc = false;
  for (const c of cut) { if (inS) { if (esc) esc = false; else if (c === "\\") esc = true; else if (c === '"') inS = false; continue; } if (c === '"') inS = true; else if (c === "{" || c === "[") st2.push(c); else if (c === "}" || c === "]") st2.pop(); }
  cut += st2.reverse().map((c) => (c === "{" ? "}" : "]")).join(""); try { return JSON.parse(cut); } catch (e) { return null; } }
const url = (u) => (/^https?:\/\//.test(String(u || "")) ? clean(u, 400) : "");
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const key = process.env.ANTHROPIC_API_KEY; if (!key) return res.status(503).json({ error: "AI not configured" });
  const b = (typeof req.body === "string" ? (() => { try { return JSON.parse(req.body); } catch (e) { return {}; } })() : req.body) || {};
  const codes = String(process.env.BUYER_ACCESS_CODES || "").split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
  const code = clean(b.code, 80).toLowerCase(); const owner = process.env.CRON_SECRET && code && code === String(process.env.CRON_SECRET).toLowerCase();
  // Seminar code: opens the full map for everyone at the 22 Dec seminar, from 6pm UK on 22 Dec until midnight UK on 23 Dec only.
  const EVENT = { code: "seminar22", from: Date.parse("2026-12-22T18:00:00Z"), to: Date.parse("2026-12-24T00:00:00Z") };
  const event = code === EVENT.code && Date.now() >= EVENT.from && Date.now() < EVENT.to;
  const full = !!(code && (owner || codes.includes(code) || event));
  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "anon", now = Date.now(), limit = event ? 3 : full ? 20 : 4;
  const h = (hits.get(ip + full) || []).filter((t) => now - t < 3600e3); if (h.length >= limit) return res.status(429).json({ error: "rate_limited" }); h.push(now); hits.set(ip + full, h);
  const niche = clean(b.niche, 80), ind = clean(b.industry, 80), place = clean(b.place, 80) || "Nigeria", pro = clean(b.pro, 30) || "consultant", role = clean(b.role, 20).toLowerCase() || "consultant";
  // Who the buyer is depends on the role: consultants and trainers sell to organisations; speakers and MCs are booked by organisers.
  const LENS = {
    consultant: "Buyers commission advisory, assurance and delivery work. Tenders, EOIs, framework agreements and panel appointments matter most.",
    coach: "Buyers commission coaching for leaders and teams, mostly through HR, Talent or L&D, plus individuals who pay for themselves.",
    trainer: "Buyers commission training and capacity building: L&D teams, academies, regulators, professional bodies and donor programmes.",
    facilitator: "Buyers commission retreats, workshops, consultations and dialogues: boards, programme teams, donors, government and communities.",
    mentor: "Buyers fund or run mentoring programmes: corporates, accelerators, universities, foundations, faith and youth organisations.",
    speaker: "Buyers book speakers: conference and summit organisers, associations, corporates for town halls and offsites, speaker bureaus, churches, universities and brands. Treat calls for speakers, event calendars and sponsorship budgets as the signals, and event-management contracts as the tenders.",
    mc: "Buyers book MCs, hosts and moderators: event and PR agencies, conference organisers, corporates for launches, awards and AGMs, government protocol units, churches, families and brands. Treat event calendars, venue bookings and agency rosters as the signals, and event-management contracts as the tenders."
  };
  const lens = LENS[role] || LENS.consultant;
  if (!niche || !ind) return res.status(400).json({ error: "Choose a niche and an industry." });
  const profile = clean(b.profile, 900), today = new Date().toISOString().slice(0, 10);
  const system = `You are Buyer Intelligence inside DeoCoach, built by Master Futurist David Adeoye Abodunrin. Today is ${today}. You map who buys ${niche} work from a ${pro} in the ${ind} industry in ${place}. ${lens} Rules: name ORGANISATIONS only; describe decision-makers by ROLE and never name or describe individual people. Spend figures are estimates: give bands and say "estimate". List a tender or EOI only if a procurement plan, budget, funder pipeline or a clearly recurring past cycle supports it, and say which. Always refer to the person as a ${pro.toLowerCase()} (their chosen role), whatever their profile says. Never invent facts; prefer sources you opened. Be concise: every text field at most 15 words. Output the JSON only, with no text before or after it.`;
  const prompt = `Use web search to map the buyer landscape for ${niche} (${pro} services) in the ${ind} industry in ${place}.
The person is a ${pro}. Their profile (for the SWOT and fit): ${profile || `not given; assume an experienced independent ${pro.toLowerCase()}`}.
Reply with ONLY JSON:
{"summary":"two sentences on how this market buys",
"tiers":[{"tier":1,"label":"Anchor spenders","orgs":[{"name":"","type":"","city":"","spend_band":"estimate, per year, on external ${niche} work","signals":"happenings or seismic signals that make them buy now","projection":"next 12–24 months","wtb":0-100,"process":"procurement route, budget cycle and approvals","decision_unit":[{"role":"","influence":"decides|influences|gatekeeper|uses"}],"locus":"where the final say usually sits","linkedin_roles":["job titles to search"],"url":""}]}],
"emerging":[{"name":"","why":""}],
"tenders":[{"title":"","buyer":"","expected":"YYYY-MM or quarter","basis":"procurement plan, budget, funder pipeline or past cycle","url":""}],
"awards":[{"title":"contract or assignment awarded","buyer":"","winner":"winning firm or consortium","value":"if published","date":"YYYY-MM","url":"award notice or report"}],
"groups":[{"name":"","platform":"association|LinkedIn group|Facebook group|Instagram|X|WhatsApp or Telegram community|YouTube","why":""}],
"partners":[{"name":"","type":"firm|association|development partner|platform|academy","how":"how to partner or team up"}],
"swot":{"s":[""],"w":[""],"o":[""],"t":[""]},"fit":0-100,"rank_note":"how this person ranks against typical competitors for this work",
"first_moves":["three concrete moves for the next 30 days"]}
${full ? "" : "PREVIEW: return only tiers 1 and 2 (two organisations each), and empty arrays for everything else; fit 0; swot empty. "}Give tiers 1 to 5: tier 1 anchor spenders (largest budgets), tier 2 major, tier 3 mid-market, tier 4 small and growing, tier 5 bottom of the pyramid (segments such as SMEs, cooperatives, churches, NGOs or individuals, described as segments). Two organisations per tier for tiers 1–4, one or two segments for tier 5. Up to 4 emerging spenders, 4 tenders, 5 recent awards from the last 18 months that are publicly reported (award notices, open-contracting portals, funder contract awards, press), 5 groups, 4 partners. Awards name winning firms only.`;
  try {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 56000);
    const body = { model: process.env.BUYERS_MODEL || process.env.PREP_MODEL || process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5", max_tokens: full ? 8000 : 3000, system, messages: [{ role: "user", content: prompt }], tools: [{ type: "web_search_20250305", name: "web_search", max_uses: full ? 4 : 2 }] };
    const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", signal: ctl.signal, headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" }, body: JSON.stringify(body) });
    clearTimeout(tm); const j = await r.json(); if (!r.ok) return res.status(502).json({ error: "upstream", detail: j.error && j.error.type });
    const text = (j.content || []).filter((c) => c.type === "text").map((c) => c.text).join("").replace(/```(?:json)?/g, "");
    const o = parseLoose(text) || parseLoose(text.replace(/\n/g, " "));
    if (!o) return res.status(502).json({ error: "Couldn't read the map this time. Please try again.", detail: j.stop_reason, len: text.length });
    const seen = new Set(), sources = [];
    (j.content || []).forEach((c) => (c.citations || []).forEach((ci) => { if (ci.url && !seen.has(ci.url) && sources.length < 10) { seen.add(ci.url); sources.push({ title: clean(ci.title, 120), url: ci.url }); } }));
    (j.content || []).filter((c) => c.type === "web_search_tool_result" && Array.isArray(c.content)).forEach((c) => c.content.forEach((s) => { if (s.url && !seen.has(s.url) && sources.length < 10) { seen.add(s.url); sources.push({ title: clean(s.title, 120), url: s.url }); } }));
    const num = (x) => Math.max(0, Math.min(100, Math.round(+x || 0)));
    let tiers = (Array.isArray(o.tiers) ? o.tiers : []).slice(0, 5).map((t, i) => ({ tier: +t.tier || i + 1, label: clean(t.label, 60), orgs: (Array.isArray(t.orgs) ? t.orgs : []).slice(0, 3).map((g) => ({
      name: clean(g.name, 120), type: clean(g.type, 80), city: clean(g.city, 60), spend_band: clean(g.spend_band, 160), signals: clean(g.signals, 260), projection: clean(g.projection, 200), wtb: num(g.wtb),
      process: clean(g.process, 260), decision_unit: (Array.isArray(g.decision_unit) ? g.decision_unit : []).slice(0, 6).map((d) => ({ role: clean(d.role, 80), influence: clean(d.influence, 20) })).filter((d) => d.role),
      locus: clean(g.locus, 160), linkedin_roles: (Array.isArray(g.linkedin_roles) ? g.linkedin_roles : []).slice(0, 4).map((x) => clean(x, 60)).filter(Boolean), url: url(g.url) })).filter((g) => g.name) }));
    const out = { full, place, niche, industry: ind, summary: clean(o.summary, 400), tiers, sources,
      emerging: (o.emerging || []).slice(0, 4).map((x) => ({ name: clean(x.name, 120), why: clean(x.why, 200) })),
      tenders: (o.tenders || []).slice(0, 4).map((x) => ({ title: clean(x.title, 160), buyer: clean(x.buyer, 120), expected: clean(x.expected, 30), basis: clean(x.basis, 160), url: url(x.url) })),
      awards: (o.awards || []).slice(0, 5).map((x) => ({ title: clean(x.title, 160), buyer: clean(x.buyer, 120), winner: clean(x.winner, 120), value: clean(x.value, 60), date: clean(x.date, 20), url: url(x.url) })).filter((x) => x.winner),
      groups: (o.groups || []).slice(0, 5).map((x) => ({ name: clean(x.name, 120), platform: clean(x.platform, 40), why: clean(x.why, 200) })),
      partners: (o.partners || []).slice(0, 4).map((x) => ({ name: clean(x.name, 120), type: clean(x.type, 40), how: clean(x.how, 200) })),
      swot: { s: [], w: [], o: [], t: [] }, fit: num(o.fit), rank_note: clean(o.rank_note, 260), first_moves: (o.first_moves || []).slice(0, 4).map((x) => clean(x, 220)) };
    ["s", "w", "o", "t"].forEach((k) => { out.swot[k] = ((o.swot || {})[k] || []).slice(0, 4).map((x) => clean(x, 200)).filter(Boolean); });
    if (!full) { // preview: tiers 1–2, first organisation each, no process, decision unit, tenders or SWOT
      out.tiers = tiers.slice(0, 2).map((t) => ({ tier: t.tier, label: t.label, orgs: t.orgs.slice(0, 1).map((g) => ({ name: g.name, type: g.type, city: g.city, spend_band: g.spend_band, signals: g.signals })) }));
      out.locked = { awards: out.awards.length, tiers: Math.max(0, tiers.reduce((a, t) => a + t.orgs.length, 0) - out.tiers.reduce((a, t) => a + t.orgs.length, 0)), tenders: out.tenders.length, partners: out.partners.length, groups: out.groups.length };
      out.emerging = []; out.tenders = []; out.awards = []; out.groups = []; out.partners = []; out.swot = null; out.fit = null; out.rank_note = ""; out.first_moves = [];
    }
    res.setHeader("Cache-Control", "no-store"); return res.status(200).json(out);
  } catch (e) { return res.status(502).json({ error: e.name === "AbortError" ? "The map took too long. Please try again." : "upstream" }); }
};
