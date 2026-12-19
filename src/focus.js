// ===== Role focus: one shared "focus" layer so every feature speaks to every role =====
// Each role (coach, consultant, trainer, facilitator, mentor, speaker, MC & host) has its own list of focus areas.
// Every focus item maps to one of the engine's base niches (m), so the existing scoring, events, bodies and city
// intelligence keep working unchanged, while every label, search and AI brief uses the role's own words.
// A person picks a focus once per role; every page that asks "your focus" reads and writes the same choice.
const FOCUS={
 consultant:[
  // Strategy, management and operations
  ["strat","Strategy & corporate development","strategy consultant","exec"],
  ["mgmt","Management & operations","management consultant","mgr"],
  ["opex","Operational excellence, Lean & Six Sigma","operational excellence consultant","mgr"],
  ["od","Organisational development & change","organisational development change management consultant","mgr"],
  ["hr","HR, talent & reward","human resources consultant","mgr"],
  ["reward","Compensation, benefits & reward","compensation and benefits consultant","mgr"],
  ["search","Recruitment & executive search","executive search","career"],
  ["learn","Learning & capacity building","capacity building consultant","mgr"],
  ["pmo","Project, programme & PMO","project management consultant","mgr"],
  ["ba","Business analysis & process improvement","business process consultant","mgr"],
  ["qual","Quality, ISO & standards","quality management consultant","mgr"],
  // Finance, accounting, tax and assurance
  ["fin","Finance, accounting & tax","financial management consultant","money"],
  ["acct","Accounting, IFRS & financial reporting","IFRS financial reporting consultant","money"],
  ["audit","External audit & assurance","external audit assurance services","money"],
  ["iaudit","Internal audit","internal audit outsourcing","exec"],
  ["tax","Tax advisory (corporate, personal, transfer pricing)","tax advisory consultant","money"],
  ["forensic","Forensic accounting & fraud investigation","forensic audit fraud investigation","money"],
  ["value","Valuation & financial modelling","valuation financial modelling consultant","money"],
  ["restr","Restructuring & insolvency","restructuring insolvency advisory","money"],
  ["actu","Actuarial services","actuarial consultant","money"],
  ["treas","Treasury & cash management","treasury advisory","money"],
  ["book","Bookkeeping, payroll & outsourced finance","bookkeeping payroll outsourcing","sme"],
  ["deals","Transactions, M&A & investment readiness","transaction advisory","money"],
  ["fintech","Financial inclusion & fintech","financial inclusion consultant","money"],
  // Insurance and pensions
  ["ins","Insurance strategy & transformation","insurance consultant","money"],
  ["insbrok","Insurance broking & risk advisory","insurance broking risk advisory","money"],
  ["claims","Claims, underwriting & loss adjusting","claims underwriting consultant","money"],
  ["insreg","Insurance regulation, recapitalisation & IFRS 17","IFRS 17 insurance regulation consultant","money"],
  ["pens","Pensions & retirement advisory","pensions advisory","money"],
  // Governance, risk and compliance
  ["grc","GRC, risk, audit & compliance","risk compliance consultant","exec"],
  ["board","Corporate governance & board advisory","board evaluation corporate governance consultant","exec"],
  ["cosec","Company secretarial & regulatory filings","company secretarial services","exec"],
  ["ir","Investor relations","investor relations advisory","exec"],
  ["legal","Legal & regulatory advisory","legal consultant","exec"],
  ["ip","Intellectual property & trademarks","intellectual property consultant","creative"],
  ["sec","Security & risk intelligence","security risk consultant","gov"],
  // Technology, data and AI
  ["digital","Digital transformation","digital transformation consultant","ai"],
  ["it","IT systems & ERP","information technology consultant","ai"],
  ["soft","Software & product development","software development consultant","ai"],
  ["cloud","Cloud & infrastructure","cloud infrastructure consultant","ai"],
  ["ux","UX & service design","service design consultant","ai"],
  ["data","Data, analytics & BI","data analytics consultant","ai"],
  ["aigov","AI strategy & governance","artificial intelligence consultant","ai"],
  ["cyber","Cybersecurity & information security","cybersecurity consultant","ai"],
  ["dp","Data protection & privacy","data protection consultant","ai"],
  ["telco","Telecoms & connectivity","telecoms consultant","ai"],
  // Markets, customers and communications
  ["mkt","Marketing, brand & communications","communications consultant","sales"],
  ["pr","PR & crisis communications","crisis communications consultant","sales"],
  ["pa","Public affairs & government relations","public affairs consultant","gov"],
  ["icomms","Internal communications & engagement","internal communications consultant","mgr"],
  ["cx","Sales & customer experience","customer experience consultant","sales"],
  ["research","Research, surveys & market research","research consultant","sales"],
  ["proc","Procurement, supply chain & logistics","procurement consultant","sme"],
  // Public sector and development
  ["policy","Economics & policy advisory","policy consultant","gov"],
  ["psr","Public sector & governance reform","public sector reform consultant","gov"],
  ["dev","International development & donor programmes","technical assistance","gov"],
  ["mel","Monitoring, evaluation & learning (MEL)","monitoring evaluation consultant","gov"],
  ["funds","Fundraising, grants & resource mobilisation","resource mobilisation consultant","gov"],
  ["ppp","PPP, feasibility & project finance","PPP feasibility study consultant","gov"],
  ["urban","Urban planning & housing","urban planning consultant","gov"],
  ["gesi","Gender, social inclusion & safeguarding","gender consultant","women"],
  // Sectors
  ["health","Health & health systems","health consultant","well"],
  ["edu","Education & skills","education consultant","youth"],
  ["agri","Agriculture & food systems","agriculture consultant","sme"],
  ["energy","Energy, oil, gas & power","energy consultant","green"],
  ["mining","Mining & metals","mining consultant","green"],
  ["esg","Environment, ESG & climate","environmental climate consultant","green"],
  ["water","Water, sanitation & hygiene","WASH consultant","green"],
  ["eng","Engineering & infrastructure","engineering consultant","green"],
  ["hse","Health, safety & environment (HSE)","HSE consultant","green"],
  ["estate","Real estate & construction","construction consultant","sme"],
  ["transport","Aviation, maritime & transport","transport aviation consultant","global"],
  ["tour","Tourism & hospitality","tourism consultant","creative"],
  ["creative","Creative & media industries","creative industries consultant","creative"],
  ["sports","Sports & sports business","sports consultant","youth"],
  ["ngo","Non-profit & faith-based organisations","NGO consultant","faith"],
  ["smeadv","SME & entrepreneurship advisory","SME advisory","sme"],
  ["family","Family business & succession","succession planning consultant","family"],
  ["wellb","Employee wellbeing & workplace health","employee wellbeing consultant","well"],
  ["immig","Immigration & global mobility","global mobility consultant","global"],
  ["lang","Translation & localisation","translation localisation services","global"],
  ["other","Something else (type it as a sub-niche)","consultant","mgr"]],
 trainer:[
  ["lead","Leadership & management training","leadership training","mgr"],
  ["exec","Executive education & board training","executive education","exec"],
  ["sales","Sales & negotiation training","sales training","sales"],
  ["cs","Customer service training","customer service training","sales"],
  ["comp","Compliance & regulatory training","compliance training","gov"],
  ["aml","AML, fraud & financial crime training","AML training","money"],
  ["fin","Finance for non-finance managers","finance training","money"],
  ["pm","Project management certification (PMP, PRINCE2)","project management training","mgr"],
  ["ai","AI & digital skills","AI skills training","ai"],
  ["cyber","Cybersecurity awareness","cybersecurity awareness training","ai"],
  ["soft","Soft skills & communication","communication skills training","mgr"],
  ["hse","Health & safety (HSE) training","HSE training","green"],
  ["grad","Graduate onboarding & employability","graduate training programme","career"],
  ["ent","Entrepreneurship & SME training","entrepreneurship training","sme"],
  ["public","Public sector capacity building","capacity building","gov"],
  ["women","Women's leadership programmes","women leadership training","women"],
  ["faith","Faith & ministry leadership training","ministry leadership training","faith"],
  ["ttt","Train-the-trainer & facilitation skills","train the trainer","coach"],
  ["well","Wellbeing & resilience training","resilience training","well"],
  ["green","Sustainability & ESG training","ESG training","green"],
  ["other","Something else (type it as a sub-niche)","training","mgr"]],
 facilitator:[
  ["strat","Strategy retreats & board away-days","strategy retreat facilitation","exec"],
  ["plan","Business & annual planning sessions","planning workshop facilitation","mgr"],
  ["change","Change & transformation workshops","change workshop facilitation","mgr"],
  ["team","Team building & team effectiveness","team building facilitation","mgr"],
  ["design","Design thinking & innovation sprints","design thinking workshop","ai"],
  ["stake","Stakeholder & public consultations","stakeholder consultation facilitation","gov"],
  ["policy","Policy dialogues & multi-stakeholder forums","policy dialogue facilitation","gov"],
  ["donor","Donor & programme workshops","programme workshop facilitation","gov"],
  ["comm","Community engagement","community engagement facilitation","faith"],
  ["conf","Conference breakouts & roundtables","roundtable facilitation","sales"],
  ["culture","Culture, values & DEI sessions","culture workshop facilitation","women"],
  ["family","Family business & governance councils","family business facilitation","family"],
  ["faith","Church & ministry retreats","ministry retreat facilitation","faith"],
  ["youth","Youth & student programmes","youth workshop facilitation","youth"],
  ["virtual","Virtual & hybrid workshops","virtual facilitation","ai"],
  ["other","Something else (type it as a sub-niche)","facilitation","mgr"]],
 mentor:[
  ["grad","Graduate & early-career mentoring","graduate mentoring programme","career"],
  ["founder","Founder & startup accelerator mentoring","accelerator mentor","sme"],
  ["exec","Executive & board mentoring","executive mentoring","exec"],
  ["mgr","New manager mentoring","leadership mentoring programme","mgr"],
  ["women","Women's mentoring programmes","women mentoring programme","women"],
  ["youth","Youth & student mentoring","youth mentoring","youth"],
  ["tech","Tech & AI career mentoring","tech mentorship","ai"],
  ["global","Diaspora & global career mentoring","diaspora mentoring","global"],
  ["faith","Faith & ministry mentoring","ministry mentoring","faith"],
  ["family","Next-generation family business mentoring","next generation mentoring","family"],
  ["creative","Creative industry mentoring","creative mentoring programme","creative"],
  ["prog","Corporate mentoring programme design","mentoring programme design","coach"],
  ["other","Something else (type it as a sub-niche)","mentoring","career"]],
 speaker:[
  ["lead","Leadership & management","leadership keynote","mgr"],
  ["future","Futurism, AI & the future of work","future of work keynote","ai"],
  ["strat","Strategy, economy & business outlook","business outlook keynote","exec"],
  ["innov","Innovation & digital transformation","innovation keynote","ai"],
  ["cyber","Cybersecurity & trust","cybersecurity keynote","ai"],
  ["sales","Sales, negotiation & growth","negotiation keynote","sales"],
  ["ent","Entrepreneurship & SMEs","entrepreneurship keynote","sme"],
  ["money","Money, wealth & financial behaviour","financial wellness speaker","money"],
  ["women","Women in leadership","women leadership speaker","women"],
  ["youth","Youth, students & graduates","youth speaker","youth"],
  ["faith","Faith & inspirational","inspirational speaker","faith"],
  ["well","Wellbeing & performance","wellbeing speaker","well"],
  ["green","Energy, climate & sustainability","sustainability keynote","green"],
  ["gov","Public policy & governance","governance speaker","gov"],
  ["creative","Creative economy & culture","creative economy speaker","creative"],
  ["other","Something else (type it as a sub-niche)","keynote speaker","mgr"]],
 mc:[
  ["conf","Corporate conferences & summits","conference MC","exec"],
  ["awards","Awards nights & galas","awards host","sales"],
  ["launch","Product launches & brand events","product launch host","sales"],
  ["agm","AGMs, investor days & town halls","AGM moderator","exec"],
  ["gov","Government, diplomatic & state events","official event MC","gov"],
  ["panel","Panel moderation & fireside chats","panel moderator","mgr"],
  ["pod","Podcasts, webinars & live streams","podcast host","creative"],
  ["virtual","Virtual & hybrid events","virtual event host","ai"],
  ["faith","Church & faith events","church event MC","faith"],
  ["wed","Weddings & social celebrations","wedding MC","family"],
  ["fest","Festivals, concerts & entertainment","festival host","creative"],
  ["sport","Sports events","sports event host","youth"],
  ["campus","Campus, youth & graduation events","graduation MC","youth"],
  ["charity","Charity & fundraising events","fundraising gala host","faith"],
  ["other","Something else (type it as a sub-niche)","event host","sales"]]
};
// Turn the compact rows into objects: {id, n, kw, m}
Object.keys(FOCUS).forEach(k=>{FOCUS[k]=FOCUS[k].map(([id,n,kw,m])=>({id:k+"-"+id,n,kw,m}));});

