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
const stripe = require('stripe')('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');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors()); // permite requisições do frontend

// Serve arquivos estáticos da pasta public (páginas Eircode geradas, sitemap, robots)
app.use(express.static(path.join(__dirname, 'public')));

// Serve arquivos estáticos da raiz (index.html, style.css, script.js, i18n.js)
app.use(express.static(__dirname));

const API_BASE = 'https://priceregister.civictech.ie/api/v1/residential/sales';

// Armazenamento simples de leads (em memória - para produção usar banco de dados)
const leads = [];

app.get('/api/leads', async (req, res) => {
  try {
    res.json({ status: 'ok', count: leads.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/leads', express.json(), async (req, res) => {
  try {
    const { email, eircode, nome } = req.body;
    if (!email || !eircode) {
      return res.status(400).json({ error: 'email e eircode são obrigatórios' });
    }
    leads.push({
      email,
      eircode: eircode.toUpperCase().replace(/\s/g, ''),
      nome: nome || '',
      createdAt: new Date().toISOString()
    });
    res.json({ status: 'ok', message: 'Lead cadastrado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Stripe Checkout Session
app.post('/api/create-checkout-session', express.json(), async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'eur',
          product_data: {
            name: 'Houses Ireland - Complete Property Valuation Report',
            description: 'Complete sales history, comparable properties, and market valuation.'
          },
          unit_amount: 990, // €9.90
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: 'https://housesireland.onrender.com/?success=true',
      cancel_url: 'https://housesireland.onrender.com/?canceled=true',
    });
    res.json({ id: session.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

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

// Serve sitemap e robots com content-type correto (evita que o fallback SPA os capture)
app.get('/sitemap.xml', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'sitemap.xml'), { headers: { 'Content-Type': 'application/xml' } });
});

app.get('/robots.txt', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'robots.txt'), { headers: { 'Content-Type': 'text/plain' } });
});

// Rota fallback: serve o index.html para qualquer caminho não-API (SPA-like)
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'not found' });
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`CasaIrlanda rodando em http://localhost:${PORT}`);
});
