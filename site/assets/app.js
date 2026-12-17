/* iLPi Labs portal: data, views, router and interactions (no build step) */
(()=>{
/* ---------- data ---------- */
const P=[
 {slug:'bellangio',vid:'realestate',img:'previews/realestate.jpg',url:'https://casalinda.srv2185258.hstgr.cloud/en',host:'bellangio · real estate',name:'BELLANGIO',sector:'Real Estate',category:'Web Portal',oneLine:'Global property portal with listings in 40+ countries, off-market access and free valuations.',featured:1,
  problem:'An international property group needed one portal for homes, rentals, holiday homes and investment property across more than 40 countries, with private listings for registered buyers.',
  built:['Multilingual listing portal with search by country, type and price','Off-market listings visible only to registered clients','Free valuation request flow for sellers','Market pages per country and city','Fast image-led design that works on any phone'],
  tech:['Next.js','React','Node.js','PostgreSQL','Tailwind'],results:['One portal for 40+ countries','Private off-market channel for serious buyers','Valuation leads straight to the sales team']},
 {slug:'bellangio-crm',vid:'crm',img:'previews/crm.jpg',url:'https://j5n3cb.srv2082055.hstgr.cloud',host:'bellangio · crm',name:'Bellangio CRM',sector:'Real Estate',category:'CRM',oneLine:'Agency CRM with property pipelines, linked contacts and automatic tasks on every status change.',featured:1,
  problem:'A real estate agency tracked properties, owners and buyers in spreadsheets and lost follow-ups between agents.',
  built:['Dashboard with tasks, appointments, leads and viewing requests','Property pipeline from prospect to sold, for sale, rent and auction','Every contact linked to its property dossiers','Integrations with listing portals, telephony, accounting and AI texts','Mission Control for automatic tasks'],
  tech:['TypeScript','Node.js','PostgreSQL','React'],results:['One shared record per property','No missed follow-ups between agents','Listings published to partner portals from one place']},
 {slug:'bellangio-yachts',vid:'yacht',img:'img/yacht.jpg',host:'private demo · yachts',name:'Bellangio Yachts',sector:'Yachting',category:'Web Portal',oneLine:'Cinematic yacht brokerage site for Europe: yachts for sale, sell your yacht, services and offices.',featured:1,
  problem:'A new European yacht brokerage needed a launch site that feels like the product it sells: calm, cinematic and premium.',
  built:['Scroll-driven film hero along the Riviera','Yachts for sale and a sell-your-yacht flow','Services and offices pages','Light and dark display modes'],tech:['Next.js','React','GSAP'],results:['Opening in 2027','Full case study coming soon']},
 {slug:'pmgt-2027',vid:'metals',img:'img/bullion.jpg',host:'private demo · synthetic data',name:'PMGT 2027',sector:'Commodities',category:'Trading Platform',oneLine:'Private wholesale bullion desk: one request, private supplier quotes, like-for-like comparison, every step audited.',
  problem:'Wholesale bullion buyers compare supplier quotes by email and lose track of who offered what, on which terms.',
  built:['A buyer opens a case and invites named suppliers','Each supplier quotes privately; nobody sees a competitor','Like-for-like comparison where missing costs show as gaps','Every change writes an audit event','A simulated assistant that explains and drafts, never decides'],tech:['React','Node.js','PostgreSQL'],results:['Shown here as a demo with synthetic data','No orders, funds or real market prices in the demo']},
 {slug:'diesel-global-trading',vid:'fuel',img:'img/tanker.jpg',host:'private pilot · fictional data',name:'Diesel Global Trading',sector:'Energy',category:'Trading Platform',oneLine:'Private diesel trading desk that takes a deal from enquiry to settled cargo on one shared cargo record.',
  problem:'Quotes in email, revised windows in chat and missing specification sheets leave buyers unsure which terms to sign.',
  built:['One cargo ID with one agreed revision','Offers opened up term by term, earlier versions kept','Route view to the delivery port','Operator review and named invitations','Five roles on one shared record'],tech:['React','Node.js','PostgreSQL'],results:['Pilot with fictional people, companies and prices']},
 {slug:'bellangio-live',vid:'events',img:'img/stage.jpg',host:'private demo · concerts',name:'Bellangio Live',sector:'Events',category:'Web Portal',oneLine:'Concert organiser site with an immersive stage hero, concert calendar, venues, productions and ticket links.',
  problem:'A concert organiser wanted fans to feel the show before they buy, then find the date and ticket in two clicks.',
  built:['Film hero that walks from the crowd to backstage','Concert calendar and venue pages','Productions overview','Official ticket links and presale alerts'],tech:['React','Vite','GSAP'],results:['Full case study coming soon']},
 {slug:'excalibur-bcr',vid:'construction',img:'img/excalibur-tower.jpg',host:'excalibur-bcr · local build',name:'Excalibur BCR',sector:'Construction',category:'Management Suite',oneLine:'Construction management suite: crews, weekly hours and m², invoices, costs and margin.',featured:1,
  problem:'A construction team leader staffs crews for large contractors, bills per hour or per m², and needed to see the margin on every job.',
  built:['Photo-real public website where a tower builds as you scroll, in English, Dutch and Polish','CRM for contractors, crews, projects, rates and weekly registers','Chat bot that turns a message into a timesheet or invoice','Supervising agent that flags budget, time and margin risks','Every amount computed from stored rates and quantities'],
  tech:['Astro','GSAP','Node.js','PostgreSQL','Telegram API','Claude'],results:['Margin visible per job and per week','Invoices built from approved hours and m²','One system across four connected apps']},
 {slug:'mapexx',vid:'jarvis',img:'previews/jarvis.jpg',url:'https://srv2233848.hstgr.cloud/',host:'mapexx · agent core',name:'MAPEXX',sector:'AI Agents',category:'Agent System',oneLine:'Jarvis-style supervisor that runs and monitors a team of AI agents.',featured:1,
  problem:'A company running several business systems wanted one AI core to watch them, report and propose actions.',
  built:['Central AI core with secure sign-in','Agents that read connected systems through read-only doors','Reports and warnings computed in code','Proposed actions that a human approves'],
  tech:['Node.js','TypeScript','Claude','PostgreSQL'],results:['One place to see what every system is doing','Warnings before problems become costs','Humans approve every action that writes or sends']},
 {slug:'beent',vid:'invoice',img:'previews/invoice.jpg',url:'showcase/beent/',host:'beent.cloud · presentation',name:'Beent Smart Invoice',sector:'Finance',category:'AI Automation',oneLine:'Chat-to-invoice assistant: a message becomes a timesheet, work slip or invoice PDF.',featured:1,
  problem:'Field teams sent hours and measurements by chat, and someone retyped them into invoices every week.',
  built:['Chat bot that reads a message and drafts the document','Sender confirms before anything is saved','Timesheets, work slips per hour or m², and invoices','PDFs sent to the client','Admin panel for review'],
  tech:['Node.js','Telegram API','Claude','PDF'],results:['No retyping of hours and measurements','Documents confirmed by the person who sent them','PDF out the same day']},
 {slug:'zorginstellingen-service',vid:'zorg',img:'img/zorg-street.jpg',url:'https://ilpi65122-blip.github.io/125-Healthcare-zorg-27/',host:'zorginstellingen · home care',name:'Zorginstellingen Service',sector:'Healthcare',category:'Web Portal',oneLine:'Home-support website for young people, parents and adults, with clear routes for families and referrers.',
  problem:'A new home-support service needed families, clients and professional referrers to each find the right next step, without being asked for medical details online.',
  built:['Support finder: three quick questions, nothing saved or sent','Example day that moves from morning to evening','Plan builder that writes an example support plan in plain words','Personal budget (PGB) explained in four steps','Referral route with a checklist for professionals','English and Dutch, with a larger-text switch'],
  tech:['Astro','TypeScript'],results:['Pre-launch: the service is preparing to start','One clear route for clients, families and referrers','No medical questions on the public site']},
 {slug:'build-board',vid:'buildboard',img:'img/build-board-sky.jpg',url:'https://ilpi65122-blip.github.io/build-board-front-page/',host:'build board · front page',name:'Build Board',sector:'AI Agents',category:'AI Build Tool',oneLine:'One screen to let AI build your app while you keep the decisions: what is planned, being built and checked.',
  problem:'AI builds fast but forgets what was agreed, and says it is done before anyone has checked.',
  built:['Every idea becomes one small job with a list that says when it is done','One AI writes the test, another writes the code, another reviews it','Goals, decisions and problems kept as plain notes in your own folder','Your yes at three points; an open problem blocks the final sign-off','Scroll-film front page with a try-it simulation'],
  tech:['JavaScript','WebGL','Claude','Codex'],results:['In development: 9 of its 22 parts are finished','The AI steps are still being tested','You can try one idea in the simulation on the page']}
];
const SECT={ 'Real Estate':'img/sector-realestate.jpg','Yachting':'img/yacht.jpg','Commodities':'img/bullion.jpg','Energy':'img/tanker.jpg','Events':'img/stage.jpg','Construction':'img/excalibur-crews.jpg','AI Agents':'img/sector-agents.jpg','Finance':'img/sector-finance.jpg','Healthcare':'img/zorg-home.jpg'};
const SLINE={'Real Estate':'A public portal for 40+ countries, and the agency CRM behind it.','Yachting':'A brokerage site as calm and cinematic as the yachts it sells.','Commodities':'Private bullion quotes, compared like for like.','Energy':'Diesel deals from enquiry to settled cargo, on one shared record.','Events':'A concert site that walks fans from the crowd to backstage.','Construction':'Crews, hours, invoices and margin in one suite.','AI Agents':'Agents that watch, report and build, with a person in charge.','Finance':'A chat message becomes a checked invoice.','Healthcare':'Home support explained in plain words, in two languages.'};
const S=[
 {id:'agents',name:'AI agents and orchestration',short:'Agents that run tasks, report and escalate to a human.',img:'previews/jarvis.jpg',proof:['mapexx','build-board'],get:['Agents connected to your systems','Daily reports and early warnings','Human approval on every action','Audit log of what each agent did'],icon:'M12 3a4 4 0 0 1 4 4v1a4 4 0 0 1-8 0V7a4 4 0 0 1 4-4z M5 21a7 7 0 0 1 14 0'},
 {id:'platforms',name:'CRM and business platforms',short:'Custom CRMs, trading desks and management suites.',img:'img/bullion.jpg',proof:['bellangio-crm','pmgt-2027','excalibur-bcr'],get:['One source of truth for your records','Pipelines, tasks and documents','Money computed from stored data','Roles and secure sign-in'],icon:'M4 6h16M4 12h16M4 18h10'},
 {id:'portals',name:'Web portals',short:'Fast, multilingual, scroll-driven public sites.',img:'img/yacht.jpg',proof:['bellangio','bellangio-yachts','bellangio-live','zorginstellingen-service'],get:['Design with motion that sells','Listings, search and lead forms','Several languages from day one','Hosting and care'],icon:'M3 5h18v14H3z M3 9h18'},
 {id:'bots',name:'Automation bots',short:'Chat bots that turn messages into documents and records.',img:'img/beent-front.jpg',proof:['beent'],get:['Telegram and WhatsApp bots','Message to timesheet, slip or invoice','Confirmation before saving','PDFs sent automatically'],icon:'M4 5h16v11H8l-4 4z'}
];
const T=['Claude','Next.js','React','Node.js','TypeScript','PostgreSQL','Three.js','GSAP','Astro','Telegram','WhatsApp','Tailwind','Vite','Docker'];
const FAQ=[
 ['How long does a build take?','Most platforms go live in 6 to 12 weeks. You see working screens every week, and we agree the scope in writing before we start.'],
 ['Do you work with companies outside the Netherlands?','Yes. We work with clients internationally and build in English, Dutch, Polish and other languages on request.'],
 ['Who owns the code?','You do. The code lives in your repository and runs on your own server or account.'],
 ['How do you keep AI safe in a business?','Numbers are computed by code, not by a model. Agents read through read-only connections, and any action that writes, sends or publishes waits for a human to approve it.'],
 ['What happens after launch?','We host, monitor and update the platform, and add features in small releases.']
];
const FLAG=[
 {slug:'bellangio',bg:'previews/realestate.jpg',k:'Real estate · Web portal',h:'One portal for <em>40+</em> countries.',li:['Homes, rentals, holiday homes and investment property in one search','Off-market listings for registered buyers only','Valuation requests straight to the sales team'],phone:'img/re.jpg'},
 {slug:'pmgt-2027',bg:'img/bullion.jpg',k:'Commodities · Trading desk',h:'Bullion quotes, kept <em>private.</em>',li:['One request, private quotes from invited suppliers','Like-for-like comparison where gaps never count as zero','Every step written to an audit trail (demo, synthetic data)'],phone:'previews/metals.jpg'},
 {slug:'mapexx',bg:'previews/jarvis.jpg',k:'AI agents · Supervisor',h:'One core that <em>watches</em> every system.',li:['Agents read connected systems through read-only doors','Signals and warnings computed in code, not guessed','A human approves every action that writes or sends'],phone:'previews/jarvis.jpg'},
 {slug:'excalibur-bcr',bg:'img/excalibur-tower.jpg',k:'Construction · Management suite',h:'Margin, visible on <em>every</em> job.',li:['Crews, weekly hours and m² measured per project','Invoices built from approved hours, never typed twice','A chat bot and a supervising agent around one CRM'],phone:'img/c-room-4-ceiling.jpg'}
];

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s),$$=(s,root=document)=>[...root.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bySlug=s=>P.find(p=>p.slug===s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const split=(html)=>{let i=0;return html.replace(/(<[^>]+>)|([^<\s]+)/g,(m,tag,word)=>tag?tag:`<span class="w"><i style="--i:${i++}">${word}</i></span>`)};
const arrow='<i class="arr">→</i>';
const btn=(href,txt,cls='pri',ext)=>`<a class="btn ${cls} mag" href="${href}"${ext?' target="_blank" rel="noopener"':''}><span>${txt}</span>${arrow}</a>`;
const label=t=>`<div class="label">${t}</div>`;
/* ---- self-made header art and service scenes (no project images) ---- */
const headArt=(chips=[])=>`<div class="hart" aria-hidden="true"><div class="hart-in"><i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i><div class="ring r1"><i></i></div><div class="ring r2"><i></i></div><div class="ring r3"><i></i></div><div class="prism"><b class="slab s1"><u></u></b><b class="slab s2"><u></u></b><b class="base"></b></div><div class="grid3"></div>${Array.from({length:16},(_,i)=>`<i class="pt" style="--x:${(i*37+11)%100}%;--y:${(i*53+7)%100}%;--d:${-(i%8)*1.1}s;--s:${2+(i%3)}px"></i>`).join('')}${chips.map((c,i)=>`<span class="hchip c${i}"><i></i>${c}</span>`).join('')}</div></div>`;
const SCN={};
SCN.phone=()=>`<div class="sc sc-phone" data-loop="6" aria-hidden="true">
    <div class="ph-stage"><div class="ph">
     <div class="ph-side"></div><div class="ph-body"><div class="ph-scr">
      <div class="ph-top"><b class="av">iL</b><span><strong>iLPi Labs</strong><small>online · replies within a day</small></span></div>
      <div class="ph-msgs">
       <p class="me" data-k="0">Hi! We need a CRM for our agency 👋</p>
       <p class="typing" data-k="1"><i></i><i></i><i></i></p>
       <p class="them" data-k="2">Happy to help. A 20 min call tomorrow at 10:00?</p>
       <p class="me" data-k="3">Perfect, see you then ✓✓</p>
      </div>
      <div class="ph-in"><span>Message</span><b>➤</b></div>
     </div><i class="notch"></i></div>
     <div class="ph-shadow"></div></div>
     <div class="fly" data-k="4">➤</div>
     <div class="pop p1" data-k="0"><i></i>New message</div>
     <div class="pop p2" data-k="2"><i></i>Call booked · 10:00</div>
    </div></div>`;
const techBg=(v='a')=>{const seed=[...v].reduce((a,c)=>a+c.charCodeAt(0),0);let r=seed;const rnd=()=>(r=(r*9301+49297)%233280)/233280;const tr=[];for(let i=0;i<14;i++){let x=Math.round(rnd()*20)*50,y=Math.round(rnd()*12)*50,d=`M${x} ${y}`;for(let k=0;k<4;k++){if(k%2){y+=Math.round(rnd()*4-2)*50}else{x+=Math.round(rnd()*6-3)*50}d+=` L${x} ${y}`}tr.push([d,x,y])}
return `<div class="tbg tbg-${v}" aria-hidden="true"><i class="tg1"></i><i class="tg2"></i><svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">${tr.map(([d,x,y],i)=>`<path d="${d}" class="tt"/><path d="${d}" class="tp" style="--d:${-(i*.9).toFixed(1)}s;--c:${['#FF5A1F','#FF2E93','#7C5CFF'][i%3]}"/><circle cx="${x}" cy="${y}" r="4" class="tn" style="--d:${-(i*.6).toFixed(1)}s"/>`).join('')}</svg></div>`};
const PUI={
'bellangio':{c:'#E7B46A',t:'BELLANGIO',s:'Search 40+ countries',rows:[['Sea-view villa','Coast · 4 bed'],['City apartment','Centre · 2 bed'],['Holiday home','Lake · 3 bed']],cta:'Request valuation',kind:'list'},
'pmgt-2027':{c:'#D9B45A',t:'PMGT 2027',s:'Request Q-0417 · 1 kg bar',rows:[['Supplier A','98'],['Supplier B','91'],['Supplier C','84']],cta:'Compare like for like',kind:'bars'},
'mapexx':{c:'#FF2E93',t:'MAPEXX',s:'7 agents online',rows:[['Finance agent','watching'],['Sales agent','drafting'],['Ops agent','alert']],cta:'Approve draft · GO',kind:'agents'},
'excalibur-bcr':{c:'#D9A741',t:'Excalibur BCR',s:'Week 50 · Project demo',rows:[['Crew A','38 h'],['Crew B','312 m²'],['Crew C','40 h']],cta:'Approve week',kind:'list'}};
const phoneUI=slug=>{const u=PUI[slug]||PUI.mapexx;return `<div class="pui" style="--pc:${u.c}" aria-hidden="true"><div class="pui-sb"><span>9:41</span><i></i></div><div class="pui-h"><b>${u.t}</b><small>${u.s}</small></div>
<div class="pui-b">${u.rows.map(([a,b],k)=>`<div class="pui-r k${u.kind}" style="--d:${k*.35}s"><i class="th"></i><span><strong>${a}</strong><small>${u.kind==='bars'?`<em style="--w:${b}%"></em>`:b}</small></span>${u.kind==='agents'?`<i class="st ${b}"></i>`:''}</div>`).join('')}
<div class="pui-chart">${[40,65,50,80,60,92].map((h,k)=>`<i style="--h:${h}%;--d:${k*.15}s"></i>`).join('')}</div></div>
<div class="pui-cta">${u.cta}</div><div class="pui-nav"><i></i><i></i><i></i><i></i></div></div>`};
const VICON={'img/c-room-1-measure.jpg':'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4M8 12h8M8 16h5"/></svg>','img/c-room-3-board.jpg':'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12"/></svg>','img/c-tower-dusk.jpg':'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 2 5 5.5 5 9.5L14.5 15h-5L7 12.5C7 8.5 9 5 12 3z"/><circle cx="12" cy="10" r="1.6"/><path d="M9.5 15L8 20l4-2 4 2-1.5-5"/></svg>','img/bullion.jpg':'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h10M4 17h6"/><path d="M15 16l2 2 4-4.5"/></svg>','img/c-office-unfinished.jpg':'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><path d="M15.5 11l2 2 4-4"/></svg>','previews/crm.jpg':'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/><circle cx="12" cy="15" r="1.4"/></svg>'};
const scene=id=>SCN[id]();
/* ---- realistic app screens (demo data) for How it works, Process and FAQ ---- */
const ok='<svg class="ck" viewBox="0 0 16 16"><path d="M3 8.5l3 3 7-7"/></svg>';
const rsW=(c,n,b)=>`<div class="sc rs rs-${c}" data-loop="${n}" aria-hidden="true"><div class="rsi">${b}</div></div>`;
const win=(t,b,x='')=>`<div class="win"><div class="wb"><i></i><i></i><i></i><span>${t}</span>${x}</div><div class="wbd">${b}</div></div>`;
const phone=b=>`<div class="rph"><div class="rph-scr"><div class="rph-sb"><b>16:02</b><span>5G ▮▮▮</span></div>${b}</div></div>`;
const RS={
msg:()=>rsW('msg',5,phone(`<div class="tg-h"><i class="av">H</i><div><b>Hours bot</b><small>bot · online</small></div></div>
<div class="tg-b"><span class="day">Today</span>
<p class="m me" data-k="0">Week 50 Delft North: 5 × 8 h, ceiling 42 m²<span class="tm">16:02 ✓✓</span></p>
<div class="m bot" data-k="1"><b>Draft timesheet · week 50</b><table><tr><td>Hours</td><td>40 h</td></tr><tr><td>Ceiling</td><td>42 m²</td></tr></table>Is this right?<div class="kb"><span>✓ Confirm</span><span>Edit</span></div></div>
<p class="m me" data-k="2">✓ Confirm<span class="tm">16:02 ✓✓</span></p>
<div class="m bot okm" data-k="3">Saved as <b>TS-W50-118</b>. Sent to your team lead.</div></div>
<div class="tg-in"><span>Message</span><i>➤</i></div>`)+`<div class="side">${[['T','Telegram','12 today'],['W','WhatsApp','4 today'],['F','Web form','2 today']].map(([a,b,c],i)=>`<div class="chn"><i class="c${i}">${a}</i><span><b>${b}</b><small>${c}</small></span><em></em></div>`).join('')}</div>`),
agents:()=>rsW('agents',8,win('Supervisor · agent console',`<aside><small>Agents</small>${[['Intake','reading','g'],['Timesheet','drafting','y'],['Invoice','drafting','y'],['Budget','watching','g'],['Report','idle','x']].map(([a,b,c])=>`<div class="ag"><i class="d ${c}"></i><b>${a}</b><em>${b}</em></div>`).join('')}</aside>
<main><small>Activity</small>${[['16:02:11','Intake','new Telegram message from crew lead'],['16:02:12','Timesheet','read project DN-04','read-only'],['16:02:12','Timesheet','read rate agreement RA-07','read-only'],['16:02:13','Invoice','draft INV-0412 created','draft'],['16:02:13','Budget','DN-04 at 71% of budget','ok']].map(([t,a,b,c],i)=>`<p class="lg" data-k="${i}"><time>${t}</time><b>${a}</b>${b}${c?`<em class="t-${c}">${c}</em>`:''}</p>`).join('')}
<div class="draft" data-k="5"><div><small>Draft ready</small><b>INV-0412 · Delft North · week 50</b></div><span>🔒 waits for checks + approval</span></div></main>`,'<em>● live</em>')),
calc:()=>rsW('calc',7,win('Calculation · INV-0412',`<table class="ct"><tr><th>Line</th><th>Qty</th><th>Rate</th><th>Amount</th><th>Source</th></tr>
<tr data-k="0"><td>Labour</td><td>40 h</td><td>€ 42.00</td><td>€ 1,680.00</td><td><em>RA-07</em></td></tr>
<tr data-k="1"><td>Ceiling boards</td><td>42 m²</td><td>€ 18.50</td><td>€ 777.00</td><td><em>RA-07</em></td></tr>
<tr class="sub" data-k="2"><td colspan="3">Subtotal</td><td>€ 2,457.00</td><td></td></tr>
<tr class="sub" data-k="2"><td colspan="3">VAT 21%</td><td>€ 515.97</td><td></td></tr>
<tr class="tot" data-k="2"><td colspan="3">Total</td><td>€ 2,972.97</td><td></td></tr></table>
<div class="chk">${['Rates match agreement RA-07','Quantities match timesheet TS-W50-118','Totals recomputed by code','Week 50 is open, not locked'].map((c,i)=>`<p data-k="${3+Math.floor(i/2)}">${ok}${c}</p>`).join('')}</div>
<div class="aud" data-k="4">Audit · computed by code v2.4 · 16:02:14 · no model touched the numbers</div>`)),
approve:()=>rsW('approve',5,phone(`<div class="lock"><b>16:03</b><small>Thursday 17 December</small></div>
<div class="nt" data-k="0"><div class="nh"><i class="av">E</i><span>CRM · now</span></div><b>Approval needed</b><p>Invoice INV-0412 · Delft North week 50 · <strong>€ 2,972.97</strong></p><div class="nb"><span class="ap">Approve<i class="tap" data-k="1"></i></span><span>Reject</span></div></div>
<div class="nt okn" data-k="2"><div class="nh"><i class="av">E</i><span>CRM · now</span></div><b>${ok}Approved by Team lead</b><p>INV-0412 is released to send. 16:03</p></div>
<div class="rph-home"></div>`)+`<div class="side roles"><small>Who can approve</small>${[['Team lead','approve','g'],['Office','approve','g'],['Crew','view only','x']].map(([a,b,c])=>`<div class="chn"><i class="d ${c}"></i><span><b>${a}</b><small>${b}</small></span></div>`).join('')}</div>`),
result:()=>rsW('result',6,`<div class="pdf" data-k="0"><div class="pt"><b>INVOICE</b><small>INV-2026-0412</small></div><div class="pa"><span><small>From</small>Excalibur BCR</span><span><small>To</small>Contractor (demo) B.V.</span></div>
<div class="pm"><span><small>Project</small>Delft North · week 50</span><span><small>Due</small>16 Jan 2027</span></div><div class="pl"><p><span>Labour · 40 h × € 42.00</span><b>€ 1,680.00</b></p><p><span>Ceiling boards · 42 m² × € 18.50</span><b>€ 777.00</b></p><p><span>VAT 21%</span><b>€ 515.97</b></p></div><div class="ptot"><span>Total</span><b>€ 2,972.97</b></div><i class="ptag">PDF</i></div>
${win('CRM · Delft North',`<small>Invoice INV-0412</small>${['Drafted by agent','Checked by code','Approved by Team lead','PDF sent to contractor','CRM record updated'].map((s,i)=>`<p class="st" data-k="${i}">${ok}<span>${s}</span><time>16:0${i<2?2:3}</time></p>`).join('')}`)}
<div class="toast" data-k="4">${ok}Sent · contractor has the invoice</div>`),
brief:()=>rsW('brief',6,win('Brief · Field hours bot.md',`<h4>Field hours bot</h4><small class="meta">1 page · owner: client · v3</small>
<h5>Who it is for</h5><p>Crew leads on site, 12 people, phones only.</p>
<h5>It must</h5>${['Turn a chat message into a timesheet','Use the agreed rates, never guess','Send an invoice only after approval'].map((t,i)=>`<p class="li" data-k="${i}">${ok}${t}</p>`).join('')}
<h5>Done looks like</h5><p>Week 50 invoiced from chat in under 5 minutes.</p>
<div class="sig" data-k="3">${ok}Signed off by client · 17 Dec</div>`)),
proto:()=>rsW('proto',6,`<div class="cv"><small class="cvt">Prototype · 3 screens · clickable</small>${[['Chat','<em>Today</em><p class="r">Delft North, 5 × 8 h</p><p>40 h for week 50. Right?</p><p class="r">Yes</p>','Send'],['Confirm','<h6>Week 50</h6><dl><dt>Project</dt><dd>Delft North</dd><dt>Hours</dt><dd>40 h</dd><dt>Rate</dt><dd>€ 42.00</dd><dt>Total</dt><dd><b>€ 1,680.00</b></dd></dl>','Confirm'],['Done','<i class="okb">✓</i><h6 class="c">Timesheet saved</h6><em>Your team lead gets it now</em>','New message']].map(([t,b,u],i)=>`<div class="ab a${i}" data-k="${i}"><small>${i+1} · ${t}</small><div class="abs">${b}<u>${u}</u></div></div>`).join('')}
<svg class="fl" viewBox="0 0 600 480" preserveAspectRatio="none"><path data-k="1" d="M180 170 C200 150 210 150 228 170"/><path data-k="2" d="M372 170 C392 150 402 150 420 170"/></svg>
<div class="er" data-k="3"><small>Data model</small><div class="tbls">${[['Project','id','name','budget'],['Timesheet','project_id','hours','m²'],['Rate','project_id','per_hour','per_m²']].map(([h,...f])=>`<div><b>${h}</b>${f.map(x=>`<span>${x}</span>`).join('')}</div>`).join('')}</div></div><i class="cur">➤</i></div>`),
build:()=>rsW('build',7,win('invoice.ts — editor',`<div class="tabs"><span class="on">invoice.ts</span><span>invoice.test.ts</span></div>
<pre class="code"><i>1</i><k>export function</k> <f>lineAmount</f>(qty: <t>Cents</t>, rate: <t>Cents</t>) {
<i>2</i>  <k>return</k> Math.<f>round</f>(qty * rate / <n>100</n>);
<i>3</i>}
<i>4</i>
<i>5</i><f>test</f>(<s>'labour 40 h × €42.00'</s>, () => {
<i>6</i>  <f>expect</f>(<f>lineAmount</f>(<n>4000</n>, <n>4200</n>)).<f>toBe</f>(<n>168000</n>);
<i>7</i>});</pre>
<div class="term"><p>$ npm test</p>${['lineAmount · 12 tests','approval gate · 9 tests','contract: CRM write API · 6 tests'].map((t,i)=>`<p class="g" data-k="${i}">✓ ${t}</p>`).join('')}<p class="sum" data-k="3">Tests 48 passed (48) · 2.1 s</p></div>
<div class="prev" data-k="4"><i class="d g"></i>Preview updated · week 3</div>`)),
live:()=>rsW('live',7,win('deploy · production',`<pre class="dep"><p>$ deploy production</p>${['Build 1.4.0','Database migrated','Server restarted','HTTPS certificate valid'].map((t,i)=>`<p data-k="${i}"><g>✓</g> ${t}</p>`).join('')}</pre>
<div class="lv" data-k="4"><div><i class="d g"></i><b>Live</b><small>app.your-company.nl</small></div><div class="lang"><span class="on">EN</span><span>NL</span><span>PL</span></div><div class="tr"><small>Team trained</small><b>6 people</b></div></div>`)),
care:()=>rsW('care',5,win('Monitoring · last 30 days',`<div class="kp">${[['Uptime','99.98%'],['Response','182 ms'],['Errors','0']].map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
<svg class="spark" viewBox="0 0 300 60" preserveAspectRatio="none"><path d="M0 40 L20 36 L40 38 L60 30 L80 34 L100 28 L120 31 L140 24 L160 27 L180 22 L200 26 L220 20 L240 23 L260 18 L280 21 L300 16"/></svg>
<div class="alrt" data-k="0"><i class="d o"></i><div><b>Budget agent</b><p>Delft North at 92% of budget, 3 weeks left. Proposal: review the crew plan.</p></div><span>Open</span></div>
<div class="rel" data-k="1">${ok}Release 1.4.2 · small fix · shipped</div>`,'<em>● all systems normal</em>')),
faq:()=>rsW('faq',7,win('Chat · iLPi Labs',`<div class="intro"><i class="av">iL</i><div><b>iLPi Labs</b><small>Ask anything about your project</small></div></div>${[['me','How long does a build take?'],['us','Most platforms go live in 6 to 12 weeks. You see working screens every week.'],['me','Who owns the code?'],['us','You do. Your code, your server, your data.'],['me','Can it work with our current CRM?']].map(([w,t],i)=>`<p class="q ${w}" data-k="${i}">${t}</p>`).join('')}<p class="q us typ" data-k="5"><i></i><i></i><i></i></p>`,'<em>● replies within a day</em>'))
};

/* the four services, as realistic app screens (demo data) */
Object.assign(SCN,{
agents:()=>rsW('sva',6,win('Supervisor · today',`<div class="vh"><b>Needs your approval</b><em>1</em></div>
<div class="apv"><i class="av b1">B</i><div><b>Budget agent</b><small>2 min ago</small><p>Delft North is at 92% of budget with 3 weeks left. Review the crew plan?</p><div class="abt"><span class="go">Approve<i class="tap" data-k="1"></i></span><span>Later</span></div></div></div>
<div class="apv ok2" data-k="2">${ok}<div><b>Approved by you</b><p>Planning agent is drafting the new crew plan.</p></div></div>
<small class="sh">Done today</small>
${[['M','b2','Mail agent','12 enquiries sorted, 3 replies drafted','08:10'],['F','b3','Finance agent','Week 50 invoices checked, 0 differences','08:24'],['R','b4','Report agent','Morning report sent to the team','08:30']].map(([l,k,n,t,h],i)=>`<div class="dn" data-k="${3+i}"><i class="av ${k}">${l}</i><div><b>${n}</b><p>${t}</p></div><time>${h}</time></div>`).join('')}`,'<em>● 7 agents online</em>')),
platforms:()=>rsW('svp',5,win('CRM · Sales pipeline',`<div class="vh"><b>Pipeline</b><span class="srch">Search homes, people…</span></div>
<div class="pip">${[['New',4,[['img/zorg-street.jpg','Canal house','€ 895,000','Today'],['img/c-tower-dusk.jpg','Tower flat 8B','€ 420,000','Today']]],['Viewing',3,[['img/sector-realestate.jpg','Garden villa','€ 1,250,000','Fri 10:00'],['img/sector-realestate.jpg','Patio home','€ 565,000','Fri 14:30','background-size:330%;background-position:72% 38%']]],['Offer',2,[['img/excalibur-tower.jpg','Penthouse 12','€ 780,000','Offer in']]]].map(([t,n,r],x)=>`<div class="pc"><small>${t}<em>${n}</em></small>${x==2?'<div class="pk nw" data-k="2"><i style="background-image:url(img/yacht.jpg)"></i><b>Harbour loft</b><p>€ 640,000<span>New offer</span></p></div>':''}${r.map(([g,h,p,s,z=''])=>`<div class="pk"><i style="background-image:url(${g});${z}"></i><b>${h}</b><p>${p}<span>${s}</span></p></div>`).join('')}</div>`).join('')}</div>
<div class="ptoast" data-k="3">${ok}Offer logged · task made for the agent</div>`)),
portals:()=>rsW('svw',8,win('your-company.com',`<div class="wn"><b>Casa Nova</b><span>Homes</span><span>Areas</span><span>Sell</span><div class="lang">${['EN','NL','PL'].map((l,i)=>`<span class="lg${i}">${l}</span>`).join('')}</div></div>
<div class="wh">${[['Find a home by the water.','City or area','Search'],['Vind een huis aan het water.','Stad of regio','Zoeken'],['Znajdź dom nad wodą.','Miasto lub region','Szukaj']].map(([h,q,b],i)=>`<div class="wt w${i}"><h4>${h}</h4><div class="ws"><span>${q}</span><span>€ 400k – € 900k</span><u>${b}</u></div></div>`).join('')}</div>
<div class="wc">${[['img/zorg-street.jpg','€ 895,000','Canal house · 4 bed'],['img/excalibur-tower.jpg','€ 780,000','Penthouse · 3 bed'],['img/c-tower-dusk.jpg','€ 420,000','Tower flat · 2 bed']].map(([g,p,t])=>`<div><i style="background-image:url(${g})"></i><b>${p}</b><small>${t}</small></div>`).join('')}</div>`)),
bots:()=>rsW('svb',6,phone(`<div class="wa-h"><i class="av">S</i><div><b>Site bot</b><small>online</small></div></div>
<div class="wa-b"><div class="wm me pho"><i style="background-image:url(img/c-room-4-ceiling.jpg)"></i>Ceiling done, 42 m²<span class="tm">16:02 ✓✓</span></div>
<div class="wm" data-k="1"><b>Work slip · Delft North</b><br>42 m² × € 18.50 = <b>€ 777.00</b><br>Save it?<span class="tm">16:02</span></div>
<div class="wm me" data-k="2">Yes<span class="tm">16:03 ✓✓</span></div>
<div class="wm fil" data-k="3"><i>PDF</i><div><b>Slip-W50-118.pdf</b><small>1 page · 84 kB</small></div></div></div>
<div class="wa-in"><span>Message</span><i>🎤</i></div>`)+`<div class="recs"><div class="rec" data-k="3">${ok}<div><b>Saved in the CRM</b><small>Slip 118 · 42 m²</small></div></div><div class="rec" data-k="4">${ok}<div><b>PDF sent</b><small>to the contractor</small></div></div></div>`)
});

const frame=(p,opts={})=>`<div class="frame"><div class="chrome"><i></i><i></i><i></i><b>${esc(p.host||p.name)}</b></div><div class="media"><video muted loop playsinline preload="${opts.eager?'auto':'none'}" poster="previews/${p.vid}.jpg" ${opts.auto?'data-auto':''}><source src="previews/${p.vid}.mp4" type="video/mp4"></video></div></div>`;
const card=(p,i=0)=>`<article class="card rv" style="--d:${(i%3)*.08}s" data-sector="${esc(p.sector)}" data-slug="${p.slug}">
  <div class="tilt" data-view="${p.slug}" role="button" tabindex="0" aria-label="Open ${esc(p.name)} in the viewer">${frame(p,{auto:1})}<span class="glare"></span><span class="float">${p.url?'Live site ↗':'Preview'}</span></div>
  <div class="meta"><div><h3>${esc(p.name)}</h3><p>${esc(p.oneLine)}</p><div class="links"><a class="link" href="#p-${p.slug}">Case study →</a>${p.url?`<a class="link" href="${p.url}" target="_blank" rel="noopener">Live site ↗</a>`:''}</div></div><span class="tag">${esc(p.category)}</span></div></article>`;
const head=(l,h,p)=>`<div class="head"><div>${label(l)}<h2 class="split rv">${split(h)}</h2></div>${p?`<p class="lead rv" style="--d:.2s">${p}</p>`:''}</div>`;
const icon=d=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const sectors=()=>{const m={};for(const p of P)m[p.sector]=(m[p.sector]||0)+1;return Object.entries(m)};
const contour=()=>`<svg class="contour" viewBox="0 0 1200 800" preserveAspectRatio="none" aria-hidden="true">${Array.from({length:14},(_,i)=>`<path d="M0 ${120+i*48} C 300 ${60+i*52}, 500 ${220+i*40}, 800 ${140+i*50} S 1100 ${90+i*55}, 1200 ${160+i*46}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1"/>`).join('')}</svg>`;
const ctaBand=(h='Build the <em>next one.</em>',p='Tell us what your business runs on. We reply within one working day with a first plan.',img='previews/realestate.jpg')=>`<section class="expand" data-dot="Start"><div class="box" data-expand>${techBg('cta')}<div class="wrap">${label('Start a project')}<h2 class="split rv">${split(h)}</h2><p class="rv">${p}</p><div class="cta rv">${btn('#contact','Start a project')}${btn('https://wa.me/31626602131','WhatsApp us','sec',1)}</div></div></div></section>`;

/* ---------- hero live wall ---------- */
const WALL=[['bellangio','bellangio-crm','bellangio-yachts'],['pmgt-2027','build-board','bellangio-live','excalibur-bcr'],['diesel-global-trading','beent','zorginstellingen-service']];
function wallCols(){
 return WALL.map(col=>{const ps=col.map(s=>P.find(p=>p.slug===s)).filter(Boolean);const cards=[...ps,...ps].map(p=>`<div class="lw-card"><div class="chrome"><i></i><i></i><i></i><b>${esc(p.host)}</b></div><div class="media"><img src="previews/${p.vid}.jpg" alt="" data-vid="${p.vid}"></div></div>`).join('');return `<div class="lw-col">${cards}</div>`}).join('');
}
function startWall(){
 const tilt=$('.lw-tilt');if(!tilt||reduce)return;
 const cols=$$('.lw-col',tilt),speeds=[-34,28,-24];
 if(innerWidth>=760)$$('.lw-col:nth-child(2) img[data-vid]',tilt).forEach(im=>{const v=document.createElement('video');v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.poster=im.src;v.setAttribute('muted','');v.setAttribute('playsinline','');v.src=`previews/wall/${im.dataset.vid}.mp4`;im.replaceWith(v)});
 let id,t0=performance.now(),mx=0,my=0,cx=0,cy=0,vis=true;
 const wv=()=>$$('video',tilt);
 const io=new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(!vis)wv().forEach(v=>v.pause());if(vis&&!id)id=requestAnimationFrame(f)});io.observe(tilt);
 const vio=new IntersectionObserver(es=>{for(const e of es){const v=e.target;if(e.isIntersecting&&vis)v.play().catch(()=>{});else v.pause()}});wv().forEach(v=>{v.autoplay=false;v.preload='none';vio.observe(v)});cleanup.push(()=>{io.disconnect();vio.disconnect()});
 const mm=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};addEventListener('mousemove',mm);
 let hs=[];const meas=()=>{hs=cols.map(c=>c.scrollHeight/2)};meas();const ro=new ResizeObserver(meas);cols.forEach(c=>ro.observe(c));cleanup.push(()=>ro.disconnect());
 const f=now=>{const t=(now-t0)/1000;cols.forEach((c,i)=>{const h=hs[i];if(!h)return;let y=(t*speeds[i])%h;if(speeds[i]>0)y-=h;c.style.transform=`translate3d(0,${y.toFixed(1)}px,0)`});
  cx+=(mx-cx)*.06;cy+=(my-cy)*.06;tilt.style.transform=`rotateX(${(14-cy*8).toFixed(2)}deg) rotateY(${(-22+cx*10).toFixed(2)}deg) rotateZ(-8deg)`;id=vis?requestAnimationFrame(f):0};
 id=requestAnimationFrame(f);cleanup.push(()=>{cancelAnimationFrame(id);removeEventListener('mousemove',mm)});
}

