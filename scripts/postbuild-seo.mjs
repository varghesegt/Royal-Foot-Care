import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SITE_INFO,
  HERO_SLIDES,
  SERVICES_DATA,
  BENEFITS_DATA,
  INDIVIDUAL_PLANS,
  VALUE_PACKAGES,
  TESTIMONIALS_DATA,
  CONDITIONS_SUPPORTED,
  TRICHY_AREAS_SERVED,
  FAQ_DATA,
  ROUTE_SEO_CONFIG,
  getWhatsAppUrl,
} from '../src/data/siteData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const buildDir = path.join(rootDir, 'build');
const indexPath = path.join(buildDir, 'index.html');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildStaticBodyHtml(routePath, routeMeta) {
  const leadHeading =
    routePath === '/'
      ? HERO_SLIDES[0].title
      : routeMeta.breadcrumbName === 'Services'
        ? 'Foot Reflexology, Massage & Pedicure Services in Trichy'
        : routeMeta.breadcrumbName === 'Pricing & Packages'
          ? 'Foot Reflexology & Pedicure Price List in Trichy'
          : routeMeta.breadcrumbName === 'Contact & Booking'
            ? 'Book Foot Reflexology in Melapudur, Trichy'
            : `${routeMeta.breadcrumbName} — ${SITE_INFO.brandName} Trichy`;

  return `<div class="min-h-screen bg-[#07090d] text-slate-100 font-sans">
  <header class="border-b border-white/10 px-6 py-4 max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
    <a href="/" class="font-display text-2xl font-bold text-white">${escapeHtml(SITE_INFO.brandName)}</a>
    <nav aria-label="Primary Navigation" class="flex flex-wrap gap-5 text-sm text-slate-200">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/services">Services</a>
      <a href="/benefits">Benefits</a>
      <a href="/pricing">Pricing</a>
      <a href="/testimonials">Reviews</a>
      <a href="/faq">FAQ</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>
  <main id="main-content" class="max-w-7xl mx-auto px-6 py-14 space-y-16">
    <section id="home">
      <p class="text-xs uppercase tracking-widest text-gold-300">${escapeHtml(HERO_SLIDES[0].eyebrow)}</p>
      <h1 class="font-display text-4xl sm:text-6xl font-bold text-white mt-2 mb-4">${escapeHtml(leadHeading)}</h1>
      <p class="text-lg text-slate-300 max-w-3xl mb-6">${escapeHtml(routeMeta.description)}</p>
      <p><a href="${escapeHtml(getWhatsAppUrl('Hi Royal Foot Care! I would like to book a session in Trichy.'))}" class="text-teal-300 font-semibold">Book Session via WhatsApp (${escapeHtml(SITE_INFO.phoneDisplay)})</a></p>
    </section>
    <section id="about">
      <h2 class="font-display text-3xl font-bold text-white mb-3">About Royal Foot Care, Melapudur, Trichy</h2>
      <p class="text-slate-300">Certified female and male reflexology therapists offering therapeutic foot reflexology, pain relief massage, and hygienic botanical pedicures at ${escapeHtml(SITE_INFO.fullAddress)}.</p>
    </section>
    <section id="services">
      <h2 class="font-display text-3xl font-bold text-white mb-4">Our Signature Reflexology &amp; Spa Services in Trichy</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        ${SERVICES_DATA.map(
          (s) =>
            `<article><h3>${escapeHtml(s.title)} (${escapeHtml(s.duration)})</h3><p>${escapeHtml(s.description)}</p></article>`
        ).join('\n        ')}
      </div>
    </section>
    <section id="benefits">
      <h2 class="font-display text-3xl font-bold text-white mb-4">Benefits of Foot Reflexology</h2>
      <ul class="grid sm:grid-cols-3 gap-4">
        ${BENEFITS_DATA.map((b) => `<li><strong>${escapeHtml(b.title)}:</strong> ${escapeHtml(b.desc)}</li>`).join('\n        ')}
      </ul>
    </section>
    <section id="pricing">
      <h2 class="font-display text-3xl font-bold text-white mb-4">Foot Reflexology &amp; Pedicure Prices in Trichy</h2>
      <ul class="space-y-2">
        ${INDIVIDUAL_PLANS.map((p) => `<li>${escapeHtml(p.title)} (${escapeHtml(p.duration)}) — ${escapeHtml(p.price)}</li>`).join('\n        ')}
        ${VALUE_PACKAGES.map((pkg) => `<li>${escapeHtml(pkg.title)} Package (${escapeHtml(pkg.duration)}, Valid ${escapeHtml(pkg.validity)}) — ${escapeHtml(pkg.price)}</li>`).join('\n        ')}
      </ul>
    </section>
    <section id="testimonials">
      <h2 class="font-display text-3xl font-bold text-white mb-4">4.9/5 Google Reviews (${escapeHtml(SITE_INFO.happyClients)} Happy Clients)</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${TESTIMONIALS_DATA.map((t) => `<article><p>"${escapeHtml(t.feedback)}"</p><h3>${escapeHtml(t.name)}</h3></article>`).join('\n        ')}
      </div>
    </section>
    <section id="trichy-guide">
      <h2 class="font-display text-3xl font-bold text-white mb-4">Serving All Neighborhoods Across Tiruchirappalli (Trichy)</h2>
      <ul class="space-y-1">
        ${CONDITIONS_SUPPORTED.map((c) => `<li><strong>${escapeHtml(c.title)}:</strong> ${escapeHtml(c.detail)}</li>`).join('\n        ')}
      </ul>
      <ul class="mt-4 space-y-1">
        ${TRICHY_AREAS_SERVED.map((a) => `<li>${escapeHtml(a.area)} — ${escapeHtml(a.note)}</li>`).join('\n        ')}
      </ul>
    </section>
    <section id="faq">
      <h2 class="font-display text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
      <dl class="space-y-3">
        ${FAQ_DATA.map((f) => `<dt class="font-semibold text-white">${escapeHtml(f.question)}</dt><dd class="text-slate-300">${escapeHtml(f.answer)}</dd>`).join('\n        ')}
      </dl>
    </section>
    <section id="contact">
      <h2 class="font-display text-3xl font-bold text-white mb-3">Visit Royal Foot Care in Melapudur, Trichy</h2>
      <p>${escapeHtml(SITE_INFO.fullAddress)} | ${escapeHtml(SITE_INFO.hours)} | <a href="${escapeHtml(SITE_INFO.phoneHref)}">${escapeHtml(SITE_INFO.phoneDisplay)}</a></p>
    </section>
  </main>
</div>`;
}

