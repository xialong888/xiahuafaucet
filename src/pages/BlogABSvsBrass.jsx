import React from 'react';
import PageShell from './PageShell';
import RfqBlock from '../components/RfqBlock';
import useSeo from '../lib/useSeo';
import { BRAND } from '../lib/site';
import { BLOG_COPY } from './copy/blog';
import SEO from './copy/seo.json';

const PUBLISHED = '2026-11-25';

export default function BlogABSvsBrass({ lang = 'en' }) {
  const s = BLOG_COPY[lang] || BLOG_COPY.en;
  const meta = SEO.blog[lang] || SEO.blog.en;
  const url = `${BRAND.siteUrl}/${lang === 'en' ? '' : `${lang}/`}blog/abs-vs-brass-faucet-handles/`;
  const productUrl = `/${lang === 'en' ? '' : `${lang}/`}products/abs-faucet-handles/`;

  useSeo({
    title: meta.title,
    description: meta.desc,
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
      <article className="mx-auto max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-800">{s.eyebrow}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {s.h1}
        </h1>
        <p className="mt-3 text-xs text-slate-500">
          {s.publishedLabel.replace('{date}', PUBLISHED)}
        </p>

        {s.blocks.map((b, i) => {
          if (b.t === 'h2') {
            return (
              <h2 key={i} className="mt-8 text-xl font-extrabold text-slate-900">
                {b.text}
              </h2>
            );
          }
          if (b.t === 'p') {
            return (
              <p key={i} className="mt-3 text-sm leading-7 text-slate-700">
                {b.text}
              </p>
            );
          }
          if (b.t === 'list') {
            return (
              <ul key={i} className="mt-3 space-y-2 text-sm leading-7 text-slate-700">
                {b.items.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            );
          }
          if (b.t === 'table') {
            return (
              <div
                key={i}
                className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      {b.head.map((h) => (
                        <th key={h} className="px-4 py-3">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-slate-600">
                    {b.rows.map(([c, a, z], r) => (
                      <tr key={c} className={r % 2 ? 'bg-slate-50' : ''}>
                        <th className="px-4 py-3 font-bold text-slate-700">{c}</th>
                        <td className="px-4 py-3">{a}</td>
                        <td className="px-4 py-3">{z}</td>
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

        <div className="mt-10">
          <RfqBlock model="ABS handle programme" intent="blog" lang={lang} />
        </div>
      </article>
    </PageShell>
  );
}
