// Page templates and content. Edit text here; run `node build.mjs` to regenerate.
const IMG={"about-candid":[1400,1400],"headshot":[1200,1200],"bot-presenting":[1600,941],"ks-sign":[1200,1200],"ks-post":[1000,1517],"first-website":[1600,757],"mt-beach":[1496,997],"mt-poster":[1200,1194],"mt-urc":[1200,1327],"k911-team":[1344,1008],"k911-corndog":[1200,1491],"k911-stall":[1600,1200],"bot-team":[1600,1047],"bot-lab-group":[1600,1200],"bot-dailystar":[1200,1251],"bot-award":[1600,1080],"bot-class":[1179,643],"opsfly-site":[1600,751],"logo-911":[600,600],"logo-keep-smiling":[800,800],"logo-algosoft":[800,800],"logo-atension":[600,600],"logo-bot":[900,586],"logo-entire":[871,286],"logo-foodius":[800,828],"logo-ftf":[800,800],"logo-mongol-tori":[719,719],"logo-opsfly":[728,379],"hero":[478,622],"fd-1":[640,960],"fd-2":[640,960],"fd-3":[640,960],"logo-cardvault":[800,800],"hero-photo":[1672,941],"hero-photo-m":[1122,1402]};
const im=(n,alt,cls='',eager)=>`<img src="/assets/img/${n}.webp" width="${IMG[n][0]}" height="${IMG[n][1]}" alt="${alt}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async" class="${cls}">`;
const LOGO={entire:['logo-entire','#111','Entire',1],bot:['logo-bot','#111','BOT Engineers',1],opsfly:['logo-opsfly','#111','OpsFly',1],foodius:['logo-foodius','#b4141c','Foodius'],atension:['logo-atension','#5868fe','ATENSION'],ftf:['logo-ftf','#000','Freedom to Fail'],mt:['logo-mongol-tori','#fff','BRACU Mongol-Tori'],k911:['logo-911','#c5012a','911 Kitchen'],ks:['logo-keep-smiling','#ffdd17','Keep Smiling'],algosoft:['logo-algosoft','#b31313','ALGOSoft'],cardvault:['logo-cardvault','#000','Cardvault']};
const mark=k=>{if(k==='KB')return `<span class="mk" style="background:#111;color:#fff">কি</span>`;const l=LOGO[k];return `<span class="mk${l[3]?' wide':''}" style="background:${l[1]}">${im(l[0],l[2]+' logo')}</span>`};
const ltile=(k,cap,cls='')=>{const l=LOGO[k];return `<figure class="shot"><div class="ltile ${l[3]?'':'full'} ${cls}" style="background:${l[1]}">${im(l[0],l[2]+' logo')}</div>${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`};
const shot=(n,cap,cls='')=>`<figure class="shot ${cls}">${im(n,cap||'')}${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`;
const pic=p=>p[0].startsWith('L:')?ltile(p[0].slice(2),p[1],p[2]||''):shot(p[0],p[1],p[2]||'');
const EMAIL='md.ali.razin@gmail.com';
const LINKEDIN='https://bd.linkedin.com/in/md-ali-razin-90540a291';
const I={
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>',
 right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 left:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
 copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
 li:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
 cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
 sys:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>'
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tbc=()=>'';
const go=`<span class="go">${I.arrow}</span>`;
const ext=(url,txt)=>`<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;

/* ---------- CONTENT (mirrors future CMS schemas) ---------- */
const PILL=[['journey','Journey'],['ventures','Ventures'],['blogs','Blogs'],['media','Media & features']];
const NAV=[['journey','Journey'],['ventures','Ventures'],['blogs','Blogs'],['media','Media'],['about','About']];

const chapters=[
{n:'01',id:'keep-smiling',year:'2019',title:'Keep Smiling',kicker:'My first business, at 17',
 quote:'You don’t need to know everything before starting.',
 body:[`In 2019 I was 17, living in a small town in Bihar, India, when I started a clothing brand called Keep Smiling. The idea behind the name was simple: clothing should be something that makes people smile.`,
 `I had almost no formal marketing knowledge. What I had was a Facebook page and the willingness to learn by doing, posting, watching what people responded to, and trying again. Over roughly four months the page grew to around 3,000 followers, almost all of it organic.`,
 `I tried paid advertising once: an ad worth about ৳600. It brought in no orders, so I stopped advertising and went back to what was working.`,
 `In those four months the business brought in around ৳1.5 lakh in reported revenue. It was my first real, hands-on entrepreneurial experiment.`],
 figs:[['≈৳1.5L','Revenue in ~4 months'],['≈3,000','Facebook followers, mostly organic'],['৳600 → 0','One paid ad, no orders']],
 lesson:'Starting teaches you things that theory cannot.',
 photos:[['L:ks','Keep Smiling, “A reason to smile”','big'],['ks-post','A post from its Facebook page','sq contain'],['ks-sign','Me with Keep Smiling','sq']],tags:['Clothing','Social media','First venture']},
{n:'02',id:'university',year:'2022–2023',title:'Code, classrooms and curiosity',kicker:'Software engineering, university and teaching',
 quote:'I wanted to become a frontend engineer.',
 body:[`After my first business, I went into undergraduate computer science. At the time I wanted to become a frontend engineer, so I learned web development and spent my time exploring how technology gets built.`,
 `Alongside my studies, I gave private tuition to Class 9 students. I enjoyed teaching things I had learned.`,
 `I had performed strongly in SSC and HSC, and this period gave me a technical foundation that still shapes how I think about products, systems and operations.`],
 figs:[],lesson:'A technical foundation became a way of thinking in systems.',
 photos:[['first-website','Early code and a first website build','free']],tags:['Computer science','Frontend','Teaching']},
{n:'03',id:'mongol-tori',year:'Dec 2024',title:'Making robotics visible',kicker:'BRACU Mongol-Tori',
 quote:'How I helped make robotics mainstream.',
 body:[`In December 2024 I joined BRACU Mongol-Tori, BRAC University’s robotics team, as a Junior in Marketing. By my recollection the team had about seven members at the time.`,
 `The team’s work was technically impressive but niche. My goal was to make it visible to mainstream audiences: accessible robotics content, social media storytelling, entertaining educational videos, and podcast formats that unpacked difficult engineering topics.`,
 `After about six months I became Head of Marketing and Management, and my work extended into engagement and supporting sponsorship and partnership development.`,
 `I did this alongside teammates including Ruposh Khan, Namira Ameen and Atoshe. The team built relationships with organisations including Meghna Group of Industries and Turkish Airlines, among others. Those were team partnerships; I was one part of that effort.`],
 figs:[['≈3M','Views over ~6 months'],['3–4K','New followers'],['~7','Members when I joined']],
 lesson:'Technical excellence deserves communication. Great work does not automatically become visible.',
 photos:[['mt-beach','The Mongol-Tori team with the rover','wide'],['mt-poster','Head of Marketing and Management, BRACU Mongol-Tori','sq'],['mt-urc','URC 2025, the team placed 8th in the world','sq']],tags:['Robotics','Content','Partnerships'],ext:[['https://youtu.be/0VvvkAXRY1o','Watch a Mongol-Tori video'],['https://www.bracu-mongoltori.com/','bracu-mongoltori.com']]},
{n:'04',id:'911-kitchen',year:'2023 – Jul 2024',title:'911 Kitchen',kicker:'Sales are not a business',
 quote:'We were making sales. But we didn’t know how to run a business.',
 body:[`During a residential experience at TARC, I started talking with a roommate about a small business that could cover our monthly expenses.`,
 `When our university moved to its new campus, we turned that conversation into 911 Kitchen, a food cart and food-court business near the university, which I ran with Tariful Islam Talha, Khan Ahnaf and Sowat Al Hadi. The name came from our room number: 911. I introduced an affordable corndog at about ৳100, inspired by the growing popularity of Korean food and dramas.`,
 `The early numbers looked great. In our first month, March 2024, we made roughly ৳130,000 in gross sales. The second month brought about ৳100,000. By the third, sales were falling.`,
 `That was when the gap became obvious. Revenue was not profit. Sourcing was expensive, inventory was hard to control, and we had no standard operating procedures. We depended on one experienced chef, none of us had run a restaurant before, and no one was stepping back to oversee the business strategically.`,
 `We closed in July 2024, during the unrest.`],
 figs:[['≈৳1.3L','Gross sales, month one (Mar 2024)'],['≈৳1.0L','Gross sales, month two'],['↓','Month three, sales declined']],
 issues:['Inventory management','Expensive sourcing','Weak operational systems','No SOPs','Dependence on one chef','Little strategic oversight'],
 lesson:'Revenue does not equal profit. A popular product is only the beginning.',
 photos:[['k911-stall','The 911 Kitchen stall near campus','wide'],['k911-corndog','The ৳100 corndog','sq'],['L:k911','“Eat food under 100tk”','sq'],['k911-team','The 911 Kitchen team','wide']],tags:['Food','Operations','Lessons from failure']},
{n:'05',id:'foodius',year:'Jan 2025',title:'Foodius',kicker:'A food lover’s experiment',
 quote:'I didn’t want to become a food influencer. I just wanted to share good food.',
 body:[`I’m a foodie. I love discovering affordable food, hidden gems, and places that deserve more attention than they get.`,
 `In January 2025 I started Foodius as a hobby project to document good food in Dhaka, especially street food and affordable local spots. No luxury positioning, no unnecessary paid promotions. Just good food worth discovering.`,
 `I built the social presence on my own, using what I knew about content and marketing. In four to five months it reached about 16,000 followers and roughly 15–20 million views across platforms.`,
 `Over about four years of food content and social media work, I also took on a handful of paid collaborations with four or five restaurants, including Tea Baker and Beef Club Restaurant, creating content that helped them reach more customers.`],
 figs:[['≈16K','Followers in 4–5 months'],['15–20M','Views across platforms'],['4–5','Restaurant collaborations']],
 lesson:'Attention can be built without a large ad budget, if the content is genuinely useful.',
 photos:[['fd-1','Evening snacks in Gulshan for ৳25, 1.9M views','story'],['fd-2','A tea stall made for hangouts and adda','story'],['fd-3','Best Bangla hotel in Uttara, at Beef Club','story']],tags:['Food','Content','Community'],link:['foodius','Foodius project'],ext:[['https://www.facebook.com/share/1A186rhQpf/','Foodius on Facebook']]},
{n:'06',id:'freelance',year:'Mid 2025',title:'Marketing global technology products',kicker:'Freelance marketing',
 quote:'From local content to international software.',
 body:[`Around mid-2025, my work began to move beyond local social media. I took on freelance marketing for international technology products.`,
 `For ALGOSoft, a UK-based software company, I worked on marketing campaign execution and supported product-related marketing activities. For Cardvault, a US-based digital contact card app, I worked on marketing and launch-related activities. There were other, smaller projects along the way.`,
 `Marketing software meant understanding users, planning campaigns around a product, and helping it reach the right audience.`],
 figs:[],lesson:'Every product launch is a lesson in understanding users.',
 photos:[['L:algosoft','ALGOSoft, a UK-based software company','sq'],['L:cardvault','Cardvault, a US-based digital contact card app','sq']],pl:'pair',tags:['Freelance','SaaS marketing','International']},
{n:'07',id:'bot-engineers',year:'2025',title:'BOT Engineers',kicker:'Co-founding a robotics venture',
 quote:'Making hands-on robotics accessible in Bangladesh.',
 body:[`In 2025 I co-founded BOT Engineers with Sanzim Rahman Khan, while still studying CSE at BRAC University.`,
 `Bangladesh has growing interest in robotics, but practical access, components, tools, mentors and a place to build, is limited. BOT Engineers grew into three units: BOT Academy for hands-on robotics education, BOT Café as a maker space with components, workstations and 3D printing, and BOT Solutions for robotics, IoT and custom engineering.`,
 `My focus was introducing and developing BOT Academy and expanding its institutional reach. Today it is doing very well.`,
 `The company has been featured in The Daily Star twice, in a profile of student entrepreneurs, and in a feature on how BOT Engineers is building the infrastructure Bangladeshi robotics needs.`],
 figs:[['2025','Co-founded with Sanzim Rahman Khan'],['3','Units: Academy, Café, Solutions'],['2','Daily Star features']],
 lesson:'When people get the tools to build, they build.',
 nonote:1,photos:[['bot-team','The BOT Engineers team','wide'],['bot-class','A BOT Engineers robotics session','sq'],['bot-presenting','Presenting at a BOT Engineers event','sq'],['bot-award','Celebrating with the team','sq'],['bot-dailystar','Featured in The Daily Star, July 2026','sq contain'],['bot-lab-group','The community in the lab','wide span']],
 tags:['Robotics','Education','Co-founder'],link:['bot-engineers','BOT Engineers case study'],ext:[['https://www.botengineersbd.com/','botengineersbd.com']]},
{n:'08',id:'now',year:'July 2026 – today',title:'Building Entire',kicker:'Entire and what’s next',
 quote:'Now my main focus is Entire.',
 body:[`Today my main focus is Entire, where I am Co-Founder and Chief Operating Officer. It is where my interests in marketing, management, operations, optimisation and AI come together.`,
 `I’m the manager of the managers: every client has a dedicated manager, and I run the company’s operations, fully remote, on systems we built ourselves.`,
 `Next is Ki Business Korbo, launching soon. Alongside it, ATENSION, Foodius and Freedom to Fail reflect the ideas and causes I want to pursue.`],
 figs:[],lesson:'Businesses don’t just need growth. They need systems that can sustain it.',
 photos:[['L:entire','Entire, fully remote, built on Management as a Service','big']],tags:['Entire'],link:['entire','Entire case study']}
];

const ventures={
 entire:{name:'Entire',role:'Co-Founder & Chief Operating Officer',line:'An integrated growth and management partner, built on the idea of Management as a Service.',url:'https://www.entire.company'},
 bot:{name:'BOT Engineers',role:'Co-Founder',line:'A robotics and technology venture in Bangladesh, with three units: BOT Academy, BOT Café and BOT Solutions.',url:'https://www.botengineersbd.com/'},
 opsfly:{name:'OpsFly',role:'Business development & marketing consultant',line:'AI-powered sales automation for e-commerce and D2C businesses, a company I advise.',url:'https://opsfly.net/'},
 foodius:{name:'Foodius',role:'Founder',line:'Good food in Dhaka, worth discovering, growing into an area-based food discovery platform.'},
 ki:{name:'Ki Business Korbo',role:'Founder · Upcoming',line:'AI-assisted business validation for aspiring entrepreneurs in Bangladesh.'},
 atension:{name:'ATENSION',role:'Founder · Edtech',line:'Interactive learning for Class 6–12, science, AI and building a business at your age.'}
};

const HL=[
 ['entire','entire','Manager of the managers at Entire','Co-Founder &amp; COO of an integrated growth and management partner built on Management as a Service.'],
 ['bot-engineers','bot','Co-founded a robotics venture','BOT Engineers, robotics education, a maker space and engineering solutions in Bangladesh.'],
 ['foodius','foodius','15–20M views in five months','Foodius, a hobby food page for Dhaka, grew to ~16,000 followers.'],
 ['journey','mt','Making robotics mainstream','~3M views in six months as Head of Marketing &amp; Management, BRACU Mongol-Tori.','mongol-tori'],
 ['opsfly','opsfly','Taking OpsFly to market','Business development &amp; marketing consultant for an AI sales automation platform for e-commerce.'],
 ['ki-business','KB','Validating ideas before they’re built','Ki Business Korbo, upcoming AI-assisted business validation for Bangladesh.'],
 ['atension','atension','Boring lessons, brought to life','ATENSION, interactive learning for Class 6–12: science, AI and business building.']
];
const projects=[
 {id:'freedom-to-fail',name:'Freedom to Fail',status:['live','Live'],line:'A digital journal of 50 founders, their failures, hard decisions and comebacks.',media:()=>ltile('ftf','','')},
 {id:'foodius',name:'Foodius',status:['','Hobby project'],line:'Good food in Dhaka, worth discovering. A future area-based discovery platform.',media:()=>shot('fd-1','','')},
 {id:'ki-business',name:'Ki Business Korbo',status:['dev','In development'],line:'AI-assisted business validation for aspiring entrepreneurs in Bangladesh.',media:()=>`<figure class="shot"><div class="ltile" style="background:#111;color:#fff;font:600 clamp(28px,3vw,40px)/1.1 Inter,sans-serif;letter-spacing:-.02em">কি ব্যবসা করবো</div></figure>`}
];

let MEDIA=[
 {type:'About me',cat:'National media',pub:'The Daily Star',title:'Student entrepreneurs balance studies and business, inspire young generation',date:'Jan 18, 2026',url:'https://www.thedailystar.net/news/student-entrepreneurs-balance-studies-and-business-inspire-young-generation-4083601',img:'headshot',desc:'A profile of three student entrepreneurs, including my story of co-founding BOT Engineers while studying CSE at BRAC University.',quote:'When you are a student, you have the freedom to fail.'},
 {type:'Featuring my work',cat:'National media',pub:'The Daily Star',title:'How BOT Engineers is building the infrastructure Bangladeshi robotics needs',date:'Jul 9, 2026',url:'https://www.thedailystar.net/youth/campus/news/how-bot-engineers-building-the-infrastructure-bangladeshi-robotics-needs-4218981',img:'bot-dailystar',desc:'A feature on BOT Engineers’ teaching, rapid prototyping, 3D printing and hardware development.'}
];
const mediaCard=m=>`<a class="card" href="${m.url}" target="_blank" rel="noopener" data-mt="${m.type}">${m.img?shot(m.img,'','wide'):m.imgUrl?`<figure class="shot wide"><img src="${esc(m.imgUrl)}?w=1200&auto=format" alt="" loading="lazy" decoding="async"></figure>`:''}<div class="chips"><span class="pill">${m.pub}</span><span class="pill out">${m.type}</span></div><h3>${m.title}</h3>${m.quote?`<p class="ink2" style="font-style:italic">“${m.quote}”</p>`:''}<p class="small">${m.desc}</p><div class="foot"><span>${m.date}</span>${go}</div></a>`;
const CATS=['Entire','Business Management','Marketing & Growth','Entrepreneurship','BOT Engineers','Robotics & Technology','Personal Journey','Projects','Lessons from Failure','Freelance Marketing'];
// status:'planned' = proposed topic, not a published piece. rel: company / project / chapter
let notes=[
 {t:'Why I started building Entire',c:'Entire',rel:{company:'entire',chapter:'now'}},
 {t:'Why businesses need management systems, not just more tools',c:'Business Management',rel:{company:'entire'}},
 {t:'How we are building operational systems for marketing companies',c:'Entire',rel:{company:'entire'}},
 {t:'Why AI needs human oversight',c:'Business Management',rel:{company:'entire'}},
 {t:'From marketing to business management: why my focus changed',c:'Personal Journey',rel:{company:'entire',chapter:'now'}},
 {t:'How I built a food community without a big ad budget',c:'Marketing & Growth',rel:{project:'foodius',chapter:'foodius'}},
 {t:'How I helped make robotics mainstream',c:'Marketing & Growth',rel:{chapter:'mongol-tori'}},
 {t:'What I learned from marketing international technology products',c:'Freelance Marketing',rel:{chapter:'freelance'}},
 {t:'How to build attention without a large advertising budget',c:'Marketing & Growth',rel:{}},
 {t:'We were making sales, but we didn’t know how to run a business',c:'Lessons from Failure',rel:{chapter:'911-kitchen'}},
 {t:'What my first clothing business taught me at 17',c:'Entrepreneurship',rel:{chapter:'keep-smiling'}},
 {t:'Why revenue is not profit',c:'Entrepreneurship',rel:{chapter:'911-kitchen'}},
 {t:'Why every founder needs to understand operations',c:'Entrepreneurship',rel:{}},
 {t:'Why I built Foodius',c:'Projects',rel:{project:'foodius'}},
 {t:'Why I created Freedom to Fail',c:'Projects',rel:{project:'freedom-to-fail'}},
 {t:'Building a business validation platform for Bangladesh',c:'Projects',rel:{project:'ki-business'}}
];
const related=(k,v)=>notes.filter(n=>n.rel&&n.rel[k]===v);
const fmtDate=d=>d?new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';
const blogCard=n=>{const r=n.rel||{};const links=[r.company&&['Company',r.company],r.project&&['Project',r.project],r.chapter&&['Chapter',r.chapter]].filter(Boolean);
 return n.slug?`<a class="card" href="/blogs/${esc(n.slug)}" data-c="${esc(n.c)}">${n.cover?`<figure class="shot wide"><img src="${esc(n.cover)}?w=1200&auto=format" alt="" loading="lazy" decoding="async"></figure>`:''}<div class="chips"><span class="pill">${esc(n.c)}</span>${n.date?`<span class="pill out">${fmtDate(n.date)}</span>`:''}</div><h3>${esc(n.t)}</h3>${n.excerpt?`<p>${esc(n.excerpt)}</p>`:''}<div class="foot"><span>Read</span>${go}</div></a>`
 :`<div class="card" data-c="${esc(n.c)}"><div class="chips"><span class="pill">${esc(n.c)}</span><span class="pill out">Coming soon</span></div><h3>${esc(n.t)}</h3><div class="foot"><span>${links.map(x=>x[0]+': '+x[1]).join(' · ')||'Standalone'}</span></div></div>`};
const noteRows=list=>list.length?`<div class="rows">${list.map(n=>`<a href="${n.slug?'/blogs/'+esc(n.slug):'#blogs'}"><div><div class="t">${esc(n.t)}</div><div class="m">${esc(n.c)} · ${n.slug?fmtDate(n.date):'Coming soon'}</div></div>${go}</a>`).join('')}</div>`:`<div class="empty small">No notes linked yet. Articles tagged here appear automatically.</div>`;

/* ---------- VIEWS ---------- */
const head=(crumb,eyebrow,title,lead)=>`<section class="ph-head wrap fade">${crumb?`<div class="crumb">${crumb}</div>`:''}<div class="eyebrow">${eyebrow}</div><h1 class="d-lg" style="max-width:900px">${title}</h1>${lead?`<p class="lead">${lead}</p>`:''}</section>`;

const reach=()=>`<div class="reach"><span class="muted">Say hello</span><span class="addr">${EMAIL}</span><button class="btn s sm" data-copy>${I.copy}Copy</button><a class="btn s sm" href="${LINKEDIN}" target="_blank" rel="noopener">${I.li}LinkedIn</a></div>`;

const PORT=[
 {id:'bot-engineers',k:'bot',name:'BOT Engineers',role:'Co-Founder',meta:'Since June 2025',line:'Robotics education, a maker space and engineering solutions for Bangladesh.',media:()=>shot('bot-team','','wide')},
 {id:'atension',k:'atension',name:'ATENSION',role:'Founder',meta:'Edtech · Class 6–12',line:'Interactive learning in science, AI and business building, boring lessons, brought to life.',media:()=>ltile('atension','','')},
 {id:'foodius',k:'foodius',name:'Foodius',role:'Founder',meta:'15–20M views',line:'Honest food reviews from Dhaka, growing into an area-based discovery platform.',media:()=>ltile('foodius','','')},
 {id:'freedom-to-fail',k:'ftf',name:'Freedom to Fail',role:'Founder',meta:'Live',line:'A digital journal of 50 founders, their failures, hard decisions and comebacks.',media:()=>ltile('ftf','','')}
];
const portCard=p=>`<a class="card pcard" href="#${p.id}">${p.media()}<div class="pbody"><div class="prow">${mark(p.k)}<span class="pill out">${p.meta}</span></div><h3>${p.name}</h3><div class="small muted" style="margin-top:-4px">${p.role}</div><p>${p.line}</p><div class="foot"><span>View</span>${go}</div></div></a>`;
const portGrid=()=>`<div class="grid g4">${PORT.map(portCard).join('')}</div>`;
const flagship=()=>`<a class="flag" href="#entire">
 <div class="flag-l"><div class="eyebrow">Flagship · Co-Founder &amp; COO</div>${im('logo-entire','Entire','flag-logo')}
  <p class="flag-t">An integrated growth and management partner built on Management as a Service, and the foundation of a global business management platform.</p>
  <span class="btn inv" style="margin-top:26px;align-self:flex-start">Read the Entire case study ${I.right}</span></div>
 <div class="flag-r">${[['Founded','July 2026'],['Model','Management as a Service'],['Team','Fully remote'],['Structure','entire.company · .agency · .business']].map(f=>`<div><div class="small" style="opacity:.6">${f[0]}</div><div class="flag-v">${f[1]}</div></div>`).join('')}</div>
</a>`;
const kiFeature=()=>`<a class="ki" href="#ki-business">
 <div><div class="chips" style="margin-bottom:16px"><span class="pill dev"><i></i>Coming soon</span><span class="pill out">Founder</span></div>
  <div class="ki-bn">কি ব্যবসা করবো</div><h2 class="d-md" style="margin-top:6px">Ki Business Korbo</h2>
  <p class="lead" style="max-width:520px">Before you build a business, understand the business you’re about to build. AI-assisted validation, a business score and one-to-one guidance from market leaders, for aspiring entrepreneurs in Bangladesh.</p>
  <span class="btn p" style="margin-top:22px">Preview the concept ${I.right}</span></div>
 <div class="ki-score"><div class="small muted">Business score · concept</div><div style="display:flex;align-items:baseline;gap:6px;margin:6px 0 12px"><span class="fig" style="font-size:clamp(48px,6vw,72px)">72</span><span class="muted">/ 100</span></div><div class="meter"><i style="width:72%"></i></div><p class="small" style="font-weight:600;margin:12px 0 0">Worth exploring with refinement</p><div class="chips" style="margin-top:18px">${['Market','Customers','Competitors','Positioning','Pitch deck'].map(x=>`<span class="pill out">${x}</span>`).join('')}</div></div>
</a>`;
const ventureGrid=()=>`<div class="grid g4">${ventureCard('entire','entire',true)}${ventureCard('bot','bot-engineers')}${ventureCard('foodius','foodius')}${ventureCard('ki','ki-business')}${ventureCard('atension','atension')}${ventureCard('opsfly','opsfly',true)}</div>`;
const ventureCard=(k,href,big)=>{const v=ventures[k];return `<a class="card${big?' span2':''}" href="#${href}">${mark({entire:'entire',bot:'bot',opsfly:'opsfly',foodius:'foodius',ki:'KB',atension:'atension'}[k])}<div class="chips"><span class="pill ${k==='entire'?'ink':k==='ki'?'dev':k==='opsfly'?'out':''}">${k==='ki'?'<i></i>':''}${esc(v.role)}</span>${k==='opsfly'?'<span class="pill out">Advisory</span>':''}</div><h3>${v.name}</h3><p>${v.line}</p><div class="foot"><span>${k==='atension'||k==='ki'?'Learn more':k==='foodius'?'Open project':'Read case study'}</span>${go}</div></a>`};

const projectCard=p=>`<a class="card" href="#${p.id}" style="padding:12px">${p.media()}<div style="padding:8px 10px 10px;display:flex;flex-direction:column;gap:8px;flex:1"><span class="pill ${p.status[0]}"><i></i>${p.status[1]}</span><h3>${p.name}</h3><p>${p.line}</p><div class="foot"><span>Open project</span>${go}</div></div></a>`;

const V={};
V.home=()=>`
<section class="hero fade"><div class="wrap">
  <div class="eyebrow">Entrepreneur · Marketing strategist · Business builder</div>
  <h1 class="d-xl">Md Ali Razin</h1>
  <p class="lead" style="max-width:760px;margin:20px auto 0;font-size:clamp(17px,1.8vw,21px);color:var(--ink-2);text-wrap:balance">I build businesses, growth systems and ideas at the intersection of marketing, management and technology, since my first business at 17.</p>
  <div class="btns"><a class="btn p" href="#journey">Explore my journey ${I.right}</a><a class="btn s" href="#entire">What I’m building now</a></div>
  <figure class="hero-photo"><picture><source media="(max-width:640px)" srcset="assets/img/hero-photo-m.webp" width="1122" height="1402"><img src="assets/img/hero-photo.webp" width="1672" height="941" alt="Md Ali Razin in his workspace" fetchpriority="high" decoding="async"></picture><div class="now-chip"><span class="dot-live"></span><span class="muted">Currently</span><strong>Co-Founder &amp; COO, Entire</strong></div></figure>
</div></section>

<section class="sec" id="highlights"><div class="wrap">
  <div class="hl-grid">
    ${HL.map((h,i)=>`<a class="hl ${i?'':'hl-lead'}" href="#${h[0]}" ${h[4]?`data-ch="${h[4]}"`:''}>${mark(h[1])}<h3>${h[2]}</h3><p>${h[3]}</p><span class="more">See more ${I.arrow}</span></a>`).join('')}
  </div>
  <div class="hl-dots" aria-hidden="true">${HL.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>
</div></section>

<section class="wrap vstack" style="padding-bottom:clamp(40px,6vw,64px)">${flagship()}${kiFeature()}</section>

<section class="sec" style="padding-top:clamp(24px,4vw,40px)"><div class="wrap">
  <div class="sec-head"><div><div class="eyebrow">Ventures &amp; projects</div><h2 class="d-lg">What I’ve built along the way</h2></div><a class="btn s" href="#ventures">All ventures</a></div>
  ${portGrid()}
</div></section>

<section class="band sec"><div class="wrap split-c">
  <div><div class="eyebrow">Journey</div><h2 class="d-lg">How I got here</h2><p class="lead">From a clothing brand at 17 to building Entire, in eight chapters.</p><div class="btns"><a class="btn s" href="#journey">Read the journey</a></div></div>
  <div class="rows">${chapters.map(c=>`<a href="#journey" data-ch="${c.id}"><div class="t">${c.title}</div><div class="m">${c.year}</div></a>`).join('')}</div>
</div></section>

<section class="band sec"><div class="wrap split-c">
  <div><div class="eyebrow">Blogs</div><h2 class="d-lg">Latest writing</h2></div>
  <div>${noteRows(notes.slice(0,3))}<div class="btns" style="margin-top:20px"><a class="btn s" href="#blogs">All blogs</a></div></div>
</div></section>

<section class="sec"><div class="wrap split-c">
  <div><div class="eyebrow">Media</div><h2 class="d-lg">In the press</h2></div>
  <div><div class="rows">${MEDIA.map(m=>`<a href="${m.url}" target="_blank" rel="noopener"><div><div class="t">${m.title}</div><div class="m">${m.pub} · ${m.date}</div></div>${go}</a>`).join('')}</div><div class="btns" style="margin-top:20px"><a class="btn s" href="#media">All features</a></div></div>
</div></section>

<section class="sec"><div class="wrap">
  <p class="d-lg" style="margin:0">A marketer by instinct.</p>
  <p class="d-lg muted" style="margin:0">A business builder by practice.</p>
  <p class="d-lg" style="margin:0;color:color-mix(in srgb,var(--ink) 38%,transparent)">A systems thinker by curiosity.</p>
</div></section>

${contactBlock()}`;

function contactBlock(){return `<section class="wrap" style="padding-bottom:clamp(64px,9vw,112px);text-align:center">
 <div class="eyebrow">Contact</div><h2 class="d-lg" style="max-width:720px;margin:0 auto">Building something, or thinking about it? Let’s talk.</h2>
 <div class="btns" style="justify-content:center"><button class="btn p" data-copy>${I.mail}${EMAIL}</button><a class="btn s" href="${LINKEDIN}" target="_blank" rel="noopener">${I.li}LinkedIn</a></div>
</section>`}

V.journey=()=>`${head('<a href="#home">Home</a> / Journey','My entrepreneurial journey','From a clothing brand at 17 to building Entire.','A biography in chapters: the experiments, mistakes and lessons behind how I think about business today.')}
<div class="j-index"><div class="wrap" style="display:flex;gap:6px">${chapters.map(c=>`<button data-jump="${c.id}">${c.n} ${c.title}</button>`).join('')}</div></div>
<div class="wrap">${chapters.map(chapterHTML).join('')}</div>${contactBlock()}`;

function chapterHTML(c){const rel=related('chapter',c.id);return `<article class="chapter" id="ch-${c.id}">
 <div class="ch-head"><div><div class="eyebrow">Chapter ${c.n} · ${c.year}</div><h2 class="d-lg">${c.title}</h2><p class="muted" style="margin:8px 0 0">${c.kicker} ${c.note?tbc(c.note):''}</p></div><div class="ch-big">${c.n}</div></div>
 <blockquote class="pull">${c.quote}</blockquote>
 <div class="ch-body">
  <div class="prose">${c.body.map(p=>`<p>${p}</p>`).join('')}
   <div class="lesson"><div class="small">Lesson</div><p>${c.lesson}</p></div>
   ${c.link||c.ext?`<div class="btns">${c.link?`<a class="btn s sm" href="#${c.link[0]}">${c.link[1]} ${I.right}</a>`:''}${c.ext?c.ext.map(e=>`<a class="btn s sm" href="${e[0]}" target="_blank" rel="noopener">${e[1]} ${I.arrow}</a>`).join(''):''}</div>`:''}
  </div>
  <div class="photos ${c.pl||''}">${c.photos.map(pic).join('')}</div>
 </div>
 ${c.figs.length?`<div class="figs" style="margin-top:36px">${c.figs.map(f=>`<div><div class="fig">${f[0]}</div><div class="cap">${f[1]}</div></div>`).join('')}</div>${c.nonote?'':'<p class="small muted" style="margin:10px 0 0">Self-reported figures, approximate.</p>'}`:''}
</article>`}

V.ventures=()=>`${head('<a href="#home">Home</a> / Ventures','Ventures','One flagship. One big launch on the way.','Entire is where my focus is. Ki Business Korbo is next. Everything else is what built the way here.')}
<section class="wrap vstack" style="padding-bottom:clamp(56px,8vw,96px)">${flagship()}${kiFeature()}</section>
<section class="band sec"><div class="wrap">
 <div class="sec-head"><div><div class="eyebrow">Ventures &amp; projects</div><h2 class="d-lg">What I’ve built along the way</h2><p>Companies I co-founded and platforms I started on my own.</p></div></div>
 ${portGrid()}
</div></section>
<section class="sec"><div class="wrap split-c">
 <div><div class="eyebrow">Advisory</div><h2 class="d-lg">Businesses I help grow</h2></div>
 <div class="rows"><a href="#opsfly"><div style="display:flex;gap:14px;align-items:center">${mark('opsfly')}<div><div class="t">OpsFly</div><div class="m">Business development &amp; marketing consultant · AI sales automation for e-commerce</div></div></div>${go}</a></div>
</div></section>`;

const csNav=items=>`<nav class="cs-nav">${items.map((t,i)=>`<a href="javascript:void 0" data-cs="${i}">${String(i+1).padStart(2,'0')} ${t}</a>`).join('')}</nav>`;
const csSec=(i,t,html)=>`<section id="cs-${i}"><div class="num">${String(i+1).padStart(2,'0')}</div><h2>${t}</h2>${html}</section>`;

V.entire=()=>{const T=['Why Entire exists','The problem','My role','Management as a Service','Current work','Systems','Case studies','Partnerships','Future direction','Related notes'];return `
<section class="ph-head wrap fade"><div class="crumb"><a href="#home">Home</a> / <a href="#ventures">Ventures</a> / Entire</div>
 <div class="chips" style="margin-bottom:16px"><span class="pill ink">Primary focus</span><span class="pill">Co-Founder &amp; COO</span><span class="pill out">Founded July 2026</span><span class="pill out">Fully remote</span></div>
 <h1 class="d-xl" style="font-size:clamp(40px,7vw,84px)">Businesses don’t just need growth. They need systems that can sustain it.</h1>
 <p class="lead">Entire is an integrated growth and management partner, co-founded by Ali Ahmed Sadik, Mahir Labib and me. Its long-term direction: a global business management platform.</p>
 <div class="btns"><a class="btn p" href="https://www.entire.company" target="_blank" rel="noopener">entire.company ${I.arrow}</a><a class="btn s" href="https://www.entire.agency/" target="_blank" rel="noopener">entire.agency</a><a class="btn s" href="https://www.entire.business/" target="_blank" rel="noopener">entire.business</a></div>
</section>
<section class="wrap" style="padding-bottom:24px">${ltile('entire','','pano')}</section>
<section class="wrap sec"><div class="cs">${csNav(T)}<div>
 ${csSec(0,T[0],`<p>Most growing businesses don’t fail for lack of effort. They stall because the way they operate doesn’t scale: work lives in people’s heads, tools don’t talk to each other, and no one owns the whole system. Entire exists to take responsibility for that layer, so founders can focus on vision.</p>`)}
 ${csSec(1,T[1],`<p>Businesses keep adding software instead of fixing how they run. The research on management is consistent: how a company is managed is one of the biggest drivers of its performance.</p>
  <div class="figs" style="margin:22px 0 10px"><div><div class="fig">~¼</div><div class="cap">of productivity gaps between and within countries explained by management practices (World Management Survey)</div></div><div><div class="fig">+35%</div><div class="cap">labour productivity linked to a one-SD improvement in small-firm business practices, 20,000+ firms incl. Bangladesh</div></div><div><div class="fig">118</div><div class="cap">SaaS apps per company on average in 2026, up 11% year on year</div></div></div>
  <p class="small muted">Sources: ${ext('https://cep.lse.ac.uk/pubs/download/occasional/op041.pdf','Bloom et al., The New Empirical Economics of Management')} · ${ext('https://www.weforum.org/stories/economic-growth/whats-holding-back-small-firms-in-developing-countries/','McKenzie & Woodruff via WEF')} · ${ext('https://www.bettercloud.com/monitor/saas-statistics/','BetterCloud State of SaaS 2026')}</p>`)}
 ${csSec(2,T[2],`<p>I’m the manager of the managers. Every Entire client has a dedicated manager; I manage those managers and run the company’s operations, mostly by phone.</p><p>That only works because of the systems we’ve built ourselves. Entire runs fully remote. Our human app and content engine app automate the repetitive operational and documentation work that would otherwise fill my day.</p>`)}
 ${csSec(3,T[3],`<p>In the age of AI, we believe the next thing businesses will buy is management. Management as a Service means a business can rely on a managed operating system, AI, human oversight, data and repeatable processes working together, instead of fragmented tools and disconnected processes.</p>
  <div class="grid g2" style="margin-top:18px">${['AI|Automates the repeatable and surfaces what needs attention.','Human oversight|People stay accountable for judgement and outcomes.','Data|Every decision traceable to numbers the team trusts.','Repeatable processes|Workflows documented once, run every time.'].map(s=>{const[a,b]=s.split('|');return `<div class="tile"><b>${a}</b><div class="small ink2" style="margin-top:4px">${b}</div></div>`}).join('')}</div>`)}
 ${csSec(4,T[4],`<p>Entire is working with a major marketing company in Bangladesh, building systems to improve complex media operations. It is also developing broader AI-powered business management systems.</p><ul class="ticks"><li>Business operations and process infrastructure</li><li>Growth systems, marketing, tech and business development services</li><li>AI-powered management and operational optimisation</li><li>Business performance improvement</li></ul>`)}
 ${csSec(5,T[5],`<p>In use: our human app and content engine app. In development, as listed on entire.company: Management Harness, Venture Builder, Expert Network and Venture Dashboard.</p>`)}
 ${csSec(6,T[6],`<p>Detailed case studies will be published here as clients approve them. Clients shown on entire.company include JMTS, Algosoft, Maroon, Macquarie University and Datasoli.</p>`)}
 ${csSec(7,T[7],`<p>Entire works with international partners, including Marketist Lab in Ireland, its global sales and white-label partner.</p>`)}
 ${csSec(8,T[8],`<p>The ambition is a global business management platform that combines AI, people, processes and operational intelligence, where any business can plug into a proven way of running itself.</p>`)}
 ${csSec(9,T[9],noteRows(related('company','entire')))}
</div></div></section>${contactBlock()}`};

V['bot-engineers']=()=>{const T=['The opportunity','Business model','BOT Academy','BOT Café','BOT Solutions','My role'];return `
<section class="ph-head wrap fade"><div class="crumb"><a href="#home">Home</a> / <a href="#ventures">Ventures</a> / BOT Engineers</div><div class="chips" style="margin-bottom:16px"><span class="pill">Co-Founder</span><span class="pill out">Founded June 2025</span></div><div style="margin-bottom:18px">${mark('bot').replace('class="mk','class="mk big')}</div>
<h1 class="d-lg">BOT Engineers: making hands-on robotics accessible in Bangladesh.</h1><p class="lead">Co-founded with Sanzim Rahman Khan. A robotics and technology venture built around three units, education, a maker space and engineering solutions.</p>
<div class="btns"><a class="btn p" href="https://www.botengineersbd.com/" target="_blank" rel="noopener">botengineersbd.com ${I.arrow}</a></div></section>
<section class="wrap grid g2" style="padding-bottom:24px">${shot('bot-team','The BOT Engineers team','wide')}${shot('bot-class','A BOT Engineers robotics session','wide')}</section>
<section class="wrap sec"><div class="cs">${csNav(T)}<div>
 ${csSec(0,T[0],`<p>Bangladesh has growing interest in robotics, but practical access, components, tools, mentors and space to build, remains limited. BOT Engineers was built to close that gap. ${tbc('market framing')}</p>`)}
 ${csSec(1,T[1],`<p>Three business units that reinforce each other: the Academy builds skills, the Café gives people a place and the tools to experiment, and Solutions applies that engineering capability to industry and institutional projects.</p>`)}
 ${csSec(2,T[2],`<p>Hands-on robotics education: institutional collaborations, school programmes, practical engineering learning, student mentoring, and robotics competitions and educational activities. I was particularly focused on introducing and developing BOT Academy and expanding its institutional reach. Today it is doing very well.</p>${ext('https://www.botengineersbd.com/bot-academy','Visit BOT Academy →')}`)}
 ${csSec(3,T[3],`<p>A robotics-focused workspace and maker environment with access to components, tools, electronics workstations, prototyping facilities and 3D printing, a highly accessible place for hands-on robotics experimentation in Bangladesh.</p>${ext('https://www.botengineersbd.com/bot-cafe','Visit BOT Café →')}`)}
 ${csSec(4,T[4],`<p>Robotics, IoT, prototyping and custom engineering solutions. Collaborations include FIT, a Japanese management agency, and the Bangladesh Football Federation (BFF), among other industry and institutional partners. ${tbc('collaboration details')}</p>${ext('https://www.botengineersbd.com/solutions','Visit BOT Solutions →')}`)}
 ${csSec(5,T[5],`<p>I co-founded BOT Engineers with Sanzim Rahman Khan. My contribution shows through the company’s development and its units, especially the growth of BOT Academy.</p>${ext('https://www.botengineersbd.com/meet-our-team/ali-razin','Team profile →')}`)}
</div></div></section><section class="band sec"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Gallery</div><h2 class="d-lg">Inside BOT Engineers</h2></div></div><div class="grid g3">${shot('bot-award','Celebrating with the team','wide')}${shot('bot-lab-group','The community in the lab','wide')}${shot('bot-presenting','Presenting at a BOT Engineers event','wide')}</div></div></section>${contactBlock()}`};

V.opsfly=()=>`${head('<a href="#home">Home</a> / <a href="#ventures">Ventures</a> / OpsFly','Business development & marketing consultant','OpsFly: AI-powered sales automation for e-commerce and D2C.','As a business development and marketing consultant, I’m building OpsFly’s social presence, business development system, launch and client onboarding.')}
<section class="wrap grid split-a" style="padding-bottom:12px;gap:12px">${ltile('opsfly','','')}${shot('opsfly-site','opsfly.net, “Let your sales fly.”','free')}</section>
<section class="wrap" style="padding-bottom:96px"><div class="grid g2">
 <div class="card"><h3>What OpsFly does</h3><ul class="ticks"><li>Social inbox automation</li><li>AI-assisted customer conversations</li><li>Inventory-related workflows</li><li>Order confirmation calls</li><li>Courier-booking processes</li></ul></div>
 <div class="card"><h3>My work</h3><ul class="ticks"><li>Building the social presence</li><li>Business development system</li><li>Launch</li><li>Client onboarding</li></ul><div class="foot"><a href="https://opsfly.net/" target="_blank" rel="noopener">opsfly.net</a>${go}</div></div>
</div></section>`;

V.atension=()=>`<section class="ph-head wrap fade"><div class="crumb"><a href="#home">Home</a> / <a href="#ventures">Ventures</a> / ATENSION</div>
 <div class="at-hero">
  ${im('logo-atension','ATENSION logo','at-logo',1)}
  <div>
   <div class="chips" style="margin-bottom:14px"><span class="pill">Founder</span><span class="pill out">Class 6–12</span><span class="pill dev"><i></i>Website in progress</span></div>
   <h1 class="d-lg">Boring lessons, brought to life.</h1>
   <p class="lead">ATENSION is an interactive learning platform for Class 6–12 students, science, AI, and building a business at your age. Practical learning that sits beside academics, not instead of them.</p>
   <div class="btns"><a class="btn p" href="https://www.facebook.com/share/1CmbDDRRUP/" target="_blank" rel="noopener">Watch on Facebook ${I.arrow}</a></div>
  </div>
 </div>
</section>
<section class="wrap" style="padding-bottom:clamp(40px,6vw,64px)"><div class="grid g4">
 ${[['Science','Concepts explained through stories, animation and experiments you can try at home.'],['AI','What AI is, how it works, and how to use it well, early.'],['Business building','How a business works, and how to start one at your age.'],['Practical learning','Hands-on skills beside the syllabus, not instead of it.']].map(t=>`<div class="card"><h3>${t[0]}</h3><p class="small">${t[1]}</p></div>`).join('')}
</div></section>
<section class="band sec"><div class="wrap split-c">
 <div><div class="eyebrow">Try a lesson · demo</div><h2 class="d-lg">Reflection of light</h2><p class="lead">আলোর প্রতিফলন, drag the slider and watch the angle of incidence always equal the angle of reflection.</p><p class="small muted" style="margin-top:14px">A taste of how ATENSION lessons feel. The full website is under construction; two video lessons are already live.</p></div>
 <div class="card at-demo">
  <svg id="atSvg" viewBox="0 0 400 250" role="img" aria-label="Light ray reflecting off a mirror"></svg>
  <label class="f">Angle of incidence<input type="range" id="atAng" min="10" max="80" value="35" style="padding:0;border:0;accent-color:var(--at)"></label>
  <p style="margin:0;font-weight:600;font-size:20px;letter-spacing:-.02em" id="atOut"></p>
 </div>
</div></section>`;

V.foodius=()=>`<section class="ph-head wrap fade"><div class="crumb"><a href="#home">Home</a> / <a href="#ventures">Ventures</a> / Foodius</div>
 <div class="at-hero">
  ${im('logo-foodius','Foodius logo','at-logo fd-logo',1)}
  <div>
   <div class="chips" style="margin-bottom:14px"><span class="pill">Founder</span><span class="pill out">Hobby project</span></div>
   <h1 class="d-lg">“I didn’t want to become a food influencer. I just wanted to share good food.”</h1>
   <p class="lead">Tasting food so you don’t have to worry about the taste, honest reviews and recommendations of street food and affordable places in Dhaka.</p>
   <div class="btns"><a class="btn p" href="https://www.facebook.com/share/1A186rhQpf/" target="_blank" rel="noopener">Follow Foodius on Facebook ${I.arrow}</a></div>
  </div>
 </div>
 <div class="figs" style="margin-top:40px"><div><div class="fig">≈16K</div><div class="cap">Followers in 4–5 months</div></div><div><div class="fig">15–20M</div><div class="cap">Views across platforms</div></div><div><div class="fig">1.9M</div><div class="cap">Views on a single reel</div></div></div>
</section>
<section class="wrap grid g3" style="padding-bottom:40px">${shot('fd-1','Evening snacks in Gulshan for ৳25, 1.9M views','story')}${shot('fd-2','A tea stall made for hangouts and adda','story')}${shot('fd-3','Best Bangla hotel in Uttara, at Beef Club','story')}</section>
<section class="band sec"><div class="wrap">
 <div class="sec-head"><div><div class="eyebrow">Future vision · concept demo</div><h2 class="d-lg">Find your next meal, not an ad.</h2><p>An area-based discovery platform built on Google reviews and public information, not paid influencer recommendations.</p></div></div>
 <div class="grid split-a" id="fdGrid">
  <div class="card" id="fd">
   <label class="f">Area<select id="fdArea">${['Dhanmondi','Mirpur','Mohammadpur','Old Dhaka','Gulshan','Bashundhara'].map(a=>`<option>${a}</option>`).join('')}</select></label>
   <div class="f small" style="font-weight:600;color:var(--ink-2)">Going with</div><div class="seg" data-k="with">${['Family','Friends','Date','Solo'].map((x,i)=>`<button class="${i===1?'on':''}">${x}</button>`).join('')}</div>
   <div class="f small" style="font-weight:600;color:var(--ink-2)">Budget per person</div><div class="seg" data-k="budget">${['Under ৳300','৳300–800','৳800–2,000','৳2,000+'].map((x,i)=>`<button class="${i===0?'on':''}">${x}</button>`).join('')}</div>
   <div class="f small" style="font-weight:600;color:var(--ink-2)">Craving</div><div class="seg" data-k="crave">${['Street food','Biryani & kacchi','Fast food','Café & dessert','Fine dining'].map((x,i)=>`<button class="${i===0?'on':''}">${x}</button>`).join('')}</div>
   <div class="f small" style="font-weight:600;color:var(--ink-2)">Atmosphere</div><div class="seg" data-k="vibe">${['Quick bite','Comfortable','Quiet','Lively'].map((x,i)=>`<button class="${i===0?'on':''}">${x}</button>`).join('')}</div>
  </div>
  <div class="card" id="fdOut"></div>
 </div>
 <p class="small muted" style="margin-top:10px">Concept demo, sample results, not real places.</p>
</div></section>
<section class="wrap sec grid g2" style="gap:clamp(24px,4vw,56px)"><div><div class="eyebrow">Collaborations</div><h2 class="d-md">Selective freelance work with restaurants</h2><p class="lead">Paid content collaborations with four or five restaurants over about four years, including Tea Baker and Beef Club Restaurant.</p></div><div><div class="small muted" style="font-weight:600">Related notes</div>${noteRows(related('project','foodius'))}</div></section>`;

V['freedom-to-fail']=()=>`${head('<a href="#home">Home</a> / <a href="#ventures">Ventures</a> / Freedom to Fail','<span class="pill live" style="margin-right:6px"><i></i>Live</span> One of my most personal projects','They failed. They struggled. They came back. Your story isn’t over.','A digital journal of 50 notable founders: what happened, why it happened, when things went wrong, how they responded, and what other entrepreneurs can learn.')}
<section class="wrap" style="padding-bottom:24px">${ltile('ftf','','pano')}<div class="btns"><a class="btn p" href="https://freedom-to-fail.vercel.app" target="_blank" rel="noopener">Visit freedom-to-fail.vercel.app ${I.arrow}</a></div></section>
<section class="wrap sec grid g2" style="gap:clamp(24px,4vw,56px)">
 <div><blockquote class="pull" style="margin-bottom:12px">When you are a student, you have the freedom to fail.</blockquote><p class="small muted" style="margin:0 0 36px">Me, in <a href="https://www.thedailystar.net/news/student-entrepreneurs-balance-studies-and-business-inspire-young-generation-4083601" target="_blank" rel="noopener">The Daily Star</a>, January 2026</p><div class="eyebrow">Why I built it</div><p class="d-md" style="margin:0">Every founder hits a difficult moment. Sometimes it’s 2 a.m., the business isn’t working, decisions feel overwhelming, and giving up seems easier.</p><p class="lead">I wanted a place where founders could read how people they admire faced the same thing, and came back.</p></div>
 <div class="card"><h3>Where it’s going</h3><ul class="ticks"><li>Describe your situation, discover relevant founder stories and lessons</li><li>A community and a recognisable brand</li><li>Newsletters and merchandise</li></ul><div class="small muted" style="font-weight:600;margin-top:12px">Related notes</div>${noteRows(related('project','freedom-to-fail'))}</div>
</section>`;

V['ki-business']=()=>`${head('<a href="#home">Home</a> / <a href="#ventures">Ventures</a> / Ki Business Korbo','<span class="pill dev" style="margin-right:6px"><i></i>Coming soon</span> Founder · কি ব্যবসা করবো','Before you build a business, understand the business you’re about to build.','An AI-assisted business validation and optimisation platform, mainly for aspiring entrepreneurs and businesses in Bangladesh.')}
<section class="wrap sec" style="padding-top:12px"><div class="grid g2">
 <div class="card"><h3>Submit an idea, get</h3><div class="chips">${['Market analysis','Customer analysis','Personas','Competitor research','Positioning','Business assessment','Recommendations','Optimised pitch deck'].map(x=>`<span class="pill out">${x}</span>`).join('')}</div></div>
 <div class="card"><h3>Business score · concept</h3><div style="display:flex;align-items:baseline;gap:8px"><span class="fig" id="kbScore">72</span><span class="muted small">/ 100</span></div><div class="meter"><i id="kbBar" style="width:72%"></i></div><input type="range" min="0" max="100" value="72" id="kbRange" aria-label="Sample score" style="padding:0;border:0"><p class="small" id="kbBand" style="font-weight:600"></p><p class="small muted">AI-assisted assessment, not a guarantee of success.</p></div>
</div>
<div class="grid g3" style="margin-top:12px">
 <div class="card"><h3>Market leader matchmaking</h3><p>After validation, founders are matched with relevant market leaders and practitioners for one-to-one guidance. The aim is to help founders, not sell mentorship.</p></div>
 <div class="card"><h3>Entrepreneur library</h3><p>Curated books, YouTube channels and videos, and resources on marketing, technology and business building.</p></div>
 <div class="card"><h3>Newsroom &amp; programmes</h3><p>Market analysis, newsletters, investor updates, seminars and practical education.</p></div>
</div></section>`;

V.blogs=()=>{const pub=notes.filter(n=>n.slug),soon=notes.filter(n=>!n.slug);return `${head('<a href="#home">Home</a> / Blogs','Blogs','Notes from building businesses.','Articles, case studies, lessons and behind-the-scenes stories. Every blog links to the company, project or chapter it belongs to, and appears there automatically.')}
<section class="wrap notelist" style="padding-bottom:96px"><div class="seg" id="catSeg" style="margin-bottom:24px"><button class="on" data-c="All">All</button>${CATS.map(c=>`<button data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
${pub.length?`<div class="grid g2" style="margin-bottom:40px">${pub.map(blogCard).join('')}</div>`:''}
${soon.length?`<div class="sec-head" style="margin-bottom:16px"><div><div class="eyebrow">Coming soon</div><h2 class="d-md">On the way</h2></div></div><div class="grid g2">${soon.map(blogCard).join('')}</div>`:''}
<div class="empty small" id="noteEmpty" hidden>No blogs in this category yet.</div></section>`};

V.media=()=>`${head('<a href="#home">Home</a> / Media','Media & features','Press, interviews and public mentions.','Every item is clearly marked: written by me, written about me, or featuring my work.')}
<section class="wrap" style="padding-bottom:96px"><div class="seg" id="mediaSeg" style="margin-bottom:20px">${['All','Written by me','About me','Featuring my work'].map((x,i)=>`<button class="${i?'':'on'}" data-t="${x}">${x}</button>`).join('')}</div>
<div class="grid g2" id="mediaList">${MEDIA.map(mediaCard).join('')}</div></section>`;

V.about=()=>`${head('<a href="#home">Home</a> / About','About','A marketer by instinct. A business builder by practice. A systems thinker by curiosity.','')}
<section class="wrap" style="padding-bottom:96px"><div class="grid split-b" id="aboutGrid">
 ${shot('about-candid','','tall')}
 <div class="prose"><p>I’m Md Ali Razin, also known as Ali Razin, an entrepreneur, marketing strategist and business builder from Bangladesh.</p>
 <p>I started experimenting with entrepreneurship at 17. Since then my work has taken me through clothing, food businesses, social media, content marketing, robotics, technology, business development and management systems.</p>
 <p>I’m not simply a marketer working for different companies. I enjoy understanding how businesses operate, finding opportunities, identifying inefficiencies, and building systems that improve performance.</p>
 <div class="rows" style="margin-top:28px">${[['Entire','Co-Founder & Chief Operating Officer','entire'],['BOT Engineers','Co-Founder','bot-engineers'],['OpsFly','Business development & marketing consultant','opsfly']].map(r=>`<a href="#${r[2]}"><div><div class="t">${r[0]}</div><div class="m">${r[1]}</div></div>${go}</a>`).join('')}</div>
 <div class="tile" style="margin-top:20px"><div class="small" style="font-weight:600;margin-bottom:10px">What I think about most</div><div class="chips">${['Entrepreneurship','Marketing & growth','Business management','Systems & workflows','AI-powered operations'].map(x=>`<span class="pill out">${x}</span>`).join('')}</div></div>
 </div></div></section>`;

V.contact=()=>`${head('<a href="#home">Home</a> / Contact','Contact','Let’s talk.','Partnerships, Entire, speaking, or a good conversation about business. Email is the fastest way to reach me.')}
<section class="wrap" style="padding-bottom:96px"><div class="grid g2">
 <div class="card"><h3>Email</h3><p class="d-md" style="font-size:clamp(20px,2.4vw,26px);word-break:break-all">${EMAIL}</p><div class="btns" style="margin-top:8px"><button class="btn p" data-copy>${I.copy}Copy email</button><a class="btn s" href="${LINKEDIN}" target="_blank" rel="noopener">${I.li}LinkedIn</a></div></div>
 <form class="card" id="cform" action="https://formsubmit.co/md.ali.razin@gmail.com" method="POST"><h3>Send a message</h3><input type="hidden" name="_subject" value="New message from alirazin.me"><input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false"><input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off"><label class="f">Name<input required name="name" id="cn" autocomplete="name"></label><label class="f">Email<input type="email" required name="email" id="ce" autocomplete="email"></label><label class="f">Message<textarea rows="5" required name="message" id="cm"></textarea></label><button class="btn p" type="submit" style="align-self:flex-start">Send message</button><p class="small muted" id="cmsg" role="status" aria-live="polite">I usually reply within a few days.</p></form>
</div></section>`;

V.privacy=()=>`${head('<a href="#home">Home</a> / Privacy','Privacy','Privacy policy','Last updated: November 2026')}
<section class="wrap" style="padding-bottom:96px"><div class="prose" style="max-width:720px">
<p>This site is the personal website of Md Ali Razin. It is built to collect as little as possible.</p>
<p><b>Analytics.</b> I use Vercel Web Analytics to count page views and see which pages are useful. It does not use cookies and does not identify you personally; data is aggregated.</p>
<p><b>Contact form.</b> When you send a message, your name, email and message are delivered to my inbox through FormSubmit (formsubmit.co). I use them only to reply to you, and I never sell or share them.</p>
<p><b>Preferences.</b> Your light or dark mode choice is saved in your own browser (local storage). Nothing else is stored on your device.</p>
<p><b>Embedded links.</b> Links to LinkedIn, Facebook, YouTube and news sites take you to those services, which have their own privacy policies.</p>
<p><b>Questions or deletion requests:</b> email ${EMAIL}.</p>
</div></section>`;
const notFound=()=>`${head('','404','This page doesn’t exist.','But the journey does.')}<section class="wrap" style="padding-bottom:96px"><a class="btn p" href="#home">Back home</a> <a class="btn s" href="#journey">Read the journey</a></section>`;

const TITLES={home:'Md Ali Razin',journey:'Journey',ventures:'Ventures',entire:'Entire',['bot-engineers']:'BOT Engineers',opsfly:'OpsFly',projects:'Projects',foodius:'Foodius',['freedom-to-fail']:'Freedom to Fail',['ki-business']:'Ki Business Korbo',atension:'ATENSION',blogs:'Blogs',media:'Media',about:'About',contact:'Contact',privacy:'Privacy'};
const SECTION={atension:'ventures','bot-engineers':'ventures',opsfly:'ventures',foodius:'ventures','freedom-to-fail':'ventures','ki-business':'ventures'};

export const setNotes=list=>{notes=list};
export const setMedia=list=>{MEDIA=list};
export const getNotes=()=>notes;
export const getMedia=()=>MEDIA;
export {V,notFound,TITLES,SECTION,PILL,NAV,chapters,EMAIL,LINKEDIN,I,CATS,IMG,esc,head,go,contactBlock,fmtDate,related,noteRows};
