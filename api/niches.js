// Learned niches: when someone types a sub-niche DeoCoach does not list, it is recorded here (a count only: no names,
// emails or IP addresses are stored). GET returns what members have added, most-asked first, so the list grows for everyone.
// The buyers and opportunity sweeps also read this list and give the most-asked niches their own sweeps.
// Needs SUPABASE_URL and SUPABASE_SERVICE_KEY. Stored in deocoach_intel_state under k = "niches".
const hits = new Map();
const BAD = /(https?:|www\.|@|\.com|\.ng\b|<|>|\{|\}|\bfuck|\bshit|\bsex|\bporn|\bnude|\bkill|\bscam)/i;
module.exports = async (req, res) => {
  const { SUPABASE_URL: url, SUPABASE_SERVICE_KEY: key } = process.env;
  if (!url || !key) return res.status(503).json({ error: "not configured" });
  const H = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  const db = (path, o = {}) => fetch(`${url}/rest/v1/${path}`, { ...o, headers: { ...H, ...(o.headers || {}) } });
  const load = async () => { const r = await db("deocoach_intel_state?k=eq.niches&select=v"); const j = await r.json(); return (j[0] && j[0].v) || { f: {} }; };
  const store = (v) => db("deocoach_intel_state", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ k: "niches", v }) });
  try {
    if (req.method === "GET") {
      const v = await load(), out = {};
      for (const [fid, m] of Object.entries(v.f || {})) out[fid] = Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 30);
      res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
      return res.status(200).json({ learned: out });
    }
    if (req.method !== "POST") return res.status(405).end();
    const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "anon", now = Date.now();
    const h = (hits.get(ip) || []).filter((t) => now - t < 3600e3); if (h.length >= 30) return res.status(429).end(); h.push(now); hits.set(ip, h);
    const b = req.body || {};
    const fid = String(b.focus || "").toLowerCase().slice(0, 40);
    let sub = String(b.sub || "").replace(/\s+/g, " ").trim().slice(0, 60);
    if (!/^[a-z]+(-[a-z0-9]+)?$/.test(fid) || sub.length < 3 || BAD.test(sub) || !/[a-z]/i.test(sub)) return res.status(400).json({ error: "not accepted" });
    sub = sub.charAt(0).toUpperCase() + sub.slice(1);
    const v = await load(); v.f = v.f || {}; const m = (v.f[fid] = v.f[fid] || {});
    const same = Object.keys(m).find((k) => k.toLowerCase() === sub.toLowerCase()) || sub;
    if (!m[same] && Object.keys(m).length >= 200) return res.status(200).json({ ok: true, full: true });
    m[same] = (m[same] || 0) + 1; v.updated = new Date().toISOString();
    await store(v);
    return res.status(200).json({ ok: true, count: m[same] });
  } catch (e) { return res.status(502).json({ error: "unavailable" }); }
};
