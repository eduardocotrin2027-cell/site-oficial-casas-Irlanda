// Houses Ireland - Lógica de busca, alertas e relatórios
const API_BASE = '/api/sales';

const buscaInput = document.getElementById('busca-input');
const buscaBtn = document.getElementById('busca-btn');
const secaoResultados = document.getElementById('resultados');
const termoBuscaEl = document.getElementById('termo-busca');
const cardsGrid = document.getElementById('cards-grid');
const contadorEl = document.getElementById('contador');
const ordenarSelect = document.getElementById('ordenar');
const limparBtn = document.getElementById('limpar-busca');
const comprarBtn = document.getElementById('comprar-relatorio');

// Hint chips preenchem o input
document.querySelectorAll('.hint-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        buscaInput.value = chip.textContent;
        buscaInput.focus();
    });
});

// Event Listeners Principais
if (buscaBtn) buscaBtn.addEventListener('click', executarBusca);
if (buscaInput) {
    buscaInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') executarBusca();
    });
    buscaInput.addEventListener('input', () => {
        if (buscaInput.value.trim().length === 0) {
            secaoResultados.style.display = 'none';
            cardsGrid.innerHTML = '';
        }
    });
}

if (limparBtn) {
    limparBtn.addEventListener('click', () => {
        secaoResultados.style.display = 'none';
        buscaInput.value = '';
        cardsGrid.innerHTML = '';
    });
}

if (ordenarSelect) {
    ordenarSelect.addEventListener('change', () => {
        // Re-renderiza com os mesmos resultados mas nova ordem
        if (window.ultimosResultados) {
            renderizarResultados(window.ultimosResultados, termoBuscaEl.textContent);
        }
    });
}

if (comprarBtn) {
    comprarBtn.addEventListener('click', async () => {
        const originalText = comprarBtn.innerHTML;
        try {
            if (typeof Stripe === 'undefined') {
                throw new Error('Stripe library not loaded. Please refresh the page.');
            }
            comprarBtn.disabled = true;
            comprarBtn.innerHTML = '<span class="carregando"></span> ' + I18N.t('report_buy_btn');

            const response = await fetch('/api/create-checkout-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });

            const session = await response.json();

            if (!response.ok || !session.id) {
                alert('Checkout Error: ' + (session.error || 'Could not initiate Stripe checkout. Please try again.'));
                return;
            }

            const stripe = Stripe('pk_live_51UFwWdK9s9XmyqnlE7FG7bhCKPdJPGS2Q29MQymZiYriv9wild7up0E7dWsU2f0m0j49PzHWg4Ds6yfIiSw9I46d00uTpjfvJX');
            const result = await stripe.redirectToCheckout({ sessionId: session.id });

            if (result.error) {
                alert(result.error.message);
            }
        } catch (err) {
            console.error('Stripe error:', err);
            alert('Error connecting to payment gateway: ' + err.message);
        } finally {
            comprarBtn.disabled = false;
            comprarBtn.innerHTML = originalText;
        }
    });
}

// Botão de Captura de Lead nos Resultados
const capturarLeadBtn = document.getElementById('capturar-lead');
if (capturarLeadBtn) {
    capturarLeadBtn.addEventListener('click', () => {
        const eircode = buscaInput.value.trim().toUpperCase();
        if (!eircode) {
            alert(I18N.t('search_lead_alert'));
            return;
        }
        // Rola para a seção de newsletter que agora é a principal forma de captura
        document.getElementById('newsletter').scrollIntoView({ behavior: 'smooth' });
        document.getElementById('newsletter-eircode').value = eircode;
        document.getElementById('newsletter-email').focus();
    });
}

// Newsletter / Alertas de Preço
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('newsletter-email').value.trim();
        const eircode = document.getElementById('newsletter-eircode').value.trim().toUpperCase();
        const msgEl = document.getElementById('newsletter-msg');
        const btn = document.getElementById('newsletter-btn');

        if (!email || !eircode) {
            msgEl.textContent = I18N.t('newsletter_error');
            msgEl.className = 'newsletter-note error';
            return;
        }

        msgEl.textContent = I18N.t('newsletter_note');
        msgEl.className = 'newsletter-note';
        btn.disabled = true;

        try {
            const response = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, eircode, nome: eircode })
            });

            if (response.ok) {
                msgEl.textContent = I18N.t('newsletter_success');
                msgEl.className = 'newsletter-note success';
                newsletterForm.reset();
            } else {
                throw new Error();
            }
        } catch (err) {
            msgEl.textContent = I18N.t('newsletter_error');
            msgEl.className = 'newsletter-note error';
        } finally {
            btn.disabled = false;
        }
    });
}

async function executarBusca() {
    const termo = buscaInput.value.trim();
    if (!termo) {
        alert(I18N.t('search_empty_alert'));
        return;
    }

    // Estado de carregamento
    buscaBtn.innerHTML = '<span class="carregando"></span> ' + I18N.t('search_btn');
    buscaBtn.disabled = true;
    cardsGrid.innerHTML = `
        <div class="buscando">
            <div class="buscando-spinner"></div>
            <h3>${I18N.t('search_loading_title')}</h3>
            <p>${I18N.t('search_loading_desc')}</p>
        </div>
    `;
    secaoResultados.style.display = 'block';
    termoBuscaEl.textContent = termo;

    secaoResultados.scrollIntoView({ behavior: 'smooth', block: 'start' });

    try {
        const resultados = await buscarImoveis(termo);
        window.ultimosResultados = resultados; // Cache para ordenação
        renderizarResultados(resultados, termo);
    } catch (erro) {
        console.error(erro);
        cardsGrid.innerHTML = `
            <div class="vazio">
                <h3>${I18N.t('search_error_title')}</h3>
                <p>${I18N.t('search_error_desc')}</p>
            </div>
        `;
    } finally {
        buscaBtn.innerHTML = I18N.t('search_btn');
        buscaBtn.disabled = false;
    }
}