/* ---------- views ---------- */
const V={};
V.home=()=>{
 const feat=P.filter(p=>p.featured);
 const rot=['real estate','trading desks','construction','healthcare','concerts','AI agents'];
 return `
<section class="hero scene" data-dot="Intro">
  <div class="lw" aria-hidden="true"><div class="lw-tilt">${wallCols()}</div></div>
  <div class="lw-fade"></div>
  <div class="wrap">
    <div class="pill live rv"><i></i><span>Real work, playing live</span></div>
    <h1 class="split rv">${split('From idea to')} <em class="it">working</em> ${split('AI product.')}</h1>
    <p class="lead rv" style="--d:.5s">iLPi Labs designs, builds and hosts AI agents, CRMs, trading platforms and web portals. Everything on this wall is work we built.</p>
    <div class="cta rv" style="--d:.65s">${btn('#library','See the work')}${btn('#contact','Start a project','sec')}</div>
    <div class="trust rv" style="--d:.8s"><div><b data-count="${P.length}">0</b><span>Projects built</span></div><div><b data-count="${sectors().length}">0</b><span>Industries</span></div><div><b data-count="3" data-unit="">0</b><span>Languages per build</span></div></div>
  </div>
  <div class="cue"><i></i>Scroll</div>
</section>

<div class="ticker" aria-label="Technology we use"><div class="row">${[...T,...T].map(t=>`<span>${t}</span>`).join('')}</div></div>

<section class="scene" data-dot="Work">${contour()}<div class="wrap">
  ${head('Selected work','Products that are <em>live</em> and working.','Every card plays the real product. Hover to tilt it, click to open it full screen.')}
  <div class="grid">${feat.map(card).join('')}</div>
  <div class="cta" style="margin-top:56px;justify-content:center">${btn('#library','Open the full library')}</div>
</div></section>

<section class="stories" data-dot="Stories">${FLAG.map((f,i)=>{const p=bySlug(f.slug);return `
  <div class="story" style="z-index:${i+1}"><div class="bg" style="background-image:url(${f.bg})"></div><div class="tint"></div>
   <div class="wrap"><div>
     <div class="num"><b>0${i+1}</b>${esc(f.k)}</div>
     <h2 class="split rv">${split(f.h)}</h2>
     <ul>${f.li.map((l,j)=>`<li class="rv" style="--d:${.15+j*.1}s">${esc(l)}</li>`).join('')}</ul>
     <div class="cta rv">${btn('#p-'+p.slug,'Read the case')}${p.url?btn(p.url,'Visit live site','sec',1):''}</div>
   </div><div style="position:relative"><div class="device">${frame(p,{auto:1})}</div><div class="phone">${phoneUI(f.slug)}</div></div></div>
  </div>`}).join('')}</section>

<section class="inds" data-dot="Industries" id="ind">
  <div class="wrap">${head('Industries we build for','Nine sectors, <em>one</em> standard.','Pick a sector to see what we built there.')}</div>
  <div class="ipan">${sectors().map(([s],i)=>{const ps=P.filter(p=>p.sector===s);return `<article class="ip${i?'':' on'}" data-vid="${ps[0].vid}">
    <img class="ibg" src="${SECT[s]||'previews/realestate.jpg'}" alt="" loading="lazy">
    <button class="ihit" aria-expanded="${!i}" aria-label="${esc(s)}"><i>${String(i+1).padStart(2,'0')}</i><span>${esc(s)}</span></button>
    <div class="iin"${i?' inert':''}><div class="iclip"><div class="chrome"><i></i><i></i><i></i><b>${esc(ps[0].host)}</b></div><video muted loop playsinline preload="none" poster="previews/${ps[0].vid}.jpg"></video></div>
      <div class="itx"><h3>${esc(s)}</h3><p>${esc(SLINE[s]||ps[0].oneLine)}</p><div class="ilk">${ps.map(p=>`<a href="#p-${p.slug}">${esc(p.name)} <i>→</i></a>`).join('')}</div></div></div>
    <u class="ibar"></u></article>`}).join('')}</div>
</section>

<section class="light scene" data-dot="Services"><div class="wrap">
  ${head('What we build','Four services, <em>one</em> team.','From the first sketch to the server it runs on. Each service comes with a live project as proof.')}
  <div class="svc">${S.map((s,i)=>`<a href="#services" class="rv" style="--d:${i*.08}s"><div class="im">${scene(s.id)}</div><div class="tx"><div class="ic">${icon(s.icon)}</div><h3>${s.name}</h3><p>${s.short}</p><span class="n">Proof · ${s.proof.map(x=>bySlug(x).name).join(', ')}</span></div></a>`).join('')}</div>
</div></section>

<section class="pinstory scene" data-dot="How it works"><div class="wrap">
  ${head('How an AI system works','A message goes in. A <em>checked</em> result comes out.')}
  <div class="cols">
    <div class="steps">${[
      ['01 · Message in','Someone sends a message.','A field worker types hours in Telegram, a buyer opens a request, a sensor reports a value. Nothing new to learn.','img/beent-front.jpg',['Telegram','WhatsApp','Web form']],
      ['02 · Agents work','Agents read and draft.','Specialised agents read the connected systems through read-only doors and draft the timesheet, quote or report.','previews/jarvis.jpg',['Read-only doors','Drafts only']],
      ['03 · Code checks','Code does the numbers.','Every amount is computed from stored rates and quantities. A model never invents money.','img/bullion.jpg',['Rates × quantities','Audit trail']],
      ['04 · Human approves','A person says yes.','Anything that writes, sends or publishes waits for a human to approve it, in one tap.','img/c-office-unfinished.jpg',['One-tap approval','Roles']],
      ['05 · Result out','The result lands.','The invoice PDF goes out, the CRM updates, the warning reaches the right person.','previews/crm.jpg',['PDF sent','CRM updated']]
    ].map(([k,h,p,img,chips],i)=>`<div class="step" data-step="${i}"><div class="k">${k}</div><h3>${h}</h3><p>${p}</p><div class="mini" style="display:none">${RS[['msg','agents','calc','approve','result'][i]]()}</div></div>`).join('')}</div>
    <div><div class="stage">${['msg','agents','calc','approve','result'].map((k,i)=>`<div class="shot${i?'':' on'}" data-shot="${i}">${RS[k]()}</div>`).join('')}</div></div>
  </div>
</div></section>

<section class="scene" data-dot="Process" style="--sx:20%;--sy:30%"><div class="wrap">
  ${head('From idea to working AI product','A route you can <em>see</em>, week by week.')}
  <div class="timeline" id="tl"><svg class="path" aria-hidden="true"><line x1="2" y1="0" x2="2" y2="100%"/><line class="draw" x1="2" y1="0" x2="2" y2="100%"/></svg>
   ${[['Week 0','Brief','A call and a written brief: who it is for, what it must do and what done looks like.','brief'],
      ['Week 1–2','Prototype','Clickable screens and the data model. You see the product before a line of production code.','proto'],
      ['Week 2–8','Build','Design, code and tests in short loops, shown to you every week on a live preview.','build'],
      ['Launch','Go live','Deployed on your server, in your languages, with your team trained to run it.','live'],
      ['After','Care','Hosting, monitoring and small releases. Agents watch the system and warn before it costs money.','care']
     ].map(([k,h,p,img])=>`<div class="ms"><span class="dotm"></span><div class="txt"><div class="k">${k}</div><h3>${h}</h3><p>${p}</p></div><div class="pic">${RS[img]()}</div></div>`).join('')}
  </div>
</div></section>

<section class="numbers scene" data-dot="Numbers"><div class="bgimg">${techBg('num')}</div><div class="wrap">
  ${head('In numbers','Built, shipped, <em>running.</em>','Demo figures until launch.')}
  <div class="stats">${[[P.length,'','Projects built'],[sectors().length,'','Industries served'],[6,' wks','Typical time to first launch'],[100,'%','Code owned by the client']].map(([n,u,l],i)=>`<div class="rv" style="--d:${i*.08}s"><b class="gt" data-count="${n}" data-unit="${u}">0${u}</b><span>${l}</span></div>`).join('')}</div>
</div></section>

<section class="light scene" data-dot="Questions"><div class="wrap faqwrap">
  <div><div class="img">${RS.faq()}</div></div>
  <div>${label('Questions')}<h2 class="split rv" style="margin:18px 0 40px">${split('What buyers <em>ask</em> us.')}</h2>${FAQ.map(([q,a],i)=>`<details class="rv" style="--d:${i*.06}s"${i?'':' open'}><summary>${q}<i>+</i></summary><p>${a}</p></details>`).join('')}</div>
</div></section>

${ctaBand()}`};

