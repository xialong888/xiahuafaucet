import React from 'react';
import PageShell from './PageShell';
import RfqBlock from '../components/RfqBlock';
import useSeo from '../lib/useSeo';
import { BRAND } from '../lib/site';
import { BLOG_COPY } from './copy/blog';
import SEO from './copy/seo.json';
import { Check } from 'lucide-react';

const PUBLISHED = '2026-11-25';

const SALT_TEST = {
  en: 'Acetic acid salt spray test \u00b7 24 hours',
  zh: '酸性盐雾测试 \u00b7 24 小时',
  ru: 'Испытание в соляном тумане (уксусная кислота) \u00b7 24 часа',
  pt: 'Teste de névoa salina com ácido acético \u00b7 24 horas',
  hi: 'एसिटिक एसिड सॉल्ट स्प्रे परीक्षण \u00b7 24 घंटे',
  vi: 'Thử nghiệm phun muối axit axetic \u00b7 24 giờ',
};


export default function BlogABSvsBrass({ lang = 'en' }) {
  const s = BLOG_COPY[lang] || BLOG_COPY.en;
  const meta = SEO.blog[lang] || SEO.blog.en;
  const url = `${BRAND.siteUrl}/${lang === 'en' ? '' : `${lang}/`}blog/abs-vs-brass-faucet-handles/`;
  const productUrl = `/${lang === 'en' ? '' : `${lang}/`}products/abs-faucet-handles/`;

  useSeo({
    title: meta.title,
    description: meta.desc,
    keywords: meta.kw,
    canonical: url,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: s.h1,
      description: meta.desc,
      inLanguage: lang,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      author: { '@type': 'Organization', name: BRAND.legalName },
      publisher: { '@type': 'Organization', name: BRAND.legalName },
      mainEntityOfPage: url,
    },
  });

  return (
    <PageShell crumb={s.crumb} lang={lang}>
      <header className="relative overflow-hidden rounded-3xl bg-[#0c0c0e] text-white shadow-xl shadow-slate-900/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover"
          style={{ backgroundImage: "url('/assets/blog/xh-handles-poster.jpg')", backgroundPosition: 'center 46%' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0b0d] via-[#0b0b0d]/92 to-[#0b0b0d]/38"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#0b0b0d]/45 sm:hidden" />
        <div className="relative px-6 py-12 sm:px-10 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-300">{s.eyebrow}</p>
          <h1 className="mt-3 max-w-2xl text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {s.h1}
          </h1>
          <p className="mt-4 text-xs text-slate-300">
            {s.publishedLabel.replace('{date}', PUBLISHED)}
          </p>
        </div>
      </header>

      <article className="mx-auto mt-8 max-w-3xl">

        {s.blocks.map((b, i, arr) => {
          const lastH2 = arr.reduce((acc, x, k) => (x.t === 'h2' ? k : acc), -1);
          if (b.t === 'h2' && i === lastH2) {
            const next = arr[i + 1];
            return (
              <aside
                key={i}
                className="relative mt-12 overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 pl-7 shadow-sm"
              >
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-blue-700" />
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white">
                    <Check size={18} strokeWidth={3} />
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900">{b.text}</h2>
                </div>
                {next && next.t === 'p' ? (
                  <p className="mt-4 text-[15px] leading-8 text-slate-700">{next.text}</p>
                ) : null}
              </aside>
            );
          }
          if (b.t === 'h2') {
            return (
              <h2 key={i} className="mt-12 flex items-center gap-3 text-xl font-extrabold tracking-tight text-slate-900">
                <span aria-hidden="true" className="h-5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                {b.text}
              </h2>
            );
          }
          if (b.t === 'p') {
            const prev = arr[i - 1];
            if (prev && prev.t === 'h2' && i - 1 === lastH2) return null;
            return (
              <p key={i} className="mt-4 text-[15px] leading-8 text-slate-700">
                {b.text}
              </p>
            );
          }
          if (b.t === 'list') {
            return (
              <ul key={i} className="mt-5 space-y-3 text-[15px] leading-7 text-slate-700">
                {b.items.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            );
          }
          if (b.t === 'table') {
            return (
              <div key={i} className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full min-w-[540px] text-left text-sm">
                  <thead className="bg-blue-900 text-white">
                    <tr>
                      {b.head.map((h) => (
                        <th key={h} className="px-4 py-3 text-xs font-bold uppercase tracking-wide">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {b.rows.map(([c, a, z], r) => (
                      <tr key={c} className={r % 2 ? 'bg-slate-50/70' : 'bg-white'}>
                        <th className="whitespace-nowrap px-4 py-3 align-top font-bold text-slate-800">{c}</th>
                        <td className="px-4 py-3 align-top text-slate-700">{a}</td>
                        <td className="px-4 py-3 align-top text-slate-600">{z}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
          return null;
        })}

        <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <p className="text-sm font-bold text-blue-900">{s.relatedTitle}</p>
          <a
            href={productUrl}
            className="mt-1 block text-sm font-semibold text-blue-800 underline"
          >
            {s.relatedText}
          </a>
        </div>

      </article>

      <section className="relative mt-10 overflow-hidden rounded-3xl bg-[#0b0b0d] text-white shadow-xl shadow-slate-900/10">
        <div className="relative">
          <div
            aria-hidden="true"
            className="aspect-[1280/206] w-full bg-cover bg-center"
            style={{ backgroundImage: "url('/assets/blog/xh-handles-poster-head.jpg')" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-b from-transparent to-[#0b0b0d]"
          />
        </div>
        <p className="px-4 pb-1 pt-4 text-center text-sm font-bold tracking-wide text-amber-300 sm:text-base">
          {SALT_TEST[lang] || SALT_TEST.en}
        </p>
        <div className="mx-auto w-full max-w-3xl px-4 pb-6 pt-3 sm:px-8 sm:pb-8">
          <RfqBlock model="ABS handle programme" intent="blog" lang={lang} />
        </div>
      </section>
    </PageShell>
  );
}


