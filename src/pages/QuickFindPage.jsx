import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import PageShell from './PageShell';
import useSeo from '../lib/useSeo';
import { BRAND } from '../lib/site';
import SEO from './copy/seo.json';
import { QUICK_FIND_COPY } from './copy/quickFind';
import { products } from '../data/products';

// 快速查找：两大类
const GROUPS = [
  { key: 'handles', models: ['XH-ABS-101', 'XH-ABS-102'] },
  { key: 'accessories', models: ['XH-71', 'XH-BRFC-303', 'XH-ABSGQ-101'] },
];

const PRODUCT_LINK = {
  'XH-ABS-101': '/products/abs-faucet-handles/',
  'XH-ABS-102': '/products/abs-faucet-handles/',
  'XH-71': '/products/shower-sliders/',
  'XH-BRFC-303': '/products/quick-install-socket/',
};

function Gallery({ images, alt }) {
  const list = (images && images.length ? images : []).slice(0, 4);
  const [idx, setIdx] = useState(0);
  if (!list.length) return null;
  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <img
          src={list[idx]}
          alt={alt}
          width="720"
          height="720"
          loading="lazy"
          decoding="async"
          className="aspect-square w-full object-cover"
        />
      </div>
      {list.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {list.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`${alt} ${i + 1}`}
              className={`overflow-hidden rounded-xl border transition-all ${
                i === idx ? 'border-blue-700 ring-2 ring-blue-200' : 'border-slate-200 hover:border-blue-300'
              }`}
            >
              <img src={src} alt="" loading="lazy" decoding="async" className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function QuickFindPage({ lang = 'en' }) {
  const s = QUICK_FIND_COPY[lang] || QUICK_FIND_COPY.en;
  const meta = (SEO.quickfind && (SEO.quickfind[lang] || SEO.quickfind.en)) || { title: s.h1, desc: s.lede, kw: '' };
  const base = lang === 'en' ? '' : `/${lang}`;
  const url = `${BRAND.siteUrl}${base}/quick-find/`;

  useSeo({
    title: meta.title,
    description: meta.desc,
    keywords: meta.kw,
    canonical: url,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: s.h1,
      description: meta.desc,
      url,
      isPartOf: { '@type': 'WebSite', name: 'Xiahua Sanitary', url: BRAND.siteUrl },
    },
  });

  const byModel = (m) => products.find((p) => p.model === m);

  return (
    <PageShell crumb={s.crumb} lang={lang}>
      <p className="text-xs font-bold uppercase tracking-widest text-blue-800">{s.eyebrow}</p>
      <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl text-balance">
        {s.h1}
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">{s.lede}</p>

      {/* 两类快捷入口 */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {GROUPS.map((g) => (
          <a
            key={g.key}
            href={`#${g.key}`}
            className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-extrabold text-slate-900">{s.cat[g.key].title}</h2>
              <ArrowRight size={18} className="shrink-0 text-blue-700 transition-transform group-hover:translate-x-1" />
            </div>
            <p className="mt-1 text-xs font-bold text-slate-500">{g.models.join(' · ')}</p>
            <p className="mt-2 text-sm text-slate-600">{s.cat[g.key].desc}</p>
          </a>
        ))}
      </div>

      {/* 分类明细 */}
      {GROUPS.map((g) => (
        <section key={g.key} id={g.key} className="mt-14 scroll-mt-24">
          <div className="flex items-baseline gap-3">
            <span aria-hidden="true" className="h-5 w-1.5 shrink-0 self-center rounded-full bg-blue-700" />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">{s.cat[g.key].title}</h2>
          </div>
          <p className="mt-2 text-sm text-slate-600">{s.cat[g.key].desc}</p>

          <div className="mt-6 space-y-6">
            {g.models.map((m) => {
              const p = byModel(m);
              if (!p) return null;
              const to = PRODUCT_LINK[m];
              return (
                <article
                  key={m}
                  className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:grid-cols-[300px_1fr]"
                >
                  <Gallery images={p.images} alt={`${p.model} ${(p.nameMap && (p.nameMap[lang] || p.nameMap.en)) || ''}`} />
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-800">{p.model}</p>
                    <h3 className="mt-1 text-lg font-extrabold leading-snug text-slate-900">
                      {(p.nameMap && (p.nameMap[lang] || p.nameMap.en)) || p.model}
                    </h3>
                    {p.descMap && (
                      <p className="mt-2 text-sm leading-6 text-slate-600">{p.descMap[lang] || p.descMap.en}</p>
                    )}

                    <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[120px_1fr]">
                      <dt className="font-bold text-slate-500">{s.labels.model}</dt>
                      <dd className="font-semibold text-slate-800">{p.model}</dd>
                      <dt className="font-bold text-slate-500">{s.labels.material}</dt>
                      <dd className="text-slate-700">{p.materialMap[lang] || p.materialMap.en}</dd>
                      <dt className="font-bold text-slate-500">{s.labels.finish}</dt>
                      <dd className="text-slate-700">{p.finishMap[lang] || p.finishMap.en}</dd>
                      <dt className="font-bold text-slate-500">{s.labels.cert}</dt>
                      <dd className="text-slate-700">{p.certMap[lang] || p.certMap.en}</dd>
                    </dl>

                    <div className="mt-5 flex flex-wrap gap-3">
                      {to && (
                        <a
                          href={`${base}${to}`}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-blue-900"
                        >
                          {s.labels.view}
                          <ArrowRight size={15} />
                        </a>
                      )}
                      <a
                        href={`${base}/#contact`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-800"
                      >
                        <MessageCircle size={15} />
                        {s.labels.inquire}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <p className="mt-10 flex items-center gap-2 text-xs text-slate-500">
        <CheckCircle2 size={14} className="text-emerald-600" />
        Xiahua Sanitary · OEM / ODM · MOQ 2,000 pcs / 20 cartons
      </p>
    </PageShell>
  );
}
