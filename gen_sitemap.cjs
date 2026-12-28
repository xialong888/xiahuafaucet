const fs=require('fs');
const SITE='https://www.xiahuafaucet.com';
const LOCALES=['en','ru','vi','hi','pt','zh'];
const groups=[
  {route:'', prio:'1.0', freq:'weekly'},
  {route:'products/abs-faucet-handles', prio:'0.9', freq:'monthly'},
  {route:'blog/abs-vs-brass-faucet-handles', prio:'0.7', freq:'monthly'},
  {route:'products/shower-sliders', prio:'0.9', freq:'monthly'},
  {route:'products/quick-install-socket', prio:'0.9', freq:'monthly'},
  {route:'quick-find/handles', prio:'0.8', freq:'monthly'},
  {route:'quick-find/accessories', prio:'0.8', freq:'monthly'},
];
const urlFor=(route,code)=> code==='en' ? `${SITE}/${route?route+'/':''}` : `${SITE}/${code}/${route?route+'/':''}`;
let out='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
for(const g of groups){
  for(const code of LOCALES){
    out+='  <url>\n';
    out+=`    <loc>${urlFor(g.route,code)}</loc>\n`;
    for(const c of LOCALES) out+=`    <xhtml:link rel="alternate" hreflang="${c}" href="${urlFor(g.route,c)}" />\n`;
    out+=`    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(g.route,'en')}" />\n`;
    out+=`    <lastmod>2026-12-21</lastmod>\n    <changefreq>${g.freq}</changefreq>\n    <priority>${code==='en'?g.prio:(Number(g.prio)*0.9).toFixed(1)}</priority>\n`;
    out+='  </url>\n';
  }
}
out+='</urlset>\n';
fs.writeFileSync(process.argv[2]+'\\public\\sitemap.xml',out,'utf8');
const locs=(out.match(/<loc>/g)||[]).length, links=(out.match(/xhtml:link/g)||[]).length;
console.log('urls',locs,'alternates',links);