V.library=()=>`
<section class="phead scene">${headArt([`${P.length} projects`,'Real work'])}<div class="wrap">
  ${label(`Library · ${P.length} projects`)}<h1 class="split rv">${split('The <em>library.</em>')}</h1>
  <p class="lead rv">Every card plays the real product. Filter by sector, tilt a card, or open it full screen with next and previous.</p>
</div></section>
<section style="padding-top:0" data-dot="Projects"><div class="wrap">
  <div class="filters" role="tablist"><button class="on" data-f="All">All<sup>${P.length}</sup></button>${sectors().map(([s,n])=>`<button data-f="${esc(s)}">${esc(s)}<sup>${n}</sup></button>`).join('')}</div>
  <div class="grid" id="lib">${P.map(card).join('')}<div class="card rv" data-sector="*"><a class="yours" href="#contact"><span class="tag" style="align-self:flex-start">Your project here</span><h3>Want a platform built around your business?</h3><p>Bespoke builds for companies that need more than a template.</p><span class="link">Start a project →</span></a></div></div>
</div></section>${ctaBand()}`;

V.project=slug=>{const p=bySlug(slug);if(!p)return V.library();const i=P.indexOf(p),prev=P[(i+P.length-1)%P.length],next=P[(i+1)%P.length];
 return `
<section class="pd-hero" data-dot="Overview"><div class="bg" style="background-image:url(${p.img})"></div><div class="wrap">
  <div>${label(`${esc(p.sector)} · ${esc(p.category)}`)}<h1 class="split rv">${split(esc(p.name))}</h1>
   <p class="lead rv">${esc(p.oneLine)}</p>
   <div class="cta rv" style="margin-top:34px">${p.url?btn(p.url,'Visit live site','pri',1):''}${btn('#library','Back to library','sec')}</div></div>
  <div class="device rv">${frame(p,{auto:1,eager:1})}</div>
</div></section>
<section style="padding-top:60px" data-dot="Case"><div class="wrap">
  <div class="pd-body">
   <div class="box rv">${label('The problem')}<h3>Why it was built</h3><p class="lead" style="font-size:17px">${esc(p.problem)}</p></div>
   <div class="box rv" style="--d:.1s">${label('What we built')}<h3>${p.built.length} parts</h3><ul>${p.built.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></div>
   <div class="box rv">${label('Results')}<h3>What changed</h3><ul>${p.results.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></div>
   <div class="box rv" style="--d:.1s">${label('Technology')}<h3>Stack</h3><div class="techs">${p.tech.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div>
  </div>
  <div class="pnav"><a href="#p-${prev.slug}"><img src="${prev.img}" alt="" loading="lazy"><b>← Previous</b><h3>${esc(prev.name)}</h3></a><a href="#p-${next.slug}"><img src="${next.img}" alt="" loading="lazy"><b>Next →</b><h3>${esc(next.name)}</h3></a></div>
</div></section>${ctaBand('Want one like <em>this?</em>')}`};