if(!S.focus||typeof S.focus!=="object")S.focus={};
function focusRole(){return typeof PRO==="function"?PRO().k:"coach";}
// The focus list for the current role. Coaches use the engine's own niches.
function focusList(k){k=k||focusRole();return k==="coach"||!FOCUS[k]?NICHES.map(n=>({id:n.id,n:n.n,kw:n.n,m:n.id})):FOCUS[k];}
function focusById(id){for(const k in FOCUS){const f=FOCUS[k].find(x=>x.id===id);if(f)return f;}return null;}
// The person's chosen focus for this role (null for coaches, who choose niches directly)
function focusCur(){const k=focusRole();if(k==="coach"||!FOCUS[k])return null;return focusById(S.focus[k])||null;}
// Options for a focus <select>. curBase is the base niche the page currently holds.
function focusOptions(curBase){const k=focusRole(),L=focusList(k);
 if(k==="coach"||!FOCUS[k])return L.map(x=>`<option value="${x.id}" ${x.id===curBase?"selected":""}>${esc(x.n)}</option>`).join("");
 const cur=focusCur(),sel=cur&&cur.m===curBase?cur.id:(L.find(x=>x.m===curBase)||{}).id;
 return L.map(x=>`<option value="${x.id}" ${x.id===sel?"selected":""}>${esc(x.n)}</option>`).join("");}
