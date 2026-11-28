// alirazin.me static site builder. Zero dependencies, Node 18+.
// Vercel runs `node build.mjs` and serves the ./dist folder.
// Optional: set SANITY_PROJECT_ID (+ SANITY_DATASET) in Vercel to pull blogs and media from Sanity.
import fs from 'node:fs';
import path from 'node:path';
import * as views from './lib/views.mjs';
import { toHTML } from './lib/portable-text.mjs';

const { V, notFound, TITLES, SECTION, PILL, NAV, chapters, EMAIL, LINKEDIN, esc, fmtDate } = views;
const SITE = 'https://alirazin.me';
const OUT = 'dist';
const NOW = new Date().toISOString().slice(0, 10);

/* ---------- routes ---------- */
const R = {
  home: '/', journey: '/journey', ventures: '/ventures',
  entire: '/ventures/entire', 'bot-engineers': '/ventures/bot-engineers', opsfly: '/ventures/opsfly',
  atension: '/ventures/atension', foodius: '/ventures/foodius', 'freedom-to-fail': '/ventures/freedom-to-fail',
  'ki-business': '/ventures/ki-business-korbo', blogs: '/blogs', media: '/media', about: '/about',
  contact: '/contact', privacy: '/privacy', highlights: '/#highlights', projects: '/ventures', notes: '/blogs'
};

const META = {
  home: ['Md Ali Razin, Entrepreneur, Marketing Strategist & Business Builder', 'Md Ali Razin (Ali Razin) is a Bangladeshi entrepreneur, marketing strategist and business builder, Co-Founder & COO of Entire and Co-Founder of BOT Engineers.'],
  journey: ['Journey', 'From a clothing brand at 17 to building Entire: eight chapters of experiments, failures and lessons from Ali Razin’s entrepreneurial journey.'],
  ventures: ['Ventures', 'Entire, Ki Business Korbo, BOT Engineers, ATENSION, Foodius and Freedom to Fail: the companies and platforms founded by Md Ali Razin.'],
  entire: ['Entire, Management as a Service', 'Entire is an integrated growth and management partner co-founded by Ali Ahmed Sadik, Mahir Labib and Md Ali Razin, building a global business management platform.'],
  'bot-engineers': ['BOT Engineers', 'BOT Engineers, co-founded by Md Ali Razin and Sanzim Rahman Khan, makes hands-on robotics accessible in Bangladesh through BOT Academy, BOT Café and BOT Solutions.'],
  opsfly: ['OpsFly', 'Md Ali Razin works with OpsFly, an AI-powered sales automation platform for e-commerce and D2C businesses, as a business development and marketing consultant.'],
  atension: ['ATENSION', 'ATENSION is an interactive learning platform for Class 6–12 students in science, AI and business building, founded by Md Ali Razin.'],
  foodius: ['Foodius', 'Foodius shares honest reviews of street food and affordable places in Dhaka. Founded by Md Ali Razin, it reached about 16,000 followers and 15–20 million views.'],
  'freedom-to-fail': ['Freedom to Fail', 'Freedom to Fail is a digital journal of 50 founders, their failures, hard decisions and comebacks, created by Md Ali Razin.'],
  'ki-business': ['Ki Business Korbo, coming soon', 'Ki Business Korbo (কি ব্যবসা করবো) is an upcoming AI-assisted business validation platform for aspiring entrepreneurs in Bangladesh, founded by Md Ali Razin.'],
  blogs: ['Blogs', 'Blogs by Md Ali Razin on Entire, business management, marketing and growth, entrepreneurship, robotics and lessons from failure.'],
  media: ['Media & features', 'Press, interviews and features about Md Ali Razin and BOT Engineers, including The Daily Star.'],
  about: ['About', 'About Md Ali Razin, also known as Ali Razin: entrepreneur, marketing strategist and business builder from Bangladesh, Co-Founder & COO of Entire.'],
  contact: ['Contact', 'Get in touch with Md Ali Razin about partnerships, Entire, speaking or business.'],
  privacy: ['Privacy', 'How alirazin.me handles analytics, the contact form and your preferences.']
};