V.services=()=>`
<section class="phead scene"><div class="hart2 hsvc" aria-hidden="true"><div class="win "><div class="wbar"><i></i><i></i><i></i><b>your-platform</b></div><div class="bp">
<div class="blk nav" style="--d:0s"><s></s><s></s><s></s><u></u></div>
<div class="blk hero" style="--d:.35s"><s class="h1"></s><s class="h2"></s><u></u></div>
<div class="blk side" style="--d:.7s"><em class="bars"><i style="--h:40%"></i><i style="--h:70%"></i><i style="--h:55%"></i><i style="--h:90%"></i><i style="--h:65%"></i></em></div>
<div class="blk card" style="--d:1.05s"><s></s><s class="sh"></s></div><div class="blk card" style="--d:1.25s"><s></s><s class="sh"></s></div><div class="blk card" style="--d:1.45s"><s></s><s class="sh"></s></div>
<div class="blk chat" style="--d:1.8s"><em class="bub">Hours: 38 · Week 50</em><em class="bub me">✓ Invoice ready</em></div>
</div></div>
<span class="chip" style="--x:6%;--y:-4%;--d:.35s">Portals</span><span class="chip" style="--x:88%;--y:30%;--d:.7s">CRMs</span><span class="chip" style="--x:4%;--y:78%;--d:1.05s">AI agents</span><span class="chip" style="--x:84%;--y:86%;--d:1.8s">Chat bots</span></div><div class="wrap">${label('Services')}<h1 class="split rv">${split('What we <em>build.</em>')}</h1><p class="lead rv">Four services, one team. Each comes with a product that is already working for a client.</p></div></section>
<section style="padding-top:0"><div class="wrap">${S.map((s,i)=>{const pr=bySlug(s.proof[0]);return `<div class="srow" data-dot="${esc(s.name.split(' ')[0])}">
  <div class="si rv">${scene(s.id)}${frame(pr,{auto:1})}</div>
  <div>${label('0'+(i+1))}<h2 class="split rv">${split(s.name)}</h2><p class="lead rv">${s.short}</p><ul>${s.get.map(g=>`<li class="rv">${g}</li>`).join('')}</ul><div class="cta rv">${s.proof.map((x,j)=>j?`<a class="link" href="#p-${x}">${bySlug(x).name} →</a>`:btn('#p-'+x,'See '+bySlug(x).name)).join('')}</div></div></div>`}).join('')}</div></section>
<section class="light scene" data-dot="Process"><div class="wrap">${head('How we work','Brief, build, <em>launch.</em>')}
 <div class="vals">${[['Brief','A call and a written brief: who it is for, what it must do and what done looks like.','img/c-room-1-measure.jpg'],['Build','Design, code and tests in short loops. You see working screens every week.','img/c-room-3-board.jpg'],['Launch','Deployed on your server in your languages, with your team trained to run it.','img/c-tower-dusk.jpg']].map(([h,p,img],i)=>`<div class="v va rv" style="--d:${i*.1}s"><div class="vic">${VICON[img]||''}</div><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div>
