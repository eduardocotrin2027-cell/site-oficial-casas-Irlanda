/**
 * Gera páginas estáticas por Eircode para SEO
 * Execute: node generate-pages.js
 * Cria arquivos em public/eircode/XXXX.html
 */

const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch');

const API = 'https://priceregister.civictech.ie/api/v1/residential/sales';
const OUT_DIR = path.join(__dirname, 'public', 'eircode');
const MAX_PAGES = 500; // limite inicial

async function main() {
  console.log('📥 Baixando dados do Property Price Register...');

  try {
    const res = await fetch(API, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`API ${res.status}`);
    const { data } = await res.json();

    console.log(`✅ ${data.length} vendas carregadas`);

    // Extrair Eircodes únicos com vendas
    const eircodeMap = new Map();
    for (const sale of data) {
      const ec = sale.eircode?.trim().toUpperCase();
      if (!ec) continue;
      if (!eircodeMap.has(ec)) eircodeMap.set(ec, []);
      eircodeMap.get(ec).push(sale);
    }

    console.log(`📍 ${eircodeMap.size} Eircodes únicos encontrados`);

    // Criar diretório de saída
    if (!fs.existsSync(OUT_DIR)) {
      fs.mkdirSync(OUT_DIR, { recursive: true });
    }

    // Gerar páginas (ordenar por volume de vendas)
    const sortedEircodes = [...eircodeMap.entries()]
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, MAX_PAGES);

    let generated = 0;
    for (const [eircode, sales] of sortedEircodes) {
      const sortedSales = sales
        .sort((a, b) => new Date(b.date_of_sale) - new Date(a.date_of_sale))
        .slice(0, 30);

      const county = sortedSales[0]?.county || 'Ireland';
      const town = extractTown(sortedSales[0]?.address);

      const html = generatePage(eircode, county, town, sortedSales);
      const filename = `${eircode.toLowerCase()}.html`;
      fs.writeFileSync(path.join(OUT_DIR, filename), html);
      generated++;
    }

    // Gerar sitemap atualizado
    generateSitemap(sortedEircodes.map(([ec]) => ec));

    console.log(`\n✅ ${generated} páginas geradas em public/eircode/`);
    console.log(`📄 Sitemap atualizado em public/sitemap.xml`);

  } catch (err) {
    console.error('❌ Erro:', err.message);
    process.exit(1);
  }
}

function extractTown(address) {
  if (!address) return '';
  const parts = address.split(',').map(s => s.trim());
  // Pega a penúltima parte (ex: "BALLYCULLEN" em "40 HUNTERS HALL, BALLYCULLEN DUBLIN 24, DUBLIN")
  return parts[parts.length - 2] || parts[0] || '';
}

