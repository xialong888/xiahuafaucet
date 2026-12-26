import React from 'react';
import { CheckCircle2, Ruler, Package, Award, Clock } from 'lucide-react';
import PageShell from './PageShell';
import RfqBlock from '../components/RfqBlock';
import useSeo from '../lib/useSeo';
import { BRAND } from '../lib/site';
import SEO from './copy/seo.json';

const STAT_ICONS = [Ruler, Package, Award, Clock];

// Shared layout for the secondary product pages (shower sliders, quick-install socket).
export default function ProductLinePage({ lang = 'en', route, copy, seoKey, model, heroImage, gallery }) {
  const s = copy[lang] || copy.en;
  const meta = SEO[seoKey][lang] || SEO[seoKey].en;
  const url = `${BRAND.siteUrl}/${lang === 'en' ? '' : `${lang}/`}${route}/`;

  useSeo({
    title: meta.title,
    description: meta.desc,
    keywords: meta.kw,
    canonical: url,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: s.h1,
      description: meta.desc,
      brand: { '@type': 'Brand', name: 'Xiahua Sanitary' },
      manufacturer: { '@type': 'Organization', name: BRAND.legalName },
      image: [`${BRAND.siteUrl}${heroImage}`],
      offers: {
        '@type': 'Offer',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url,
      },
    },
  });

  return (
    <PageShell crumb={s.crumb} lang={lang}>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <img
            src={heroImage}
            alt={s.imgAlt}
            width="720"
            height="720"
            className="w-full rounded-2xl border border-slate-200 object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-blue-800">{s.eyebrow}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl text-balance">
            {String(s.h1).split(/(XH-[A-Z0-9-]+)/).map((part, i) =>
              part.startsWith('XH-') ? (
                <span key={i} className="whitespace-nowrap">{part}</span>
              ) : (
                part
              )
            )}
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">{s.intro}</p>

          <ul className="mt-5 space-y-2 text-sm text-slate-700">
            {s.bullets.map((x) => (
              <li key={x} className="flex items-start gap-2">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                <span>{x}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
            {s.stats.map(([label, value], i) => {
              const Icon = STAT_ICONS[i] || Ruler;
              return (
                <div key={label} className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <Icon size={16} className="mx-auto text-blue-800" />
                  <p className="mt-1 font-bold text-slate-500">{label}</p>
                  <p className="font-extrabold text-slate-900">{value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-extrabold text-slate-900">{s.specsTitle}</h2>
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <tbody>
              {s.specs.map(([k, v], i) => (
                <tr key={k} className={i % 2 ? 'bg-slate-50' : ''}>
                  <th className="w-28 px-3 py-3 align-top text-[13px] font-bold text-slate-700 sm:w-48 sm:px-4 sm:text-sm">{k}</th>
                  <td className="break-words px-3 py-3 text-slate-600 sm:px-4">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-500">{s.specsNote}</p>
      </section>

      <section className="mt-12 grid gap-4 sm:grid-cols-3">
        {gallery.map((src, i) => (
          <figure key={src} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <img
              src={src}
              alt={s.gallery[i] ? s.gallery[i][1] : s.imgAlt}
              width="480"
              height="480"
              decoding="async"
              className="h-64 w-full object-cover"
            />
            <figcaption className="px-4 py-3 text-xs font-bold text-slate-700">
              {s.gallery[i] ? s.gallery[i][0] : ''}
            </figcaption>
          </figure>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-extrabold text-slate-900">{s.faqTitle}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {s.faqs.map(([q, a]) => (
              <details key={q} className="rounded-xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer text-sm font-bold text-slate-800">{q}</summary>
                <p className="mt-2 text-sm leading-6 text-slate-600">{a}</p>
              </details>
            ))}
        </div>
        <div className="mx-auto mt-10 w-full max-w-3xl">
          <RfqBlock model={model} intent="product" lang={lang} />
        </div>
      </section>
    </PageShell>
  );
}