/* ---------- structured data ---------- */
const PERSON = {
  '@type': 'Person', '@id': SITE + '/#person', name: 'Md Ali Razin', alternateName: 'Ali Razin', url: SITE,
  image: SITE + '/assets/img/headshot.webp', email: 'mailto:' + EMAIL,
  jobTitle: 'Co-Founder & Chief Operating Officer',
  worksFor: { '@type': 'Organization', name: 'Entire', url: 'https://www.entire.company' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'BRAC University' },
  nationality: { '@type': 'Country', name: 'Bangladesh' },
  knowsAbout: ['Entrepreneurship', 'Marketing strategy', 'Business management', 'Operations', 'Growth systems', 'AI-powered operations'],
  sameAs: [LINKEDIN]
};
const ENTIRE_ORG = {
  '@type': 'Organization', name: 'Entire', url: 'https://www.entire.company', foundingDate: '2026-07',
  founder: [{ '@type': 'Person', name: 'Ali Ahmed Sadik' }, { '@type': 'Person', name: 'Mahir Labib' }, { '@id': SITE + '/#person' }]
};
const crumbs = (id, extra) => {
  const items = [{ name: 'Home', url: SITE + '/' }];
  const sec = SECTION[id];
  if (sec && sec !== id) items.push({ name: TITLES[sec], url: SITE + R[sec] });
  items.push({ name: extra?.name || TITLES[id], url: SITE + (extra?.path || R[id]) });
  return { '@type': 'BreadcrumbList', itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: x.url })) };
};
const jsonld = (graph) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;

/* ---------- link rewriting: preview hashes -> clean URLs ---------- */
const fixLinks = (html) => html
  .replace(/href="#journey"\s+data-ch="([^"]+)"/g, 'href="/journey#ch-$1"')
  .replace(/href="#([a-z0-9-]+)"/g, (m, k) => (R[k] ? `href="${R[k]}"` : m));

/* ---------- layout ---------- */
const ICON_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