function replaceTagMeta(html, routePath, routeMeta) {
  let out = html;
  const safeTitle = escapeHtml(routeMeta.title);
  const safeDesc = escapeHtml(routeMeta.description);
  const safeCanonical = escapeHtml(routeMeta.canonical);

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  out = out.replace(
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="title" content="${safeTitle}" />`
  );
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );

  if (routePath !== '/') {
    const breadcrumbReplacement = JSON.stringify(
      {
        '@type': 'BreadcrumbList',
        '@id': `${routeMeta.canonical}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://royalfootcare.in/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: routeMeta.breadcrumbName,
            item: routeMeta.canonical,
          },
        ],
      },
      null,
      2
    );

    out = out.replace(
      /\{\s*"@type":\s*"BreadcrumbList"[\s\S]*?\]\s*\}/,
      breadcrumbReplacement
    );
  }

  const prerenderedBody = buildStaticBodyHtml(routePath, routeMeta);
  out = out.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${prerenderedBody}</div>`
  );

  return out;
}

if (!fs.existsSync(indexPath)) {
  throw new Error(`Missing build output at ${indexPath}`);
}

const templateHtml = fs.readFileSync(indexPath, 'utf8');

for (const [routePath, routeMeta] of Object.entries(ROUTE_SEO_CONFIG)) {
  const html = replaceTagMeta(templateHtml, routePath, routeMeta);
  if (routePath === '/') {
    fs.writeFileSync(indexPath, html, 'utf8');
  } else {
    const subDir = path.join(buildDir, routePath.replace(/^\//, ''));
    fs.mkdirSync(subDir, { recursive: true });
    fs.writeFileSync(path.join(subDir, 'index.html'), html, 'utf8');
  }
}

console.log(
  `[postbuild-seo] Pre-rendered ${Object.keys(ROUTE_SEO_CONFIG).length} SEO routes into build/`
);
