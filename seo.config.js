// Single source for SEO/AEO: per-route head tags, JSON-LD, prerendered body, sitemap.
// Used only at build time by the seo-prerender plugin in vite.config.js.
import { INTRO, PROJECTS, EXPERIENCE } from './src/constants/index.js';

export const SITE = 'https://s2.io';
const PERSON_ID = `${SITE}/#person`;
const WEBSITE_ID = `${SITE}/#website`;
const TODAY = new Date().toISOString().slice(0, 10);

// Same person, every profile. Keep in sync with the Footer and InteractiveTerminal socials.
const SAME_AS = [
  'https://github.com/Anonymous1846',
  'https://github.com/sharathsunil',
  'https://www.linkedin.com/in/sharath-sunil-s2io/',
  'https://linkedin.com/in/sharathsunil',
  'https://x.com/whoknows2546',
];

const SKILLS = {
  'Application security': ['Web application security', 'API security', 'GraphQL security', 'Authorization testing (IDOR/BOLA)', 'Secure code review', 'OWASP Top 10 and ASVS', 'Burp Suite', 'Postman'],
  'Security engineering': ['SIEM and SOAR automation', 'Threat intelligence and CVE triage', 'Vulnerability assessment and VAPT', 'Nmap', 'Nessus', 'Kali Linux', 'Attack path analysis', 'Elasticsearch', 'Kafka'],
  'Software engineering': ['Java', 'Spring Boot', 'Python', 'JavaScript', 'React', 'Linux', 'Docker', 'C++'],
};
const KNOWS_ABOUT = Object.values(SKILLS).flat();

