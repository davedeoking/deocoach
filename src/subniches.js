// ===== Sub-niches: the second level under every focus, for every role =====
// Keys are focus ids (role-prefixed, e.g. "consultant-hr") or the coaching niche ids (e.g. "exec").
// People can also type their own sub-niche; the engine records it (api/niches) and offers the most-asked ones to everyone.
const SUBS={
 // ---- Consultant: people
 "consultant-hr":["HR strategy & operating model","Workforce planning","Talent acquisition & employer brand","Employee relations & industrial relations","HR policies & handbooks","HRIS & people analytics","Performance management","Succession & talent reviews","Culture & engagement surveys","DEI strategy","HR audit & compliance","Organisation design & right-sizing"],
 "consultant-reward":["Pay structures & salary benchmarking","Job evaluation & grading","Executive compensation & LTIPs","Bonus & incentive design","Sales commission plans","Benefits design & total reward","Pensions & retirement benefits","Pay equity & gender pay gap","Remuneration committee advisory","Expatriate & global mobility pay","Payroll & reward audits"],
 "consultant-search":["Executive & C-suite search","Board & non-executive search","CIO, CTO & technology leadership search","CFO & finance leadership search","Mid-level professional recruitment","Graduate & early-career recruitment","Assessment centres & psychometrics","Recruitment process outsourcing (RPO)","Diaspora & returnee talent"],
 "consultant-od":["Change management","Culture transformation","Organisation design","Post-merger integration (people)","Leadership development programmes","Team effectiveness","Employee experience"],
 "consultant-learn":["Learning needs analysis","Academy & corporate university design","E-learning & digital learning","Leadership programmes","Technical & regulatory training","Capacity building for donors & government"],
 "consultant-wellb":["Employee assistance programmes","Mental health at work (non-clinical)","Wellbeing strategy","Burnout & resilience programmes","Hybrid work design"],
 // ---- Consultant: finance, assurance and tax
 "consultant-audit":["Statutory financial statement audit","IFRS conversion & first-time adoption","Audit readiness & PBC support","Special-purpose audits","Donor & grant audits","Quality assurance reviews","Audit committee support"],
 "consultant-iaudit":["Internal audit outsourcing & co-sourcing","Risk-based audit planning","IT & cyber audit","Controls testing (ICFR, SOX)","Internal audit quality assessments","Fraud risk assessments","Audit committee advisory"],
 "consultant-tax":["Corporate income tax","VAT & indirect taxes","Personal income tax & PAYE","Transfer pricing","Tax reform impact (Nigeria Tax Act)","Tax audits & disputes","International tax & treaties","Tax incentives & pioneer status","Tax technology & e-invoicing","Expatriate tax"],
 "consultant-acct":["IFRS reporting & disclosures","Management accounting & FP&A","Cost accounting & costing","Budgeting & forecasting","Financial close & reporting automation","IPSAS for public sector","Sustainability reporting (IFRS S1/S2)"],
 "consultant-fin":["Finance function transformation","Cash flow & working capital","Financial controls & policies","Accounting systems implementation","CFO advisory"],
 "consultant-forensic":["Fraud investigations","Asset tracing","Litigation support & expert witness","Anti-bribery & corruption reviews","Whistleblowing programmes","Procurement fraud reviews"],
 "consultant-value":["Business valuation","Financial modelling","Purchase price allocation","Impairment testing","Feasibility & investment appraisal"],
 "consultant-restr":["Turnaround & restructuring","Insolvency & receivership","Debt restructuring","Business recovery plans"],
 "consultant-actu":["Insurance actuarial valuations","Pension & gratuity valuations (IAS 19)","IFRS 17 actuarial support","Pricing & product design","Capital & solvency modelling"],
 "consultant-treas":["Treasury policy & governance","FX risk management","Cash pooling & liquidity","Bank relationship management"],
 "consultant-book":["Bookkeeping & accounts outsourcing","Payroll outsourcing","Company accounts & filings","SME finance support"],
 "consultant-deals":["Financial due diligence","M&A advisory","Investment readiness & pitch support","Capital raising","Commercial due diligence"],
 "consultant-fintech":["Digital lending","Payments & wallets","Open banking","Agent banking networks","Microfinance transformation","Regulatory sandbox applications"],
 // ---- Consultant: insurance and pensions
 "consultant-ins":["Insurance company strategy","Product development & bancassurance","Distribution & agency transformation","Digital insurance & insurtech","Microinsurance & inclusive insurance","Customer experience in insurance","Insurance mergers & acquisitions"],
 "consultant-insbrok":["Corporate risk management & insurance programmes","Reinsurance advisory","Specialty risks (oil & gas, marine, aviation)","Employee benefits & group life","Health insurance (HMO) advisory","Risk surveys & loss prevention"],
 "consultant-claims":["Claims process improvement","Loss adjusting","Underwriting standards & guidelines","Fraud in claims","Claims systems"],
 "consultant-insreg":["Recapitalisation & capital raising (NAICOM)","IFRS 17 implementation","Solvency & risk-based capital","Regulatory compliance & reporting","Insurance governance & board advisory"],
 "consultant-pens":["Pension fund administration advisory","Pension investment & asset allocation","Micro-pensions","Gratuity & end-of-service schemes","Pension compliance & audits"],
 // ---- Consultant: governance, risk and law
 "consultant-grc":["Enterprise risk management (ERM)","Regulatory compliance programmes","AML/CFT compliance","Operational risk","Business continuity & resilience","Third-party risk","Compliance monitoring & testing","ESG risk"],
 "consultant-board":["Board evaluation","Board charters & governance codes","Director training & induction","Board succession","Family & founder governance","Corporate governance audits (FRC code)"],
 "consultant-cosec":["Company secretarial outsourcing","Statutory filings (CAC)","AGM planning & management","Beneficial ownership registers"],
 "consultant-ir":["Investor presentations & results","IPO readiness","ESG investor communications","Shareholder engagement"],
 "consultant-legal":["Regulatory licensing","Contracts & commercial advisory","Employment law advisory","Dispute resolution & arbitration"],
 "consultant-dp":["NDPA compliance programmes","UK GDPR compliance","Data protection impact assessments","DPO-as-a-service","Privacy notices & policies","Data breach response"],
 // ---- Consultant: technology
 "consultant-cyber":["Cybersecurity strategy","Penetration testing & red teaming","Security operations (SOC)","ISO 27001 implementation","Cloud security","Incident response","Security awareness","Identity & access management","OT & industrial security"],
 "consultant-aigov":["AI strategy & use-case roadmap","AI governance & ethics","AI risk & EU AI Act readiness","Generative AI adoption","AI literacy programmes","Model risk management"],
 "consultant-digital":["Digital strategy","Process automation & RPA","Customer digital journeys","Digital operating models","Legacy modernisation"],
 "consultant-it":["ERP selection & implementation","Core banking systems","IT strategy & governance","IT service management (ITIL)","Systems integration"],
 "consultant-data":["Data strategy","Business intelligence & dashboards","Data governance","Data engineering","Advanced analytics"],
 // ---- Consultant: markets and communications
 "consultant-mkt":["Brand strategy & positioning","Marketing strategy","Digital & social media marketing","Content strategy","Market entry & go-to-market","Advertising & media planning","Rebranding"],
 "consultant-pr":["Media relations","Crisis communications & issues management","Reputation management","Executive positioning & thought leadership","CSR & sustainability communications","Financial & investor communications","Speechwriting","Media training"],
 "consultant-pa":["Government relations","Public policy advocacy","Regulatory engagement","Stakeholder mapping","Legislative monitoring"],
 "consultant-icomms":["Change communications","Employee engagement campaigns","Leadership communications","Intranet & internal channels"],
 "consultant-cx":["Customer experience strategy","Customer journey mapping","Sales effectiveness","Service design","Net Promoter & feedback programmes"],
 "consultant-research":["Market research","Customer surveys","Feasibility studies","Opinion polling","Competitive intelligence"],
 "consultant-proc":["Procurement strategy & policy","Supply chain optimisation","Logistics & distribution","Category management","Contract management"],
 // ---- Consultant: strategy, operations, public sector
 "consultant-strat":["Corporate strategy","Business planning","Growth & expansion strategy","Strategic reviews","Scenario planning & foresight","Business model innovation"],
 "consultant-mgmt":["Operating model design","Cost optimisation","Performance management systems","Shared services"],
 "consultant-pmo":["PMO set-up","Programme assurance","Agile transformation","Portfolio management","Project recovery"],
 "consultant-dev":["Technical assistance","Programme design","Grant management","Donor compliance","Monitoring & evaluation"],
 "consultant-policy":["Economic policy","Fiscal & budget advisory","Trade policy (AfCFTA)","Regulatory impact assessments"],
 "consultant-psr":["Civil service reform","Revenue mobilisation","Public financial management","E-government","State & local government reform"],
 "consultant-energy":["Power sector reform","Renewable energy projects","Oil & gas local content","Energy efficiency","Gas commercialisation"],
 "consultant-health":["Health systems strengthening","Health insurance schemes","Hospital management","Health financing","Pharmaceutical supply chains"],
 "consultant-edu":["School improvement","Higher education strategy","EdTech","Skills & TVET"],
 "consultant-esg":["ESG strategy","Climate risk & TCFD","Carbon accounting","Sustainability reporting","Environmental & social impact assessments"],
 // ---- Trainers
 "trainer-lead":["First-time managers","Middle managers","Senior leadership","Women leaders","Leading hybrid teams"],
 "trainer-comp":["AML/CFT","Data protection (NDPA/GDPR)","Anti-bribery","Health & safety compliance","Regulatory exams preparation"],
 "trainer-ai":["AI tools for staff","Prompting & generative AI","Data literacy","Digital productivity","AI for managers"],
 "trainer-sales":["Consultative selling","Key account management","Negotiation","Sales leadership"],
 // ---- Facilitators
 "facilitator-strat":["Board retreats","Strategy offsites","Vision & mission workshops","Scenario planning sessions"],
 "facilitator-stake":["Public hearings","Community consultations","Validation workshops","Policy roundtables"],
 // ---- Mentors
 "mentor-founder":["Pre-seed founders","Women founders","Tech startups","Social enterprises","Scale-ups"],
 "mentor-grad":["Graduate trainees","Career switchers","Students & interns","Diaspora returnees"],
 // ---- Speakers
 "speaker-future":["Future of work","AI and society","Futures & foresight","Africa 2030–2050","Digital trust"],
 "speaker-lead":["Leadership in uncertainty","Culture & performance","Women in leadership","Leading change"],
 "speaker-faith":["Faith & purpose","Marketplace ministry","Leadership in church","Youth & faith"],
 "speaker-ent":["Starting up","Scaling a business","Funding & investors","Family business"],
 // ---- MCs & hosts
 "mc-conf":["Banking & finance conferences","Tech & innovation summits","Energy & oil and gas conferences","Health conferences","Government & policy summits","Faith conferences"],
 "mc-awards":["Corporate awards","Industry awards","Media & entertainment awards","Charity galas"],
 "mc-wed":["Traditional engagements","White weddings","Birthdays & anniversaries","Funerals & memorials"],
 "mc-agm":["AGMs","Investor days","Town halls","Product briefings"],
 "mc-pod":["Podcast hosting","Webinar moderation","Live-stream hosting","Interview series"],
 // ---- Coaching niches (coaches)
 "exec":["CEO coaching","New-in-role executives","Board & chair coaching","Executive presence","Succession candidates","Founder-CEOs"],
 "mgr":["First-time managers","Middle managers","Team coaching","Hybrid team leaders","High-potential programmes"],
 "career":["Graduates","Mid-career change","Returners","Redundancy & outplacement","Interview & CV"],
 "global":["Relocation to the UK","Relocation to Canada","Diaspora returnees","Expatriate assignments"],
 "sales":["Sales leaders","Key account managers","Business development","Negotiation"],
 "money":["Financial behaviour","Wealth mindset","Debt & budgeting","Retirement readiness"],
 "sme":["Early-stage founders","Growth-stage SMEs","Women entrepreneurs","Family-owned SMEs"],
 "faith":["Pastors & ministry leaders","Church teams","Marketplace believers","Ministry succession"],
 "youth":["Secondary students","University students","Young professionals","Youth leaders"],
 "ai":["AI readiness for leaders","Future-of-work careers","Digital confidence","Tech leaders"],
 "gov":["Permanent secretaries & directors","Political leaders","Public servants","Local government leaders"],
 "family":["Next-generation successors","Founders handing over","Family councils","Family offices"],
 "women":["Women executives","Women on boards","Women in tech","Return-to-work mothers"],
 "coach":["Coach supervision","Mentor coaching for credentials","Coach business development","Coaching academies"],
 "well":["Burnout recovery (non-clinical)","Resilience","Work-life integration","Performance & energy"],
 "green":["Energy transition leaders","Sustainability teams","Climate-tech founders"],
 "creative":["Creators & influencers","Film & music professionals","Fashion & design","Creative business owners"]
};
if(!S.fsub||typeof S.fsub!=="object")S.fsub={};
const NICHE_LEARNED={list:{},loaded:false};
function nicheLearnLoad(){if(NICHE_LEARNED.loaded)return;NICHE_LEARNED.loaded=true;
 fetch("/api/niches").then(r=>r.ok?r.json():null).then(j=>{if(j&&j.learned){NICHE_LEARNED.list=j.learned;if(typeof render==="function")render();}}).catch(()=>{});}
