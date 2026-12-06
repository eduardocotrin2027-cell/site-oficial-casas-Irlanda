/**
 * CasaIrlanda - Proxy backend para API do Property Price Register (Irlanda)
 * Resolve o problema de CORS do frontend estático.
 *
 * Requisitos:
 *   npm install express cors node-fetch
 *
 * Execução:
 *   node server.js
 *   # abre http://localhost:5000
 */

const path = require('path');
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors()); // permite requisições do frontend

// Serve arquivos estáticos (index.html, style.css, script.js)
app.use(express.static(__dirname));

const API_BASE = 'https://priceregister.civictech.ie/api/v1/residential/sales';

app.get('/api/sales', async (req, res) => {
  try {
    const params = new URLSearchParams(req.query).toString();
    const url = params ? `${API_BASE}?${params}` : API_BASE;

    const resp = await fetch(url, {
      headers: { Accept: 'application/json' },
      timeout: 30000,
    });

    const data = await resp.json();
    res.status(resp.status).json(data);
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Rota fallback: serve o index.html para qualquer caminho não-API (SPA-like)
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'not found' });
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`CasaIrlanda rodando em http://localhost:${PORT}`);
});
