// Static entry points for client-side routes.
// The host serves a real 404 for unknown paths, so every route needs its own
// folder + index.html; the SPA then reads location.pathname and renders the page.
//
// Multilingual SEO: the home page is also published under /ru/, /vi/, /hi/,
// /pt/ and /zh/. Each locale file carries translated <title>, description, OG
// tags, a self-referencing canonical and the full hreflang cluster, so search
// engines and social crawlers see the right language without executing JS.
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

// Keep in sync with HOME_SEO in src/main.jsx.
const HOME_SEO = {
  en: {
    ogLocale: "en_US",
    title:
      "Fujian Xiahua Sanitary Ware Co., Ltd. | Faucet Handle & Sanitary Accessories OEM/ODM Manufacturer",
    desc: "Fujian Xiahua Sanitary Ware Co., Ltd. is a leading factory manufacturing ABS faucet handles, shower sliders, and bathroom hardware accessories in Nan'an, China. Professional OEM/ODM exporter serving Southeast Asia, South America, and Middle East.",
  },
  ru: {
    ogLocale: "ru_RU",
    title:
      "Fujian Xiahua Sanitary Ware Co., Ltd. | Производитель ABS-ручек для смесителей и душевых аксессуаров OEM/ODM",
    desc: "Fujian Xiahua Sanitary Ware Co., Ltd. — завод в Наньань, Фуцзянь, Китай. ABS-ручки для смесителей, держатели для душа и быстросъёмные гнёзда для душа. OEM/ODM производство более 20 лет, экспорт в Юго-Восточную Азию, Южную Америку и на Ближний Восток.",
  },
  pt: {
    ogLocale: "pt_BR",
    title:
      "Fujian Xiahua Sanitary Ware Co., Ltd. | Fabricante OEM/ODM de alças ABS para torneiras e acessórios de chuveiro",
    desc: "Fabricante em Nan'an, Fujian, China. Alças ABS para torneiras, suportes deslizantes de chuveiro e encaixes de instalação rápida. Produção OEM/ODM há mais de 20 anos, exportação para Sudeste Asiático, América do Sul e Oriente Médio.",
  },
  hi: {
    ogLocale: "hi_IN",
    title:
      "Fujian Xiahua Sanitary Ware Co., Ltd. | ABS फ़ॉसेट हैंडल और शॉवर एक्सेसरीज़ OEM/ODM निर्माता",
    desc: "चीन के नान'आन, फ़ूजियान में स्थित फ़ैक्टरी। ABS फ़ॉसेट हैंडल, शॉवर स्लाइडर ब्रैकेट और क्विक-इंस्टॉल शॉवर सॉकेट। 20+ वर्षों का OEM/ODM निर्माण अनुभव; दक्षिण-पूर्व एशिया, दक्षिण अमेरिका और मध्य पूर्व को निर्यात।",
  },
  vi: {
    ogLocale: "vi_VN",
    title:
      "Fujian Xiahua Sanitary Ware Co., Ltd. | Nhà sản xuất tay gạt sen ABS và phụ kiện phòng tắm OEM/ODM",
    desc: "Nhà máy tại Nam An, Phúc Kiến, Trung Quốc. Tay gạt vòi nước ABS, giá đỡ sen trượt và ổ cắm sen lắp nhanh. Gia công OEM/ODM hơn 20 năm, xuất khẩu sang Đông Nam Á, Nam Mỹ và Trung Đông.",
  },
  zh: {
    ogLocale: "zh_CN",
    title: "福建厦华卫浴有限公司 | ABS 水龙头手柄与花洒配件 OEM/ODM 制造商",
    desc: "位于中国福建南安的工厂，生产 ABS 水龙头手柄、花洒滑座、快装花洒插座，20+ 年 OEM/ODM 经验，产品出口东南亚、南美与中东。",
  },
};

const LOCALES = ["en", "ru", "vi", "hi", "pt", "zh"];
const homeUrl = (code) => (code === "en" ? `${SITE}/` : `${SITE}/${code}/`);

function hreflangBlock(alternates) {
  return alternates
    .map((a) => `    <link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`)
    .join("\n");
}

const homeAlternates = [
  ...LOCALES.map((c) => ({ hreflang: c, href: homeUrl(c) })),
  { hreflang: "x-default", href: `${SITE}/` },
];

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

// 1) English home: keep the copy but add the hreflang cluster.
writeFileSync(
  entry,
  baseHtml.replace(
    /<link rel="canonical" href="([^"]*)" \/>/,
    (m, href) => `<link rel="canonical" href="${href}" />\n${hreflangBlock(homeAlternates)}`
  ),
  "utf8"
);
console.log("postbuild: hreflang -> / (en)");

// 2) Locale home entries: /ru/, /vi/, /hi/, /pt/, /zh/
for (const code of LOCALES.filter((c) => c !== "en")) {
  const s = HOME_SEO[code];
  const html = withHead(baseHtml, {
    lang: code,
    title: s.title,
    desc: s.desc,
    url: homeUrl(code),
    ogLocale: s.ogLocale,
    alternates: homeAlternates,
  });
  const dir = join(dist, code);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html, "utf8");
  console.log("postbuild: locale entry ->", `${code}/`);
}

// 3) Inner pages (English only for now): own canonical / title / description.
const PAGES = {
  "products/abs-faucet-handles": {
    title: "ABS Faucet Handle Manufacturer — OEM/ODM | Xiahua Sanitary",
    desc: "ABS faucet handle manufacturer in Nan’an, China. Patented XH-ABS-101 / XH-ABS-102 lever handles, chrome, matte black and gunmetal finishes, MOQ 5,000 pcs, 24-hour CAD drawings.",
  },
  "blog/abs-vs-brass-faucet-handles": {
    title: "ABS vs Brass Faucet Handles: A B2B Buyer’s Guide (2026)",
    desc: "Material, plating, weight, tooling and landed-cost comparison of ABS and brass faucet handles for importers, distributors and OEM sanitary brands.",
  },
};

const CONTACT_ALIASES = ["contact", "contact-us", "inquiry", "rfq"];

for (const [route, meta] of Object.entries(PAGES)) {
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  const url = `${SITE}/${route}/`;
  const html = withHead(baseHtml, {
    lang: "en",
    title: meta.title,
    desc: meta.desc,
    url,
    ogLocale: "en_US",
    alternates: [
      { hreflang: "en", href: url },
      { hreflang: "x-default", href: url },
    ],
  });
  writeFileSync(join(dir, "index.html"), html, "utf8");
  console.log("postbuild: entry ->", route + "/");
}

// Contact aliases are shortcut URLs: the app sees the pathname (CONTACT_ALIASES
// in src/main.jsx) and replaces it with /#contact, so each alias only needs its
// own entry file for the host to answer 200 instead of 404.
for (const route of CONTACT_ALIASES) {
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  copyFileSync(join(dist, "index.html"), join(dir, "index.html"));
  console.log("postbuild: entry ->", route + "/");
}
