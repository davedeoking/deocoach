// DeoCoach plans and programme settings. Prices are left null until David sets them:
// while a price is null the site shows "reserve your place" instead of a checkout.
// Amounts are in the main currency unit (naira / dollars); Paystack is charged in kobo/cents.
// Agreed with David, 19 Dec 2026. Launch prices are locked for 24 months from joining, then move to "full".
// NGN = Nigeria, USD = global, AFR = rest of Africa (charged in US dollars). Yearly = 10 x monthly.
const PLANS = {
  pro: { name: "DeoCoach Pro", seats: 1, blurb: "For a solo consultant working a few markets.", feats: ["1 practice, 3 industries", "3 countries and 15 cities", "12-month look-ahead", "Bodies Map: top 10, ranked", "DeoMentor standard", "20 Prep Copilot and DeoValue asks a month"],
    price: { NGN: { month: 100000, year: 1000000 }, USD: { month: 100, year: 1000 }, AFR: { month: 70, year: 700 } }, full: { NGN: 150000, USD: 150, AFR: 105 } },
  practice: { name: "DeoCoach Practice", seats: 2, blurb: "For a growing practice working several markets.", feats: ["2 seats, 3 practices, 5 industries", "8 countries and 40 cities", "24-month rolling look-ahead with a quarterly action plan", "Bodies Map: every body ranked, with likelihood of paid work, membership tier, approach and gestation", "DeoMentor deep problem-solving", "30 Prep Copilot and DeoValue asks a month"],
    price: { NGN: { month: 200000, year: 2000000 }, USD: { month: 300, year: 3000 }, AFR: { month: 150, year: 1500 } }, full: { NGN: 300000, USD: 450, AFR: 225 } },
  premium: { name: "DeoCoach Premium", seats: 3, blurb: "For an established practice, with Coach David in your corner every month.", feats: ["3 seats (up to 5), 5 practices, 8 industries", "100 cities, anywhere in the 250", "3-year tailored roadmap", "Bodies Map city view, reviewed with you", "DeoMentor deep sonar and opportunity volcanoes", "70 Prep Copilot and DeoValue asks a month, shared", "1 strategy session a month with Coach David"],
    price: { NGN: { month: 1000000, year: 10000000 }, USD: { month: 1000, year: 10000 }, AFR: { month: 700, year: 7000 } }, full: { NGN: 1500000, USD: 1500, AFR: 1050 } },
  firm: { name: "DeoCoach Firm", seats: 10, blurb: "For a firm: every seat armed, and Coach David twice a month.", feats: ["Up to 10 seats, 12 practices, 12 industries", "All 250 cities, plus the cities you request", "3-year tailored roadmap for each practice, plus a team plan", "Bodies Map team plan", "DeoMentor for every seat", "70 Prep Copilot and DeoValue asks a month per seat", "2 strategy sessions a month with Coach David (you cover travel and accommodation for in-person sessions)"],
    price: { NGN: { month: 2000000, year: 20000000 }, USD: { month: 2000, year: 20000 }, AFR: { month: 1400, year: 14000 } }, full: { NGN: 3000000, USD: 3000, AFR: 2100 } },
};
const OFFER = { lockMonths: 24, founderBy: "2026-12-29", founderPerk: "first month free", claim: "coachdeo@deocoach.com" };
// The Founding 100: 12 live Zoom sessions, Thursdays 7pm WAT (18:00 UTC), starting the week of Mon 7 Dec 2026, with a break over Christmas and New Year.
const F50_SESSIONS = ["2026-12-10", "2026-12-17", "2027-01-07", "2027-01-14", "2027-01-21", "2027-01-28", "2027-02-04", "2027-02-11", "2027-02-18", "2027-02-25", "2027-03-04", "2027-03-11"];
const F50_TOPICS = ["Map: where your time really goes", "Map: your client journey, end to end", "Map: choosing your first five automations", "Automate: booking, reminders and follow-ups", "Automate: notes, summaries and session records with AI", "Automate: content and LinkedIn on autopilot", "Govern: client data, consent and AI safety", "Govern: your AI policy and quality checks", "Govern: measuring what the automations save", "Monetise: packages and pricing that scale", "Monetise: proposals and corporate offers", "Monetise: your 90-day growth plan and graduation"];
const ACW = { title: "Activating the Future: From Coach to Catalyst in the Age of AI", date: "2026-11-25", day: "Wednesday 25 November 2026" };
module.exports = { OFFER, PLANS, F50_SESSIONS, F50_TOPICS, ACW };