// Handle a pick: remember the role focus, then write its base niche to the page's state path (e.g. "ev.niche").
function focusPick(v,path){const f=focusById(v);if(f){S.focus[focusRole()]=f.id;v=f.m;focusSync();}else if(focusRole()==="coach"&&NICHES.some(x=>x.id===v)){S.ev=S.ev||{};S.ev.niche=v;if(S.buy)S.buy.niche=v;}
 if(path){const ks=path.split(".");let o=S;for(let i=0;i<ks.length-1;i++){o[ks[i]]=o[ks[i]]||{};o=o[ks[i]];}o[ks[ks.length-1]]=v;}
 save();render();}
// Keep every page on the same choice: the role's focus decides the base niche used by Events, Bodies, Buyers and Sonar.
function focusSync(){const k=focusRole();if(k==="coach"||!FOCUS[k])return;let f=focusCur();
 if(!f){f=FOCUS[k].find(x=>x.m===((S.ev||{}).niche||(S.profile||{}).niche))||FOCUS[k][0];S.focus[k]=f.id;}
 S.ev=S.ev||{};S.ev.niche=f.m;if(S.buy)S.buy.niche=f.m;if(S.sonar&&S.sonar.niche!=="all")S.sonar.niche=f.m;}
// The label the person should see for the field, e.g. "Your focus as a consultant"
function focusLabel(){const p=typeof PRO==="function"?PRO():{n:"Coach",k:"coach"};const w={consultant:"a consultant",trainer:"a trainer",facilitator:"a facilitator",mentor:"a mentor",speaker:"a speaker",mc:"an MC or host"}[p.k];return w?`Your focus as ${w}`:"Your niche";}
// Role chips: switch the role you are viewing as, from any page
function roleChips(){const cur=focusRole();return `<div class="flex" data-keep style="gap:6px;flex-wrap:wrap;margin:.4rem 0 0" role="group" aria-label="View as">${PROS.map(p=>`<button class="btn sm ${p.k===cur?"":"ghost"}" onclick="proPrimary('${p.k}')" aria-pressed="${p.k===cur}">${p.ic} ${esc(p.n)}</button>`).join("")}</div>`;}

// Switching role re-aligns every page to that role's focus.
if(typeof proPrimary==="function"){const _proPrimary=proPrimary;proPrimary=function(k){S.pros=[k,...S.pros.filter(x=>x!==k)];focusSync();_proPrimary(k);};}
try{focusSync();}catch(e){}
if(typeof proTap==="function"){const _proTap=proTap;proTap=function(k){const r=_proTap(k);try{focusSync();}catch(e){}return r;};}