function layout({ id, title, desc, urlPath, body, ld = [], ogImage = '/og.jpg', type = 'website', noindex = false }) {
  const sec = SECTION[id] || id;
  const full = id === 'home' ? title : `${title} · Md Ali Razin`;
  const canonical = SITE + (urlPath === '/' ? '/' : urlPath);
  const navLinks = PILL.map(([h, t]) => `<a class="nl${h === sec ? ' on' : ''}" href="${R[h]}"${h === sec ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const sheetLinks = NAV.map(([h, t]) => `<a href="${R[h]}">${t}</a>`).join('') + `<a href="/contact">Contact</a>`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="author" content="Md Ali Razin">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Md Ali Razin">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage.startsWith('http') ? ogImage : SITE + ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(full)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${ogImage.startsWith('http') ? ogImage : SITE + ogImage}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#f2f2f2" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)">
<script>try{var t=localStorage.getItem('ar-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/site.css">
${id === 'home' ? '<link rel="preload" as="image" href="/assets/img/hero-photo.webp" media="(min-width:641px)"><link rel="preload" as="image" href="/assets/img/hero-photo-m.webp" media="(max-width:640px)">' : ''}
${jsonld(ld)}
</head>
<body>
<a class="skip" href="#app">Skip to content</a>
<header class="top" id="top">
  <nav class="pillnav" aria-label="Main"><a class="mark" href="/">Ali Razin<b>.</b></a>${navLinks}<a class="nl" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a><a class="nl cta" href="/contact">Get in touch</a><button class="ib" id="theme" type="button" aria-label="Switch theme"></button><button class="ib menu-btn" id="menuBtn" type="button" aria-label="Open menu">${ICON_MENU}</button></nav>
</header>
<div class="sheet" id="sheet" aria-hidden="true">
  <div class="hbar"><a class="mark" href="/">Ali Razin<b>.</b></a><button class="ib" id="closeSheet" type="button" style="margin-left:auto" aria-label="Close menu">${ICON_X}</button></div>
  <nav>${sheetLinks}</nav>
  <div style="margin-top:auto;padding-top:24px" class="small muted">${EMAIL}</div>
</div>
<main id="app">
${body}
</main>
<footer>
  <div class="wrap fgrid">
    <div>
      <a class="mark" href="/">Ali Razin<b>.</b></a>
      <p class="small muted" style="margin:12px 0 0;max-width:300px">Entrepreneur, marketing strategist and business builder from Bangladesh. Co-Founder &amp; COO of Entire.</p>
    </div>
    <div><h4>Explore</h4><a href="/journey">Journey</a><a href="/ventures">Ventures</a><a href="/blogs">Blogs</a><a href="/media">Media</a><a href="/about">About</a></div>
    <div><h4>Ventures</h4><a href="/ventures/entire">Entire</a><a href="/ventures/ki-business-korbo">Ki Business Korbo · soon</a><a href="/ventures/bot-engineers">BOT Engineers</a><a href="/ventures/atension">ATENSION</a><a href="/ventures/foodius">Foodius</a><a href="/ventures/freedom-to-fail">Freedom to Fail</a><a href="/ventures/opsfly">OpsFly · advisory</a></div>
    <div><h4>Contact</h4><a href="/contact">Email</a><a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a><a href="/privacy">Privacy</a></div>
  </div>
  <div class="wrap small muted" style="margin-top:40px">© ${new Date().getFullYear()} Md Ali Razin · alirazin.me</div>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="/assets/js/site.js" defer></script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`;
}

/* ---------- optional Sanity CMS ---------- */
const VENTURE_REL = (v) => v === 'entire' ? { company: 'entire' } : v === 'bot-engineers' ? { company: 'bot' } : ['foodius', 'freedom-to-fail', 'ki-business'].includes(v) ? { project: v } : {};
async function sanity(query) {
  const pid = process.env.SANITY_PROJECT_ID; const ds = process.env.SANITY_DATASET || 'production';
  const url = `https://${pid}.apicdn.sanity.io/v2024-01-01/data/query/${ds}?query=${encodeURIComponent(query)}`;
  const res = await fetch(url); if (!res.ok) throw new Error('Sanity ' + res.status);
  return (await res.json()).result || [];
}
async function loadCMS() {
  if (!process.env.SANITY_PROJECT_ID) { console.log('• Sanity not configured, using local content'); return []; }
  try {
    const [posts, media] = await Promise.all([
      sanity(`*[_type=="post" && defined(slug.current) && !(_id in path("drafts.**"))]|order(publishedAt desc){title,"slug":slug.current,category,excerpt,publishedAt,featured,body[]{...,_type=="image"=>{...,"url":asset->url}},venture,chapter,seoDescription,"cover":coverImage.asset->url}`),
      sanity(`*[_type=="mediaItem" && !(_id in path("drafts.**"))]|order(date desc){title,publication,date,url,type,category,description,quote,"imgUrl":image.asset->url}`)
    ]);
    const local = views.getNotes();
    const titles = new Set(posts.map((p) => p.title.trim().toLowerCase()));
    const mapped = posts.map((p) => ({ t: p.title, c: p.category || 'Entrepreneurship', slug: p.slug, date: p.publishedAt, excerpt: p.excerpt, cover: p.cover, featured: !!p.featured, body: p.body || [], seo: p.seoDescription, rel: { ...VENTURE_REL(p.venture), chapter: p.chapter || undefined } }));
    const featured = mapped.filter((p) => p.featured);
    const rest = mapped.filter((p) => !p.featured);
    views.setNotes([...featured, ...rest, ...local.filter((n) => !titles.has(n.t.trim().toLowerCase()))]);
    const urls = new Set(views.getMedia().map((m) => m.url));
    const extra = media.filter((m) => !urls.has(m.url)).map((m) => ({ type: m.type || 'About me', cat: m.category || 'National media', pub: m.publication, title: m.title, date: m.date ? fmtDate(m.date) : '', url: m.url, desc: m.description || '', quote: m.quote, imgUrl: m.imgUrl }));
    views.setMedia([...extra, ...views.getMedia()]);
    console.log(`• Sanity: ${posts.length} posts, ${media.length} media items`);
    return mapped;
  } catch (e) { console.warn('! Sanity fetch failed, using local content:', e.message); return []; }
}

/* ---------- blog post page ---------- */
function postPage(p) {
  const r = p.rel || {};
  const relLinks = [r.company && ['Company', r.company === 'bot' ? 'bot-engineers' : r.company], r.project && ['Venture', r.project], r.chapter && ['Journey chapter', 'journey']].filter(Boolean);
  const chap = r.chapter && chapters.find((c) => c.id === r.chapter);
  const body = `<article class="wrap article fade" style="padding-top:clamp(48px,7vw,88px);padding-bottom:clamp(56px,8vw,96px)">
  <div class="crumb"><a href="/">Home</a> / <a href="/blogs">Blogs</a></div>
  <div class="chips" style="margin-bottom:14px"><span class="pill">${esc(p.c)}</span>${p.date ? `<span class="pill out">${fmtDate(p.date)}</span>` : ''}</div>
  <h1 class="d-lg">${esc(p.t)}</h1>
  ${p.excerpt ? `<p class="lead">${esc(p.excerpt)}</p>` : ''}
  ${p.cover ? `<figure class="shot wide" style="margin:32px 0"><img src="${esc(p.cover)}?w=1600&auto=format" alt="" decoding="async"></figure>` : ''}
  <div class="prose" style="margin-top:28px">${toHTML(p.body)}</div>
  ${relLinks.length ? `<div class="rows" style="margin-top:40px">${relLinks.map(([k, v]) => `<a href="${v === 'journey' ? '/journey#ch-' + r.chapter : R[v] || '/ventures'}"><div><div class="t">${v === 'journey' ? esc(chap ? chap.title : 'Journey') : esc(TITLES[v] || v)}</div><div class="m">${k}</div></div><span class="go">${views.I.arrow}</span></a>`).join('')}</div>` : ''}
  <div class="btns"><a class="btn s" href="/blogs">All blogs</a><a class="btn p" href="/contact">Get in touch</a></div>
</article>`;
  return layout({
    id: 'blogs', title: p.t, desc: p.seo || p.excerpt || META.blogs[1], urlPath: '/blogs/' + p.slug, body, type: 'article', ogImage: p.cover ? p.cover + '?w=1200&h=630&fit=crop&auto=format' : '/og.jpg',
    ld: [{ '@type': 'BlogPosting', headline: p.t, datePublished: p.date, author: { '@id': SITE + '/#person' }, mainEntityOfPage: SITE + '/blogs/' + p.slug, image: p.cover || SITE + '/og.jpg' }, PERSON, crumbs('blogs', { name: p.t, path: '/blogs/' + p.slug })]
  });
}

/* ---------- build ---------- */
function write(file, html) { const f = path.join(OUT, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); }
function copyDir(src, dst) { fs.mkdirSync(dst, { recursive: true }); for (const e of fs.readdirSync(src, { withFileTypes: true })) { const s = path.join(src, e.name), d = path.join(dst, e.name); e.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d); } }