// The focus being worked on now: the role's chosen focus, or, for coaches, the Events niche.
function focusActive(){const f=typeof focusCur==="function"?focusCur():null;if(f)return f;
 if(typeof focusRole==="function"&&focusRole()==="coach"){const id=(S.ev||{}).niche;const n=NICHES.find(x=>x.id===id);return n?{id:n.id,n:n.n,m:n.id,kw:n.n}:null;}return null;}
function subFor(fid){return (S.fsub||{})[fid]||"";}
function subList(fid){const base=SUBS[fid]||[],L=(NICHE_LEARNED.list[fid]||[]).map(x=>x[0]).filter(x=>!base.includes(x));return {base,learned:L};}
// The full label used by every page and every AI brief: "Focus · Sub-niche"
function focusFull(f){if(!f)return"";const s=subFor(f.id);return s?(/^Something else/.test(f.n)?s:`${f.n} · ${s}`):f.n;}
function subSet(fid,v){v=String(v||"").replace(/[<>{}"]/g,"").replace(/\s+/g," ").trim().slice(0,60);S.fsub[fid]=v;save();
 const {base,learned}=subList(fid);
 if(v&&!base.includes(v)){fetch("/api/niches",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({role:focusRole(),focus:fid,sub:v})}).catch(()=>{});
  if(!learned.includes(v)){(NICHE_LEARNED.list[fid]=NICHE_LEARNED.list[fid]||[]).push([v,1]);}}
 render();}
// The sub-niche field: pick from the list or type your own. One shared choice per focus, used on every page.
function subField(){nicheLearnLoad();const f=focusActive();if(!f)return"";const {base,learned}=subList(f.id),cur=subFor(f.id),dl="subs-"+f.id.replace(/[^a-z0-9-]/g,"");
 return `<label>Sub-niche <span class="small" style="font-weight:400;text-transform:none;letter-spacing:0">(optional · pick or type your own)</span><input list="${dl}" value="${esc(cur)}" placeholder="${base.length?"e.g. "+esc(base[0]):"Type your sub-niche"}" onchange="subSet('${f.id}',this.value)"><datalist id="${dl}">${base.map(x=>`<option value="${esc(x)}">`).join("")}${learned.map(x=>`<option value="${esc(x)}" label="Added by members">`).join("")}</datalist></label>`;}