</div></section>${ctaBand()}`;

V.about=()=>`
<section class="phead scene"><div class="hart2 habt" aria-hidden="true"><div class="win "><div class="wbar"><i></i><i></i><i></i><b>ilpi-labs · main</b></div><div class="ed"><div class="ln" style="--d:0.0s;--w:16ch"><b>1</b><code><span class="c">// how we ship</span></code></div><div class="ln" style="--d:0.9s;--w:27ch"><b>2</b><code><span class="k">const </span><span class="v">total</span> = rate * hours;</code></div><div class="ln" style="--d:1.8s;--w:40ch"><b>3</b><code><span class="k">const </span><span class="v">draft</span> = await agent.prepare(task);</code></div><div class="ln" style="--d:2.7s;--w:44ch"><b>4</b><code><span class="k">if </span>(await human.approve(draft)) send(draft);</code></div><div class="ln" style="--d:3.6s;--w:28ch"><b>5</b><code><span class="f">deploy</span>({ server: <span class="s">'yours'</span> });</code></div></div><div class="ship"><span style="--d:4.6s">build ✓</span><span style="--d:5.2s">tests ✓</span><span style="--d:5.8s">review ✓</span><span class="live" style="--d:6.4s">● live</span></div></div>
<div class="note" style="--d:6.8s"><b>Deployed</b><small>to your own server</small></div></div><div class="wrap">${label('About')}<h1 class="split rv">${split('Small team. <em>Working</em> software.')}</h1><p class="lead rv">iLPi Labs is an international AI agency. We design, build and host the systems companies run on: agents, CRMs, trading desks, web portals and chat bots.</p></div></section>
<section class="scene" data-dot="Reach"><div class="wrap about-grid">
  <div>${label('International reach')}<h2 class="split rv" style="margin:18px 0 24px">${split('Built for clients <em>across</em> borders.')}</h2><p class="lead rv">Our products serve buyers and teams in more than 40 countries, in English, Dutch, Polish and other languages on request. Drag the globe to turn it.</p></div>
  <canvas id="globe" aria-label="Globe with the countries our products serve"></canvas>
