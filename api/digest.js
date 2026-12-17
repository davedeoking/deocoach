// Daily cron (vercel.json): emails each subscriber their opportunities. Needs SUPABASE_URL, SUPABASE_SERVICE_KEY, RESEND_API_KEY, DIGEST_FROM, CRON_SECRET (optional DIGEST_REPLY_TO). Weekly subscribers are sent on Mondays.
const { aggregate } = require("../lib/opps");
const { CITIES } = require("../lib/cities");
const SPEAK_RX = /speak|keynote|podcast|panel/i; // subscribers whose keywords are about speaking also get new speaking opportunities from the engine
const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
module.exports = async (req, res) => {
  const e = process.env; if (!e.CRON_SECRET || req.headers.authorization !== `Bearer ${e.CRON_SECRET}`) return res.status(401).end();
  if (!e.SUPABASE_URL || !e.SUPABASE_SERVICE_KEY || !e.RESEND_API_KEY || !e.DIGEST_FROM) return res.status(503).json({ error: "not configured" });
  const subs = await (await fetch(`${e.SUPABASE_URL}/rest/v1/deocoach_alerts?select=email,countries,kw,cadence,token&limit=5000`, { headers: { apikey: e.SUPABASE_SERVICE_KEY, Authorization: `Bearer ${e.SUPABASE_SERVICE_KEY}` } })).json();
  const monday = new Date().getUTCDay() === 1; const cache = {}; let sent = 0; const base = `https://${req.headers.host}`;
  let spk = null; const today = new Date().toISOString().slice(0, 10);
  const speaking = async () => { if (spk) return spk; try { const r = await fetch(`${e.SUPABASE_URL}/rest/v1/deocoach_intel?select=name,city,start_date,url,niches,first_seen&status=eq.active&score=gt.-3&niches=cs.%7Bpro:speaker%7D&end_date=gte.${today}&first_seen=gte.${new Date(Date.now() - 7.5 * 864e5).toISOString()}&order=first_seen.desc&limit=300`, { headers: { apikey: e.SUPABASE_SERVICE_KEY, Authorization: `Bearer ${e.SUPABASE_SERVICE_KEY}` } }); spk = r.ok ? await r.json() : []; } catch (x) { spk = []; } return spk; };
  const HOW = { cfp: "Call for speakers", apply: "Apply to speak", nominate: "Speaker nominations", invite: "Books speakers", podcast: "Podcast or show" };
  for (const s of Array.isArray(subs) ? subs : []) {
    if (s.cadence === "weekly" && !monday) continue;
    let items = []; for (const c of (s.countries && s.countries.length ? s.countries : [""])) { const since = Date.now() - (s.cadence === "weekly" ? 7.5 : 1.5) * 864e5, k = c + "|" + (s.kw || "") + "|" + s.cadence; cache[k] = cache[k] || (await aggregate(c, s.kw, { since }).catch(() => [])); items = items.concat(cache[k]); }
    if (SPEAK_RX.test(s.kw || "")) { const since = Date.now() - (s.cadence === "weekly" ? 7.5 : 1.5) * 864e5, cs = (s.countries || []).map((c) => String(c).toLowerCase());
      const sp = (await speaking()).filter((x) => Date.parse(x.first_seen) >= since).map((x) => { const c = CITIES.find((k) => k[0] === x.city) || [x.city, x.city, ""]; const tag = (p) => ((x.niches || []).find((n) => n.startsWith(p)) || "").slice(p.length);
        return { title: x.name, url: x.url || `${base}/#speakopps`, type: HOW[tag("how:")] || "Speaking", country: [c[1], c[2]].filter(Boolean).join(", "), ctry: String(c[2]).toLowerCase(), src: "DeoCoach speaking engine", deadline: tag("dl:") || "" }; })
        .filter((x) => (!cs.length || cs.includes(x.ctry)) && (!x.deadline || x.deadline >= today));
      items = sp.slice(0, 10).concat(items); }
    items = items.slice(0, 15); if (!items.length) continue;
    const html = `<div style="font-family:Arial,sans-serif;max-width:620px"><h2 style="color:#0D1B4B">New, still-open opportunities for you</h2><p style="color:#555;font-size:13px">Only notices published since your last email, with deadlines still ahead. Closed ones are never sent.</p>${items.map((x) => `<p><b><a href="${esc(x.url)}">${esc(x.title)}</a></b><br><small>${esc(x.type)} · ${esc(x.country)} · ${esc(x.src)}${x.deadline ? " · deadline " + esc(String(x.deadline).slice(0, 10)) : ""}</small></p>`).join("")}<hr><small>Always check details on the original notice. <a href="${base}/api/unsubscribe?t=${s.token}">Unsubscribe</a></small></div>`;
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${e.RESEND_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: e.DIGEST_FROM, ...(e.DIGEST_REPLY_TO ? { reply_to: e.DIGEST_REPLY_TO } : {}), to: s.email, subject: `DeoCoach: ${items.length} new open opportunities for you`, html }) });
    if (r.ok) sent++;
  }
  res.status(200).json({ sent });
};