function normalizarTexto(s) {
    return String(s || '').toLowerCase()
        .normalize('NFD').replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9 ]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function ehEircodeCompleto(termo) {
    return /^[A-Za-z]\d{2}[A-Za-z0-9]{4}$/.test(termo.trim().replace(/\s+/g, ''));
}

async function buscarImoveis(termo) {
    const MAX_PAGINAS = 20;
    const tRaw = normalizarTexto(termo);
    const tCompacto = tRaw.replace(/\s/g, '');
    const eircodeCompleto = ehEircodeCompleto(termo);
    const t = eircodeCompleto ? tCompacto : tRaw;

    let cursor = null;
    const encontrados = [];

    for (let pagina = 0; pagina < MAX_PAGINAS; pagina++) {
        const qs = new URLSearchParams({ limit: '250' });
        if (cursor) qs.set('after', cursor);

        const resposta = await fetch(`${API_BASE}?${qs}`, {
            headers: { 'Accept': 'application/json' },
            mode: 'cors'
        });
        if (!resposta.ok) break;

        const json = await resposta.json();
        const lista = json.data || [];
        if (lista.length === 0) break;

        for (const item of lista) {
            const eircode = normalizarTexto(item.eircode).replace(/\s/g, '');
            const address = normalizarTexto(item.address);
            const county = normalizarTexto(item.county);
            const desc = normalizarTexto(item.description_of_property || item.description);

            let bateu;
            if (eircodeCompleto) {
                bateu = eircode.includes(t) || address.split(' ').includes(t) ||
                        county.split(' ').includes(t) || desc.split(' ').includes(t);
            } else {
                bateu = [eircode, address, county, desc].join(' ').includes(t);
            }
            if (bateu) encontrados.push(item);
        }

        cursor = json.metadata && json.metadata.after_cursor;
        if (!cursor) break;
    }

    return encontrados;
}

function renderizarResultados(resultados, termo) {
    const count = resultados.length;
    contadorEl.textContent = `${count} ${I18N.t('results_found', { count })}`;

    const ordem = ordenarSelect.value;
    const ordenados = [...resultados].sort((a, b) => {
        const pa = parseFloat(a.price_in_euros || a.price || 0);
        const pb = parseFloat(b.price_in_euros || b.price || 0);
        if (ordem === 'preco-desc') return pb - pa;
        if (ordem === 'preco-asc') return pa - pb;
        const da = new Date(a.date_of_sale || a.transaction_date || 0);
        const db = new Date(b.date_of_sale || b.transaction_date || 0);
        return db - da;
    });

    cardsGrid.innerHTML = '';

    if (ordenados.length === 0) {
        cardsGrid.innerHTML = `
            <div class="vazio" style="grid-column: 1 / -1;">
                <h3>${I18N.t('no_results_title')}</h3>
                <p>${I18N.t('no_results_desc', { term: termo })}</p>
                <p>${I18N.t('no_results_hint')}</p>
            </div>
        `;
        return;
    }

    ordenados.slice(0, 50).forEach(item => {
        const preco = parseFloat(item.price_in_euros || item.price || 0);
        const data = item.date_of_sale || item.transaction_date || '';
        const endereco = item.address || I18N.t('address_not_informed');
        const eircode = item.eircode || item.postcode || '';
        const condado = item.county || '';
        const descricao = item.description_of_property || item.description || I18N.t('residential_property');

        const dataFormatada = data ? I18N.formatDate(data) : '';
        const precoFormatado = I18N.formatCurrency(preco);

        let tagClasse = 'preco-medio';
        let tagTexto = I18N.t('tag_medium');
        if (preco >= 500000) {
            tagClasse = 'preco-alto';
            tagTexto = I18N.t('tag_high');
        } else if (preco < 300000) {
            tagClasse = 'preco-baixo';
            tagTexto = I18N.t('tag_low');
        }

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-preco">${precoFormatado}</div>
            <div class="card-data">${dataFormatada} ${condado ? '• ' + condado : ''}</div>
            <div class="card-endereco">${endereco}</div>
            ${eircode ? `<div class="card-eircode">${eircode}</div>` : ''}
            <div class="card-desc">${descricao}</div>
            <div class="card-tags">
                <span class="tag ${tagClasse}">${tagTexto}</span>
            </div>
        `;
        cardsGrid.appendChild(card);
    });
}

window.addEventListener('langchange', () => {
    if (buscaInput) buscaInput.placeholder = I18N.t('search_placeholder');
    if (buscaBtn && !buscaBtn.disabled) {
        buscaBtn.innerHTML = I18N.t('search_btn');
    }
    if (secaoResultados.style.display !== 'none' && window.ultimosResultados) {
        renderizarResultados(window.ultimosResultados, termoBuscaEl.textContent);
    }
});