function generatePage(eircode, county, town, sales) {
  const rows = sales.map(s => `
    <tr>
      <td>${formatDate(s.date_of_sale)}</td>
      <td>${escapeHtml(s.address)}</td>
      <td style="text-align:right">€${formatPrice(s.price_in_euros)}</td>
      <td>${escapeHtml(s.description_of_property || '')}</td>
    </tr>
  `).join('');

  const avgPrice = sales.length > 0
    ? Math.round(sales.reduce((sum, s) => sum + parseFloat(s.price_in_euros || 0), 0) / sales.length)
    : 0;

  const townPart = town ? `, ${town}` : '';
  const title = `Sold Prices in ${eircode}${townPart}, ${county} | CasaIrlanda`;
  const desc = `View ${sales.length} recent property sales in ${eircode}${townPart}, ${county}. Official Property Price Register data. Average: €${formatPrice(avgPrice)}.`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(desc)}">
  <link rel="canonical" href="https://houses-ireland.onrender.com/eircode/${eircode.toLowerCase()}.html">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(desc)}">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
  <!-- GA4 placeholder - substitua G-SEU_ID pelo seu ID real -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-SEU_ID"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-SEU_ID');
  </script>
  <style>
    *{box-sizing:border-box}body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;margin:0;padding:20px;max-width:1000px;margin:0 auto;line-height:1.6;color:#1f2937}
    h1{font-size:1.75rem;font-weight:700;margin-bottom:0.5rem;color:#0f172a}
    .meta{color:#6b7280;margin-bottom:1.5rem;font-size:0.95rem}
    table{width:100%;border-collapse:collapse;margin-top:1.5rem;font-size:0.9rem}
    th,td{border:1px solid #e5e7eb;padding:12px;text-align:left}
    th{background:#0f172a;color:#fff;font-weight:600}
    tr:nth-child(even) td{background:#f9fafb}
    tr:hover td{background:#eff6ff}
    .price{text-align:right;font-variant-numeric:tabular-nums;font-weight:600}
    .cta{display:inline-block;background:#0ea5e9;color:#fff;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:600;margin-top:1.5rem;transition:background 0.2s}
    .cta:hover{background:#0284c7}
    .stats{display:flex;gap:2rem;margin:1.5rem 0;flex-wrap:wrap}
    .stat{background:#f3f4f6;padding:1rem 1.5rem;border-radius:8px;min-width:140px}
    .stat-value{font-size:1.5rem;font-weight:700;color:#0f172a}
    .stat-label{font-size:0.8rem;color:#6b7280;text-transform:uppercase;letter-spacing:0.05em}
    footer{margin-top:3rem;padding-top:1.5rem;border-top:1px solid #e5e7eb;font-size:0.8rem;color:#9ca3af}
    @media(max-width:640px){table{font-size:0.8rem}th,td{padding:8px}.stats{gap:1rem}}
  </style>
</head>
<body>
  <h1>Sold Prices in <strong>${escapeHtml(eircode)}</strong>${townPart ? `, ${escapeHtml(town)}` : ''}, ${escapeHtml(county)}</h1>
  <p class="meta">${sales.length} recent sales on the Property Price Register (PSRA). Updated ${new Date().toLocaleDateString('en-GB')}.</p>

  <div class="stats">
    <div class="stat"><div class="stat-value">${sales.length}</div><div class="stat-label">Sales Records</div></div>
    <div class="stat"><div class="stat-value">€${formatPrice(Math.round(sales.reduce((a,b)=>a+parseFloat(b.price_in_euros||0),0)/sales.length))}</div><div class="stat-label">Average Price</div></div>
    <div class="stat"><div class="stat-value">${formatDate(sales[0]?.date_of_sale)}</div><div class="stat-label">Latest Sale</div></div>
    <div class="stat"><div class="stat-value">${formatDate(sales[sales.length-1]?.date_of_sale)}</div><div class="stat-label">Oldest Shown</div></div>
  </div>

  <table>
    <thead><tr><th>Date</th><th>Address</th><th>Price</th><th>Type</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>

  <a href="/#relatorio" class="cta">Get Full Area Report – €9.90</a>

  <footer>
    <p>Data source: <a href="https://www.propertypriceregister.ie/" target="_blank" rel="noopener">Property Price Register (PSRA)</a>, Government of Ireland.</p>
    <p>This site is not affiliated with the Irish government. Values are historical and do not constitute professional valuation.</p>
    <p><a href="/">← Back to CasaIrlanda Search</a></p>
  </footer>
</body></html>`;
}

function generateSitemap(eircodes) {
  const base = 'https://housesireland.onrender.com';
  const today = new Date().toISOString().split('T')[0];

  let urls = [
    { loc: base + '/', changefreq: 'daily', priority: '1.0' },
    { loc: base + '/#relatorio', changefreq: 'weekly', priority: '0.8' },
  ];

  for (const ec of eircodes) {
    urls.push({
      loc: `${base}/eircode/${ec.toLowerCase()}.html`,
      changefreq: 'weekly',
      priority: '0.6',
      lastmod: today
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod || today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(__dirname, 'public', 'sitemap.xml'), xml);
}

// Helpers
function formatDate(d) {
  if (!d) return '';
  const date = new Date(d);
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatPrice(n) {
  return parseFloat(n || 0).toLocaleString('en-IE');
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

main();