</div></section>
<section class="light scene" data-dot="Values"><div class="wrap">${head('How we work','Three rules we <em>never</em> bend.')}
 <div class="vals">${[['Code does the numbers','Every amount is computed from stored data. A model never invents money.','img/bullion.jpg'],['Humans approve','Agents draft and warn. A person approves anything that writes, sends or publishes.','img/c-office-unfinished.jpg'],['You own it','Your code, your server, your data. No lock-in.','previews/crm.jpg']].map(([h,p,img],i)=>`<div class="v va rv" style="--d:${i*.1}s"><div class="vic">${VICON[img]||''}</div><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div>
</div></section>${ctaBand()}`;

V.contact=()=>`
<section class="phead scene"><div class="hart2 hcon" aria-hidden="true"><div class="win "><div class="wbar"><i></i><i></i><i></i><b>new project</b></div><div class="chatw"><em class="bub" style="--d:.3s">We run 12 crews and bill per m².</em><em class="bub" style="--d:1.3s">Can an agent warn us when a job loses margin?</em><em class="bub dots" style="--d:2.3s"><i></i><i></i><i></i></em></div></div>
<div class="plan" style="--d:3.4s"><div class="pnh"><b>First plan</b><small>within 1 working day</small></div>
<div class="pr" style="--d:3.9s"><span>Brief</span><i style="--w:18%"></i><small>week 1</small></div>
<div class="pr" style="--d:4.3s"><span>Build</span><i style="--w:66%"></i><small>weeks 2 to 5</small></div>
<div class="pr" style="--d:4.7s"><span>Launch</span><i style="--w:16%"></i><small>week 6</small></div></div></div><div class="wrap">${label('Contact')}<h1 class="split rv">${split('Start a <em>project.</em>')}</h1><p class="lead rv">Tell us what your business runs on. We reply within one working day with a first plan.</p></div></section>
<section style="padding-top:0" data-dot="Form"><div class="wrap contact-grid">
  <form class="box rv" id="cform" novalidate>
   <label>Name<input required name="name" autocomplete="name"></label><label>Company<input name="company" autocomplete="organization"></label>
   <label>Email<input required type="email" name="email" autocomplete="email"></label>
   <label>Project type<select name="type"><option>AI agents</option><option>CRM or business platform</option><option>Web portal</option><option>Automation bot</option><option>Not sure yet</option></select></label>
   <label class="full">Message<textarea name="msg" required></textarea></label>
   <div class="full" style="grid-column:1/-1"><button class="btn pri mag" type="submit"><span>Send message</span>${arrow}</button></div>
   <div class="ok" role="status">Thanks. Your email app opened with the message ready: press send there, or write to hello@ilpilabs.nl.</div>
  </form>
  <div class="cinfo rv" style="--d:.1s">
   <a class="row" href="mailto:hello@ilpilabs.nl"><i>@</i><span><small>Email</small>hello@ilpilabs.nl</span></a>
   <a class="row" href="tel:+31626602131"><i>☏</i><span><small>Phone</small>+31 6 2660 2131</span></a>
   <a class="row" href="https://wa.me/31626602131" target="_blank" rel="noopener"><i>✆</i><span><small>WhatsApp</small>Chat with us</span></a>
   ${scene('phone')}
  </div>
</div></section>`;

/* ---------- router ---------- */
const app=$('#app');let cleanup=[];
function route(){
 cleanup.forEach(f=>f());cleanup=[];closeViewer(true);
 const h=location.hash.slice(1);
 let html,view='home';
 if(h.startsWith('p-')){html=V.project(h.slice(2));view='project'}
 else if(V[h]&&h!=='project'){html=V[h]();view=h}
 else html=V.home();
 app.innerHTML=html;document.body.dataset.view=view;
 $$('#menu a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+h));
 $('#menu').classList.remove('open');$('#burger').setAttribute('aria-expanded','false');
 scrollTo(0,0);smooth.reset();
 wire();
 document.title=(view==='home'?'iLPi Labs · From idea to working AI product':view==='project'?`${bySlug(h.slice(2))?.name||'Project'} · iLPi Labs`:`${h[0].toUpperCase()+h.slice(1)} · iLPi Labs`);
 window.dispatchEvent(new CustomEvent('ilpi:view',{detail:view}));
}
addEventListener('hashchange',route);

/* ---------- observers ---------- */
const playObs=new IntersectionObserver(es=>{for(const e of es){const v=e.target;if(e.isIntersecting&&!reduce){v.preload='auto';v.play().catch(()=>{})}else v.pause()}},{threshold:.25});
const revObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');revObs.unobserve(e.target)}},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
const cntObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){cntObs.unobserve(e.target);const el=e.target,n=+el.dataset.count,u=el.dataset.unit||'',t0=performance.now();if(reduce){el.textContent=n+u;continue}const f=t=>{const k=Math.min(1,(t-t0)/1600),v=Math.round(n*(1-(1-k)**4));el.textContent=v+u;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}},{threshold:.5});
const stepObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const i=e.target.dataset.step;$$('.pinstory .step').forEach(s=>s.classList.toggle('on',s===e.target));$$('.pinstory .shot').forEach(s=>s.classList.toggle('on',s.dataset.shot===i))}},{rootMargin:'-45% 0px -45% 0px'});
const msObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)e.target.classList.add('in')},{rootMargin:'0px 0px -35% 0px'});