const posts = await loadCMS();
fs.rmSync(OUT, { recursive: true, force: true });
copyDir('public', OUT);

const pages = ['home', 'journey', 'ventures', 'entire', 'bot-engineers', 'opsfly', 'atension', 'foodius', 'freedom-to-fail', 'ki-business', 'blogs', 'media', 'about', 'contact', 'privacy'];
const urls = [];
for (const id of pages) {
  const [title, desc] = META[id];
  const ld = id === 'home' ? [{ '@type': 'WebSite', '@id': SITE + '/#website', url: SITE, name: 'Md Ali Razin', publisher: { '@id': SITE + '/#person' } }, PERSON]
    : id === 'about' ? [{ '@type': 'ProfilePage', mainEntity: { '@id': SITE + '/#person' } }, PERSON, crumbs(id)]
    : id === 'entire' ? [ENTIRE_ORG, PERSON, crumbs(id)]
    : [PERSON, crumbs(id)];
  const file = id === 'home' ? 'index.html' : R[id].slice(1) + '.html';
  write(file, layout({ id, title, desc, urlPath: R[id], body: fixLinks(V[id]()), ld }));
  urls.push(R[id]);
}
for (const p of posts) { write(`blogs/${p.slug}.html`, fixLinks(postPage(p))); urls.push('/blogs/' + p.slug); }
write('404.html', layout({ id: '404', title: 'Page not found', desc: 'This page doesn’t exist.', urlPath: '/404', body: fixLinks(notFound()), noindex: true }));

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u === '/' ? '/' : u}</loc><lastmod>${NOW}</lastmod><priority>${u === '/' ? '1.0' : u.split('/').length > 2 ? '0.7' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`✓ Built ${urls.length} pages into ./${OUT}`);
