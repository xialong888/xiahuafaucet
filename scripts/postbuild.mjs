// Static entry points for client-side routes.
// The host serves a real 404 for unknown paths, so every route needs its own
// folder + index.html; the SPA then reads location.pathname and renders the page.
//
// Multilingual SEO: the home page and the two inner pages are published under
// /ru/, /vi/, /hi/, /pt/ and /zh/ as well. Every locale file carries a translated
// <title>, description, OG tags, a self-referencing canonical and the full
// hreflang cluster, so search engines and social crawlers see the right language
// without executing JS.
import { copyFileSync, mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dist = join(process.cwd(), "dist");
const entry = join(dist, "index.html");

const SITE = "https://www.xiahuafaucet.com";

if (!existsSync(entry)) {
  console.error("postbuild: dist/index.html missing");
  process.exit(1);
}

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Translated titles/descriptions live in one JSON file shared with the React
// pages (src/pages/copy/seo.json) so the static head and the client-side
// useSeo() call never drift apart.
const SEO = JSON.parse(readFileSync(join(process.cwd(), "src/pages/copy/seo.json"), "utf8"));

const LOCALES = ["en", "ru", "vi", "hi", "pt", "zh"];
const OG_LOCALE = {
  en: "en_US",
  ru: "ru_RU",
  pt: "pt_BR",
  hi: "hi_IN",
  vi: "vi_VN",
  zh: "zh_CN",
};

// Keep in sync with HOME_SEO in src/main.jsx.
const HOME_SEO = {
  en: {
    title:
      "Fujian Xiahua Sanitary Ware Co., Ltd. | Faucet Handle & Sanitary Accessories OEM/ODM Manufacturer",
    desc: "Fujian Xiahua Sanitary Ware Co., Ltd. is a leading factory manufacturing ABS faucet handles, shower sliders, and bathroom hardware accessories in Nan'an, China. Professional OEM/ODM exporter serving Southeast Asia, South America, and Middle East.",
  },
  ru: {
    title:
      "Fujian Xiahua Sanitary Ware Co., Ltd. | Производитель ABS-ручек для смесителей и душевых аксессуаров OEM/ODM",
    desc: "Fujian Xiahua Sanitary Ware Co., Ltd. — завод в Наньань, Фуцзянь, Китай. ABS-ручки для смесителей, держатели для душа и быстросъёмные гнёзда для душа. OEM/ODM производство более 20 лет, экспорт в Юго-Восточную Азию, Южную Америку и на Ближний Восток.",
  },
  pt: {
    title:
      "Fujian Xiahua Sanitary Ware Co., Ltd. | Fabricante OEM/ODM de alças ABS para torneiras e acessórios de chuveiro",
    desc: "Fabricante em Nan'an, Fujian, China. Alças ABS para torneiras, suportes deslizantes de chuveiro e encaixes de instalação rápida. Produção OEM/ODM há mais de 20 anos, exportação para Sudeste Asiático, América do Sul e Oriente Médio.",
  },
  hi: {
    title:
      "Fujian Xiahua Sanitary Ware Co., Ltd. | ABS फ़ॉसेट हैंडल और शॉवर एक्सेसरीज़ OEM/ODM निर्माता",
    desc: "चीन के नान'आन, फ़ूजियान में स्थित फ़ैक्टरी। ABS फ़ॉसेट हैंडल, शॉवर स्लाइडर ब्रैकेट और क्विक-इंस्टॉल शॉवर सॉकेट। 20+ वर्षों का OEM/ODM निर्माण अनुभव; दक्षिण-पूर्व एशिया, दक्षिण अमेरिका और मध्य पूर्व को निर्यात।",
  },
  vi: {
    title:
      "Fujian Xiahua Sanitary Ware Co., Ltd. | Nhà sản xuất tay gạt sen ABS và phụ kiện phòng tắm OEM/ODM",
    desc: "Nhà máy tại Nam An, Phúc Kiến, Trung Quốc. Tay gạt vòi nước ABS, giá đỡ sen trượt và ổ cắm sen lắp nhanh. Gia công OEM/ODM hơn 20 năm, xuất khẩu sang Đông Nam Á, Nam Mỹ và Trung Đông.",
  },
  zh: {
    title: "福建厦华卫浴有限公司 | ABS 水龙头手柄与花洒配件 OEM/ODM 制造商",
    desc: "位于中国福建南安的工厂，生产 ABS 水龙头手柄、花洒滑座、快装花洒插座，20+ 年 OEM/ODM 经验，产品出口东南亚、南美与中东。",
  },
};

const urlFor = (route, code) =>
  code === "en" ? `${SITE}/${route ? `${route}/` : ""}` : `${SITE}/${code}/${route ? `${route}/` : ""}`;

function hreflangBlock(alternates) {
  return alternates
    .map((a) => `    <link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`)
    .join("\n");
}

function cluster(route) {
  return [
    ...LOCALES.map((c) => ({ hreflang: c, href: urlFor(route, c) })),
    { hreflang: "x-default", href: urlFor(route, "en") },
  ];
}

// Rewrites the head of a copy of index.html.
function withHead(html, { lang, title, desc, url, ogLocale, alternates }) {
  let out = html;
  out = out.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`);
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  out = out.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${esc(desc)}" />`
  );
  out = out.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />\n${hreflangBlock(alternates)}`
  );
  out = out.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${url}" />`
  );
  out = out.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${esc(title)}" />`
  );
  out = out.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${esc(desc)}" />`
  );
  out = out.replace(
    /<meta property="og:locale" content="[^"]*" \/>/,
    `<meta property="og:locale" content="${ogLocale}" />`
  );
  out = out.replace(
    /<meta name="twitter:url" content="[^"]*" \/>/,
    `<meta name="twitter:url" content="${url}" />`
  );
  out = out.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${esc(title)}" />`
  );
  out = out.replace(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${esc(desc)}" />`
  );
  return out;
}