export const ROUTES = [
  {
    path: '/',
    title: 'Sharath Sunil | Cybersecurity & Software Engineer',
    description: 'Sharath Sunil, cybersecurity engineer, OSINT researcher and full-stack developer. Security engineering, open-source security tools, projects and skills.',
    changefreq: 'monthly', priority: '1.0',
    nav: 'Home',
  },
  {
    path: '/about',
    title: 'Sharath Sunil | About',
    description: 'About Sharath Sunil: Java Spring engineer focused on cybersecurity, secure application design and continuous learning.',
    changefreq: 'monthly', priority: '0.8', nav: 'About',
  },
  {
    path: '/experience',
    title: 'Sharath Sunil | Work Experience',
    description: 'Work experience of Sharath Sunil: backend security engineering at Amrita Vishwa Vidyapeetham, penetration testing and VAPT automation at Ernst & Young.',
    changefreq: 'monthly', priority: '0.8', nav: 'Experience',
  },
  {
    path: '/projects',
    title: 'Sharath Sunil | Projects',
    description: 'Projects by Sharath Sunil: Optimus attack path analysis platform, ShockWave GraphQL API security testing framework, JVM Observatory runtime profiler and a threat intelligence platform.',
    changefreq: 'monthly', priority: '0.9', nav: 'Projects',
  },
  {
    path: '/skills',
    title: 'Sharath Sunil | Skills',
    description: 'Application security skills of Sharath Sunil: web, API and GraphQL security testing, authorization (IDOR/BOLA) testing, secure code review, OWASP ASVS, SIEM and SOAR, threat intelligence, Java and Spring Boot.',
    changefreq: 'monthly', priority: '0.7', nav: 'Skills',
  },
  {
    path: '/contact',
    title: 'Sharath Sunil | Contact',
    description: 'Contact Sharath Sunil for cybersecurity, software engineering or research collaboration.',
    changefreq: 'yearly', priority: '0.6', nav: 'Contact',
  },
  {
    path: '/404',
    title: '404 | Not Found',
    description: 'This page could not be found on s2.io.',
    noindex: true, nav: null,
  },
];

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const urlFor = (r) => (r.path === '/' ? `${SITE}/` : `${SITE}${r.path}`);

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Sharath Sunil',
  url: `${SITE}/`,
  image: `${SITE}/sharath-profile.jpeg`,
  description: 'Cybersecurity enthusiast, OSINT researcher and full-stack developer.',
  jobTitle: 'Backend Security Engineer',
  worksFor: [{ '@type': 'Organization', name: 'Innspark, Centre for Artificial Intelligence and Internet Studies, Amrita Vishwa Vidyapeetham' }],
  alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Amrita Vishwa Vidyapeetham' }],
  knowsAbout: KNOWS_ABOUT,
  sameAs: SAME_AS,
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE}/`,
  name: 'Sharath Sunil | Portfolio',
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
};

const projectsItemList = {
  '@type': 'ItemList',
  name: 'Projects by Sharath Sunil',
  numberOfItems: PROJECTS.length,
  itemListElement: PROJECTS.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'SoftwareSourceCode',
      name: p.title,
      url: p.url,
      author: { '@id': PERSON_ID },
      keywords: p.tech.join(', '),
      description: p.description.trim().replace(/\s+/g, ' ').slice(0, 300),
    },
  })),
};

function jsonLd(r) {
  const page = {
    '@type': r.path === '/' ? 'ProfilePage' : 'WebPage',
    '@id': `${urlFor(r)}#webpage`,
    url: urlFor(r),
    name: r.title,
    description: r.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
  };
  const graph = [person, website, page];
  if (r.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: r.nav, item: urlFor(r) },
      ],
    });
  }
  if (r.path === '/projects') graph.push(projectsItemList);
  // Escape "<" so no content can close the script tag early.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function headTags(r) {
  const robots = r.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';
  const tags = [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${esc(urlFor(r))}" />`,
    `<meta property="og:site_name" content="Sharath Sunil" />`,
    `<meta property="og:type" content="${r.path === '/' ? 'profile' : 'website'}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:url" content="${esc(urlFor(r))}" />`,
    `<meta property="og:image" content="${SITE}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
    `<meta name="twitter:image" content="${SITE}/og-image.png" />`,
  ];
  if (!r.noindex) tags.push(`<script type="application/ld+json">${jsonLd(r)}</script>`);
  return tags;
}

const socials = [
  ['GitHub', 'https://github.com/sharathsunil'],
  ['GitHub (projects)', 'https://github.com/Anonymous1846'],
  ['LinkedIn', 'https://www.linkedin.com/in/sharath-sunil-s2io/'],
  ['X', 'https://x.com/whoknows2546'],
];

const nav = () =>
  `<nav aria-label="Site"><ul>${ROUTES.filter((r) => r.nav)
    .map((r) => `<li><a href="${r.path}">${esc(r.nav)}</a></li>`)
    .join('')}</ul></nav>`;

const footer = () =>
  `<footer><p>Sharath Sunil, cybersecurity engineer and full-stack developer.</p><ul>${socials
    .map(([name, href]) => `<li><a rel="me" href="${href}">${esc(name)}</a></li>`)
    .join('')}</ul><p><a href="mailto:sharath2546@gmail.com">sharath2546@gmail.com</a></p></footer>`;

const introBlock = () =>
  `<section><h2>About</h2><p>${esc(INTRO.about_me)}</p><p>${esc(INTRO.continuous_learning)}</p></section>`;

const projectList = () =>
  PROJECTS.map(
      (p) =>
        `<article><h3><a href="${esc(p.url)}" rel="noopener">${esc(p.title)}</a></h3>` +
        `<p>${esc(p.description.trim().replace(/\s+/g, ' '))}</p>` +
        `<p>Technologies: ${esc(p.tech.join(', '))}</p></article>`
    )
    .join('');

const bodies = {
  '/': () =>
    `<main><h1>Sharath Sunil</h1><p>Cybersecurity | Software Engineer | Human Being</p>${introBlock()}</main>`,
  '/about': () =>
    `<main><h1>About Sharath Sunil</h1>${introBlock()}</main>`,
  '/experience': () =>
    `<main><h1>Work Experience</h1>${EXPERIENCE.map(
      (e) =>
        `<article><h2>${esc(e.role)}, ${esc(e.title)}</h2><p>${esc(e.date)}</p><p>${esc(e.summary)}</p>` +
        `<ul>${e.description.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` +
        `<p>Technologies: ${esc(e.tech.join(', '))}</p></article>`
    ).join('')}</main>`,
  '/projects': () =>
    `<main><h1>Projects</h1>${projectList()}</main>`,
  '/skills': () =>
    `<main><h1>Skills</h1>${Object.entries(SKILLS)
      .map(([cat, items]) => `<section><h2>${esc(cat)}</h2><ul>${items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></section>`)
      .join('')}</main>`,
  '/contact': () =>
    `<main><h1>Contact Sharath Sunil</h1><p>For cybersecurity, software engineering or research collaboration, use the contact form or email <a href="mailto:sharath2546@gmail.com">sharath2546@gmail.com</a>.</p></main>`,
  '/404': () =>
    `<main><h1>404: Page not found</h1><p>The page you requested does not exist. <a href="/">Go to the home page</a>.</p></main>`,
};

// Body HTML is replaced by React on load; crawlers and AI bots read it without running JS.
function bodyFor(r) {
  return `${bodies[r.path]()}${nav()}${footer()}`;
}

export function renderPage(template, r) {
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace('<div id="root"></div>', `<div id="root">${bodyFor(r)}</div>`);
  return html.replace('</head>', `    ${headTags(r).join('\n    ')}\n  </head>`);
}

export function sitemapXml() {
  const entries = ROUTES.filter((r) => !r.noindex)
    .map(
      (r) =>
        `  <url><loc>${urlFor(r)}</loc><lastmod>${TODAY}</lastmod>` +
        `<changefreq>${r.changefreq}</changefreq><priority>${r.priority}</priority></url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}