function wire(){
 const offObs=new IntersectionObserver(es=>{for(const e of es)e.target.classList.toggle('off',!e.isIntersecting)},{rootMargin:'100px'});$$('.sc,.tbg,.hart,.hart2,.pui,.ticker').forEach(el=>offObs.observe(el));cleanup.push(()=>offObs.disconnect());
 $$('.sc[data-loop]').forEach(sc=>{const n=+sc.dataset.loop,ks=$$('[data-k]',sc);let s=0;const set=()=>{sc.dataset.step=s;ks.forEach(e=>e.classList.toggle('on',+e.dataset.k<=s))};if(reduce){s=n;set();return}set();const id=setInterval(()=>{s=(s+1)%(n+1);set()},1500);cleanup.push(()=>clearInterval(id))});
 $$('.rv,.split').forEach(el=>revObs.observe(el));
 $$('[data-count]').forEach(el=>cntObs.observe(el));
 $$('video[data-auto]').forEach(v=>playObs.observe(v));
 $$('.pinstory .step').forEach(s=>stepObs.observe(s));
 $$('.ms').forEach(s=>msObs.observe(s));
 startWall();
 sectorPanels();
 // hero rotating phrase
 const rot=$$('.hero .rot>span');if(rot.length&&!reduce){let i=0;const id=setInterval(()=>{const a=rot[i];a.classList.remove('on');a.classList.add('out');setTimeout(()=>a.classList.remove('out'),900);i=(i+1)%rot.length;rot[i].classList.add('on')},2600);cleanup.push(()=>clearInterval(id))}
 // filters (library + industry tiles)
 const lib=$('#lib');
 if(lib){const want=sessionStorage.getItem('ilpi-filter');sessionStorage.removeItem('ilpi-filter');
  const apply=f=>{const first=new Map($$('#lib .card').map(c=>[c,c.getBoundingClientRect()]));
   $$('.filters button').forEach(b=>b.classList.toggle('on',b.dataset.f===f));
   $$('#lib .card').forEach(c=>c.classList.toggle('hide',!(f==='All'||c.dataset.sector===f||c.dataset.sector==='*')));
   if(reduce)return;$$('#lib .card:not(.hide)').forEach(c=>{const a=first.get(c),b=c.getBoundingClientRect();c.classList.add('in');if(a&&a.width){c.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px)`},{transform:'none'}],{duration:650,easing:'cubic-bezier(.2,.7,.1,1)'})}else c.animate([{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'})})};
  $$('.filters button').forEach(b=>b.onclick=()=>apply(b.dataset.f));if(want)apply(want)}
 $$('[data-filter]').forEach(a=>a.addEventListener('click',()=>sessionStorage.setItem('ilpi-filter',a.dataset.filter)));
 // cards: tilt, glare, viewer
 $$('.card .tilt').forEach(t=>{
  const v=t.querySelector('video');
  t.addEventListener('pointermove',e=>{if(!fine||reduce)return;const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;t.style.setProperty('--ry',`${(x-.5)*14}deg`);t.style.setProperty('--rx',`${(.5-y)*12}deg`);t.style.setProperty('--gx',x*100+'%');t.style.setProperty('--gy',y*100+'%')});
  t.addEventListener('pointerleave',()=>{t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')});
  t.addEventListener('pointerenter',()=>{if(v&&!reduce){v.preload='auto';v.play().catch(()=>{})}});
  const open=()=>openViewer(t.dataset.view);t.addEventListener('click',open);t.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
 });
 // contact form
 const f=$('#cform');if(f)f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;const d=new FormData(f);const body=`Name: ${d.get('name')}\nCompany: ${d.get('company')||'-'}\nEmail: ${d.get('email')}\nProject type: ${d.get('type')}\n\n${d.get('msg')}`;location.href=`mailto:hello@ilpilabs.nl?subject=${encodeURIComponent('Project enquiry: '+d.get('type'))}&body=${encodeURIComponent(body)}`;f.classList.add('sent')});
 // globe
 if($('#globe'))cleanup.push(globe($('#globe')));
 // section dots
 const dots=$('#dots');dots.innerHTML='';const secs=$$('[data-dot]');
 secs.forEach((s,i)=>{const a=document.createElement('a');a.href='#';a.setAttribute('aria-label',s.dataset.dot);a.innerHTML=`<span>${s.dataset.dot}</span>`;a.onclick=e=>{e.preventDefault();smooth.to(s.getBoundingClientRect().top+scrollY)};dots.appendChild(a)});
 const dObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const i=secs.indexOf(e.target);[...dots.children].forEach((d,j)=>d.classList.toggle('on',i===j))}},{rootMargin:'-50% 0px -50% 0px'});
 secs.forEach(s=>dObs.observe(s));cleanup.push(()=>dObs.disconnect());
 magnets();
}

/* ---------- sectors: one open panel, the rest folded ---------- */
function sectorPanels(){
 const box=$('.ipan');if(!box)return;const ps=$$('.ip',box),wide=matchMedia('(min-width:981px)');let cur=0,seen=false,over=false,foc=false,id=0,hv=0;
 const clip=()=>ps.forEach((p,i)=>{const v=$$('video',p)[0];if(i===cur&&seen&&!reduce){if(!v.src)v.src=`previews/${p.dataset.vid}.mp4`;v.play().catch(()=>{})}else v.pause()});
 const next=()=>{clearTimeout(id);const run=wide.matches&&seen&&!over&&!foc&&!reduce;box.classList.toggle('run',run);if(run)id=setTimeout(()=>open((cur+1)%ps.length),6000)};
 const open=i=>{if(i!==cur){cur=i;ps.forEach((p,k)=>{const on=k===i;p.classList.toggle('on',on);$$('.ihit',p)[0].setAttribute('aria-expanded',on);$$('.iin',p)[0].inert=!on})}clip();next()};
 ps.forEach((p,i)=>{$$('.ihit',p)[0].addEventListener('click',()=>{const key=document.activeElement===$$('.ihit',p)[0];open(i);if(key)$$('.ilk a',p)[0].focus({preventScroll:true});if(!wide.matches)setTimeout(()=>{const r=p.getBoundingClientRect();if(r.top<110||r.bottom>innerHeight)smooth.to(scrollY+r.top-125)},600)});
  p.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&wide.matches){clearTimeout(hv);hv=setTimeout(()=>open(i),110)}});p.addEventListener('pointerleave',()=>clearTimeout(hv))});
 box.addEventListener('pointerenter',()=>{over=true;next()});box.addEventListener('pointerleave',()=>{over=false;next()});
 box.addEventListener('focusin',()=>{foc=true;next()});box.addEventListener('focusout',()=>{foc=false;next()});
 const ob=new IntersectionObserver(es=>{seen=es.at(-1).isIntersecting;clip();next()},{threshold:.15});ob.observe(box);
 cleanup.push(()=>{ob.disconnect();clearTimeout(id);clearTimeout(hv)});
}

/* ---------- viewer ---------- */
const viewer=$('#viewer');let vIdx=-1,lastFocus=null;
function openViewer(slug){
 vIdx=P.findIndex(p=>p.slug===slug);if(vIdx<0)return;lastFocus=document.activeElement;renderViewer();viewer.hidden=false;requestAnimationFrame(()=>viewer.classList.add('open'));document.documentElement.style.overflow='hidden';smooth.pause=true;viewer.querySelector('.x').focus()}
function renderViewer(){const p=P[vIdx];viewer.innerHTML=`<button class="x" aria-label="Close viewer">✕</button>
 <div class="vm">${frame(p,{eager:1})}</div>
 <div class="vi"><span class="count">${String(vIdx+1).padStart(2,'0')} / ${String(P.length).padStart(2,'0')}</span>${label(`${esc(p.sector)} · ${esc(p.category)}`)}<h2>${esc(p.name)}</h2><p class="lead">${esc(p.oneLine)}</p>
 <ul style="padding-left:18px;color:var(--mut);margin:6px 0 0">${p.built.slice(0,3).map(b=>`<li>${esc(b)}</li>`).join('')}</ul>
 <div class="cta" style="margin-top:14px">${p.url?btn(p.url,'Visit live site','pri',1):''}${btn('#p-'+p.slug,'Read the case','sec')}</div>
 <div class="vnav"><button data-d="-1">← Previous</button><button data-d="1">Next →</button></div></div>`;
 const v=viewer.querySelector('video');v.play().catch(()=>{});
 viewer.querySelector('.x').onclick=()=>closeViewer();
 viewer.querySelectorAll('.vnav button').forEach(b=>b.onclick=()=>{vIdx=(vIdx+(+b.dataset.d)+P.length)%P.length;renderViewer()});
 viewer.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>closeViewer(true)));
 magnets(viewer);
}
function closeViewer(silent){if(viewer.hidden)return;viewer.classList.remove('open');document.documentElement.style.overflow='';smooth.pause=false;const done=()=>{viewer.hidden=true;viewer.innerHTML=''};silent?done():setTimeout(done,350);if(!silent&&lastFocus)lastFocus.focus()}
addEventListener('keydown',e=>{if(viewer.hidden)return;if(e.key==='Escape')closeViewer();if(e.key==='ArrowRight'||e.key==='ArrowLeft'){vIdx=(vIdx+(e.key==='ArrowRight'?1:-1)+P.length)%P.length;renderViewer()}});
viewer.addEventListener('click',e=>{if(e.target===viewer)closeViewer()});

/* ---------- smooth inertial scroll (wheel only; touch and keys stay native) ---------- */
const smooth={y:scrollY,t:scrollY,on:fine&&!reduce,pause:false,reset(){this.y=this.t=scrollY},to(y){if(!this.on){scrollTo({top:y,behavior:reduce?'auto':'smooth'});return}this.t=Math.max(0,Math.min(y,document.documentElement.scrollHeight-innerHeight))}};
if(smooth.on){
 addEventListener('wheel',e=>{if(smooth.pause||e.ctrlKey||e.defaultPrevented)return;let n=e.target;while(n&&n!==document.body){if(n.scrollHeight>n.clientHeight+2&&/(auto|scroll)/.test(getComputedStyle(n).overflowY))return;n=n.parentElement}
  e.preventDefault();smooth.t=Math.max(0,Math.min(smooth.t+e.deltaY*(e.deltaMode===1?40:1),document.documentElement.scrollHeight-innerHeight))},{passive:false});
 addEventListener('scroll',()=>{if(Math.abs(scrollY-smooth.y)>2){smooth.y=smooth.t=scrollY}},{passive:true});
}

/* ---------- cursor + magnetic buttons ---------- */
const cur=$('#cursor'),cdot=cur.querySelector('.dot'),cring=cur.querySelector('.ring');let mx=-100,my=-100,rx=-100,ry=-100;
if(fine&&!reduce){document.documentElement.classList.add('cur');
 addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;const t=e.target.closest?.('a,button,summary,[role=button],input,select,textarea');cur.classList.toggle('link',!!t)},{passive:true});
}else cur.style.display='none';
function magnets(root=document){if(!fine||reduce)return;root.querySelectorAll('.mag').forEach(b=>{if(b._m)return;b._m=1;b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--bx',(e.clientX-r.left-r.width/2)*.28+'px');b.style.setProperty('--by',(e.clientY-r.top-r.height/2)*.38+'px')});b.addEventListener('pointerleave',()=>{b.style.setProperty('--bx','0px');b.style.setProperty('--by','0px')})})}

/* ---------- background light field ---------- */
const fx=$('#fx'),g=fx.getContext('2d');let fw,fh;const blobs=[{c:'255,90,31',x:.15,y:.85,r:.55,s:.00011},{c:'255,46,147',x:.55,y:.45,r:.45,s:.00015},{c:'124,92,255',x:.85,y:.12,r:.6,s:.00009},{c:'90,60,220',x:.3,y:.2,r:.35,s:.00013}];
function fxSize(){fw=fx.width=Math.round(innerWidth/6);fh=fx.height=Math.round(innerHeight/6)}fxSize();addEventListener('resize',fxSize);
let pmx=.5,pmy=.5;
function drawFx(t){g.clearRect(0,0,fw,fh);pmx+=(mx/innerWidth-pmx)*.03;pmy+=(my/innerHeight-pmy)*.03;const sh=scrollY/innerHeight;
 blobs.forEach((b,i)=>{const x=(b.x+Math.sin(t*b.s+i)*.12+(isFinite(pmx)?(pmx-.5)*.08*(i%2?1:-1):0))*fw,y=(b.y+Math.cos(t*b.s*1.3+i*2)*.1+Math.sin(sh*.6+i)*.08)*fh,r=b.r*Math.max(fw,fh);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${b.c},${i===3?.35:.55})`);gr.addColorStop(1,`rgba(${b.c},0)`);g.fillStyle=gr;g.fillRect(0,0,fw,fh)});
 // cursor spotlight
 if(fine){const x=mx/6,y=my/6,gr=g.createRadialGradient(x,y,0,x,y,fw*.18);gr.addColorStop(0,'rgba(255,170,220,.35)');gr.addColorStop(1,'rgba(255,170,220,0)');g.fillStyle=gr;g.fillRect(0,0,fw,fh)}}

/* ---------- one frame loop for all scroll scenes ---------- */
const top=$('.top'),prog=$('#progress');let lastY=0;
// write a style value only when it changed; ease by elapsed time so it feels the same at any frame rate
const setV=(el,k,v)=>{const c=el._v||(el._v={});if(c[k]!==v){c[k]=v;el.style.setProperty(k,v)}};
let lastT=0,lastFx=0;
function frameLoop(t){
 const dt=Math.min(100,t-lastT||16);lastT=t;const ease=ms=>1-Math.exp(-dt/ms);
 if(smooth.on&&!smooth.pause){const d=smooth.t-smooth.y;if(Math.abs(d)>.4){smooth.y+=d*ease(90);scrollTo(0,smooth.y)}}
 const y=scrollY,vh=innerHeight,H=document.documentElement.scrollHeight-vh;
 setV(prog,'--p',H>0?(y/H).toFixed(4):'0');
 top.classList.toggle('solid',y>40);top.classList.toggle('hide',y>200&&y>lastY);lastY=y;
 if(fine||!reduce){const k=ease(45);rx+=(mx-rx)*k;ry+=(my-ry)*k;cdot.style.transform=`translate(${mx}px,${my}px)`;cring.style.transform=`translate(${rx}px,${ry}px)`}
 if(!reduce&&t-lastFx>32){lastFx=t;drawFx(t)}
 // hero: wall assembles as the 3D prisms break apart
 const hero=$('.hero');if(hero){const p=Math.min(1,Math.max(0,y/(vh*.8)));setV(hero,'--hp',p.toFixed(3));}
 // stacking stories
 $$('.story').forEach(s=>{const r=s.getBoundingClientRect();setV(s,'--sp',Math.min(1,Math.max(0,1-r.top/vh)).toFixed(3))});
 // timeline draw
 const tl=$('#tl');if(tl){const r=tl.getBoundingClientRect();const p=Math.min(1,Math.max(0,(vh*.6-r.top)/r.height));setV(tl,'--tp',p.toFixed(3));setV(tl,'--len',r.height+'px')}
 // parallax backgrounds
 $$('.numbers,.pd-hero,.phead').forEach(s=>{const r=s.getBoundingClientRect();if(r.bottom>-200&&r.top<vh+200)setV(s,'--py',(r.top*-.15).toFixed(1))});
 // CTA expand
 $$('[data-expand]').forEach(b=>{const r=b.getBoundingClientRect();setV(b,'--ep',Math.min(1,Math.max(0,(vh-r.top)/(vh*.85))).toFixed(3))});
 // footer wordmark gradient
 const wm=$('.word');if(wm)setV(wm,'--sh',H>0?(y/H).toFixed(3):'0');
 requestAnimationFrame(frameLoop);
}
requestAnimationFrame(frameLoop);

/* ---------- globe (2D canvas, orthographic) ---------- */
function globe(cv){
 const ctx=cv.getContext('2d'),DPR=Math.min(2,devicePixelRatio||1);let S,rot=.6,tilt=.35,vel=.0025,drag=null,raf;
 const size=()=>{S=cv.clientWidth;cv.width=cv.height=S*DPR;ctx.setTransform(DPR,0,0,DPR,0,0)};size();addEventListener('resize',size);
 // rough land mask from a few continents (lat,lon,radius in degrees)
 const land=[[50,10,22],[45,-100,30],[60,-100,22],[-15,-60,22],[5,20,28],[-25,25,15],[35,100,35],[60,90,25],[-25,135,15],[22,78,12],[64,-40,10],[15,45,10],[40,-5,8]];
 const pts=[];for(let la=-80;la<=80;la+=4)for(let lo=-180;lo<180;lo+=4/Math.cos(la*Math.PI/180)){const isL=land.some(([a,b,r])=>{const d=Math.hypot(la-a,((lo-b+540)%360-180)*Math.cos(la*Math.PI/180));return d<r});if(isL)pts.push([la*Math.PI/180,lo*Math.PI/180])}
 const cities=[['Amsterdam',52.4,4.9],['Warsaw',52.2,21],['London',51.5,-.1],['Madrid',40.4,-3.7],['Dubai',25.2,55.3],['New York',40.7,-74],['Monaco',43.7,7.4],['Singapore',1.3,103.8],['Lisbon',38.7,-9.1],['Athens',37.9,23.7]].map(([n,a,b])=>[n,a*Math.PI/180,b*Math.PI/180]);
 const proj=(la,lo)=>{const x=Math.cos(la)*Math.sin(lo+rot),y=Math.sin(la),z=Math.cos(la)*Math.cos(lo+rot);const y2=y*Math.cos(tilt)-z*Math.sin(tilt),z2=y*Math.sin(tilt)+z*Math.cos(tilt);return [x,-y2,z2]};
 cv.addEventListener('pointerdown',e=>{drag=[e.clientX,rot];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(drag){rot=drag[1]+(e.clientX-drag[0])*.008}});cv.addEventListener('pointerup',()=>drag=null);
 const draw=()=>{const R=S*.42,c=S/2;ctx.clearRect(0,0,S,S);
  const halo=ctx.createRadialGradient(c,c,R*.7,c,c,R*1.25);halo.addColorStop(0,'rgba(255,46,147,.25)');halo.addColorStop(1,'rgba(124,92,255,0)');ctx.fillStyle=halo;ctx.fillRect(0,0,S,S);
  const sp=ctx.createRadialGradient(c-R*.3,c-R*.3,R*.1,c,c,R);sp.addColorStop(0,'rgba(60,30,110,.95)');sp.addColorStop(1,'rgba(14,8,30,.95)');ctx.fillStyle=sp;ctx.beginPath();ctx.arc(c,c,R,0,7);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.18)';ctx.stroke();
  for(const [la,lo] of pts){const [x,y,z]=proj(la,lo);if(z<0)continue;const k=.4+z*.6;ctx.fillStyle=`rgba(${Math.round(255-130*(x+1)/2)},${Math.round(90-40*z)},${Math.round(31+224*(x+1)/2)},${k})`;ctx.fillRect(c+x*R-1,c+y*R-1,2.2,2.2)}
  const vis=[];for(const [n,la,lo] of cities){const [x,y,z]=proj(la,lo);if(z>0)vis.push([n,c+x*R,c+y*R,z])}
  ctx.strokeStyle='rgba(255,200,230,.5)';ctx.lineWidth=1.2;const home=vis.find(v=>v[0]==='Amsterdam');if(home)for(const v of vis){if(v===home)continue;ctx.beginPath();ctx.moveTo(home[1],home[2]);const mx2=(home[1]+v[1])/2,my2=(home[2]+v[2])/2-R*.25;ctx.quadraticCurveTo(mx2,my2,v[1],v[2]);ctx.stroke()}
  for(const [n,x,y,z] of vis){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,3.2,0,7);ctx.fill();ctx.strokeStyle='rgba(255,46,147,.8)';ctx.beginPath();ctx.arc(x,y,6+Math.sin(performance.now()/300+x)*2,0,7);ctx.stroke();if(z>.5){ctx.fillStyle='rgba(255,255,255,.85)';ctx.font='500 11px "JetBrains Mono",monospace';ctx.fillText(n.toUpperCase(),x+9,y-7)}}
  if(!drag&&!reduce)rot+=vel;raf=requestAnimationFrame(draw)};draw();
 return ()=>{cancelAnimationFrame(raf);removeEventListener('resize',size)};
}

/* ---------- misc ---------- */
$('#burger').onclick=()=>{const o=$('#menu').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
window.ILPI={P};
route();
})();