const baseHtml = readFileSync(entry, "utf8");

// Prerendered #root markup (scripts/prerender.mjs -> ./prerender/*.html).
// Injected when present so crawlers that ignore JS still receive the full page.
// When a fragment is missing (first build before running prerender) the entry
// keeps the empty <div id="root"></div> and the SPA renders it as before.
const PRERENDER_DIR = join(process.cwd(), "prerender");
function injectRoot(html, key) {
  const frag = join(PRERENDER_DIR, `${key}.html`);
  if (!existsSync(frag)) return html;
  const markup = readFileSync(frag, "utf8");
  return html.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
}

// 1) English home: keep the copy but add the hreflang cluster.
writeFileSync(
  entry,
  injectRoot(
    baseHtml.replace(
      /<link rel="canonical" href="([^"]*)" \/>/,
      (m, href) => `<link rel="canonical" href="${href}" />\n${hreflangBlock(cluster(""))}`
    ),
    "home-en"
  ),
  "utf8"
);
console.log("postbuild: hreflang -> / (en)");

// 2) Locale home entries: /ru/, /vi/, /hi/, /pt/, /zh/
for (const code of LOCALES.filter((c) => c !== "en")) {
  const s = HOME_SEO[code];
  const html = injectRoot(
    withHead(baseHtml, {
      lang: code,
      title: s.title,
      desc: s.desc,
      url: urlFor("", code),
      ogLocale: OG_LOCALE[code],
      alternates: cluster(""),
    }),
    `home-${code}`
  );
  const dir = join(dist, code);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html, "utf8");
  console.log("postbuild: locale entry ->", `${code}/`);
}

// 3) Inner pages in all six locales.
//    dist/{locale?}/products/abs-faucet-handles/index.html
//    dist/{locale?}/blog/abs-vs-brass-faucet-handles/index.html
const PAGES = [
  { route: "products/abs-faucet-handles", key: "product" },
  { route: "blog/abs-vs-brass-faucet-handles", key: "blog" },
  { route: "products/shower-sliders", key: "sliders" },
  { route: "products/quick-install-socket", key: "socket" },
];

for (const page of PAGES) {
  for (const code of LOCALES) {
    const meta = SEO[page.key][code] || SEO[page.key].en;
    const html = injectRoot(
      withHead(baseHtml, {
        lang: code,
        title: meta.title,
        desc: meta.desc,
        url: urlFor(page.route, code),
        ogLocale: OG_LOCALE[code],
        alternates: cluster(page.route),
      }),
      `${page.key}-${code}`
    );
    const dir = code === "en" ? join(dist, page.route) : join(dist, code, page.route);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), html, "utf8");
    console.log("postbuild: entry ->", `${code === "en" ? "" : `${code}/`}${page.route}/`);
  }
}

// Contact aliases are shortcut URLs: the app sees the pathname (CONTACT_ALIASES
// in src/main.jsx) and replaces it with /#contact, so each alias only needs its
// own entry file for the host to answer 200 instead of 404.
const CONTACT_ALIASES = ["contact", "contact-us", "inquiry", "rfq"];

for (const route of CONTACT_ALIASES) {
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  copyFileSync(join(dist, "index.html"), join(dir, "index.html"));
  console.log("postbuild: entry ->", route + "/");
}
