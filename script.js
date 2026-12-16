// CasaIrlanda - Lógica de busca e relatório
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

// Captura de leads (e-mails) - adicionado
document.getElementById('capturar-lead').addEventListener('click', async () => {
    const eircode = buscaInput.value.trim().toUpperCase();
    if (!eircode) {
        alert('Digite um Eircode para capturar o lead');
        return;
    }

    const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: prompt('Digite seu e-mail:'),
            eircode: eircode,
            nome: prompt('Digite seu nome:') || eircode
        })
    });

    if (response.ok) {
        alert('Lead cadastrado com sucesso!');
    } else {
        alert('Erro ao cadastrar lead');
    }
});

buscaBtn.addEventListener('click', executarBusca);
buscaInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') executarBusca();
});
limparBtn.addEventListener('click', () => {
    secaoResultados.style.display = 'none';
    buscaInput.value = '';
    cardsGrid.innerHTML = '';
});

// Newsletter signup handler
const newsletterForm = document.getElementById('newsletter-form');
const newsletterEmail = document.getElementById('newsletter-email');
const newsletterEircode = document.getElementById('newsletter-eircode');
const newsletterBtn = document.getElementById('newsletter-btn');
const newsletterMsg = document.getElementById('newsletter-msg');

newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    const eircode = newsletterEircode.value.trim().toUpperCase();

    if (!email || !eircode) {
        newsletterMsg.textContent = newsletter_error;
        newsletterMsg.classList.remove('success', 'error');
        newsletterMsg.classList.add('error');
        return;
    }

    newsletterMsg.textContent = newsletter_msg;
    newsletterMsg.classList.remove('success', 'error');
    newsletterBtn.disabled = true;

    try {
        const response = await fetch('/api/leads', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: email,
                eircode: eircode,
                nome: eircode
            })
        });

        if (response.ok) {
            newsletterMsg.textContent = newsletter_success;
            newsletterMsg.classList.remove('error');
            newsletterMsg.classList.add('success');
        } else {
            newsletterMsg.textContent = newsletter_error;
            newsletterMsg.classList.remove('success');
            newsletterMsg.classList.add('error');
        }
    } catch (err) {
        newsletterMsg.textContent = newsletter_error;
        newsletterMsg.classList.remove('success');
        newsletterMsg.classList.add('error');
    } finally {
        newsletterBtn.disabled = false;
    }
});

// Newsletter signup handler
const newsletterForm = document.getElementById('newsletter-form');
const newsletterEmail = document.getElementById('newsletter-email');
const newsletterEircode = document.getElementById('newsletter-eircode');
const newsletterBtn = document.getElementById('newsletter-btn');
const newsletterMsg = document.getElementById('newsletter-msg');

newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    const eircode = newsletterEircode.value.trim().toUpperCase();

    if (!email || !eircode) {
        newsletterMsg.textContent = newsletter_error;
        newsletterMsg.classList.remove('success', 'error');
        newsletterMsg.classList.add('error');
        return;
    }

    newsletterMsg.textContent = newsletter_msg;
    newsletterMsg.classList.remove('success', 'error');
    newsletterBtn.disabled = true;

    try {
        const response = await fetch('/api/leads', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: email,
                eircode: eircode,
                nome: eircode
            })
        });

        if (response.ok) {
            newsletterMsg.textContent = newsletter_success;
            newsletterMsg.classList.remove('error');
            newsletterMsg.classList.add('success');
        } else {
            newsletterMsg.textContent = newsletter_error;
            newsletterMsg.classList.remove('success');
            newsletterMsg.classList.add('error');
        }
    } catch (err) {
        newsletterMsg.textContent = newsletter_error;
        newsletterMsg.classList.remove('success');
        newsletterMsg.classList.add('error');
    } finally {
        newsletterBtn.disabled = false;
    }
});

// Newsletter signup handler
const newsletterForm = document.getElementById('newsletter-form');
const newsletterEmail = document.getElementById('newsletter-email');
const newsletterEircode = document.getElementById('newsletter-eircode');
const newsletterBtn = document.getElementById('newsletter-btn');
const newsletterMsg = document.getElementById('newsletter-msg');

newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    const eircode = newsletterEircode.value.trim().toUpperCase();

    if (!email || !eircode) {
        newsletterMsg.textContent = newsletterMsg.error;
        newsletterMsg.classList.remove('success', 'error');
        newsletterMsg.classList.add('error');
        return;
    }

    newsletterMsg.textContent = newsletter_msg;
    newsletterMsg.classList.remove('success', 'error');
    newsletterBtn.disabled = true;

    try {
        const response = await fetch('/api/leads', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: email,
                eircode: eircode,
                nome: eircode
            })
        });

        if (response.ok) {
            newsletterMsg.textContent = newsletter_success;
            newsletterMsg.classList.remove('error');
            newsletterMsg.classList.add('success');
        } else {
            newsletterMsg.textContent = newsletter_error;
            newsletterMsg.classList.remove('success');
            newsletterMsg.classList.add('error');
        }
    } catch (err) {
        newsletterMsg.textContent = newsletter_error;
        newsletterMsg.classList.remove('success');
        newsletterMsg.classList.add('error');
    } finally {
        newsletterBtn.disabled = false;
    }
});
ordenarSelect.addEventListener('change', () => {
    // Re-aplica ordenação nos cards já renderizados (simples)
    // Em produção, re-faz a busca com parâmetro de ordenação
});

comprarBtn.addEventListener('click', () => {
    // TODO: Integrar Stripe Checkout aqui
    alert(I18N.t('report_disclaimer') + '\n\n' + I18N.t('report_price') + ' ' + I18N.t('report_note_price'));
});

async function executarBusca() {
    const termo = buscaInput.value.trim();
    if (!termo) {
        alert(I18N.t('search_empty_alert') || 'Enter an address, city or Eircode');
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

    // Desce a tela até a seção de resultados logo ao clicar em Search
    secaoResultados.scrollIntoView({ behavior: 'smooth', block: 'start' });

    try {
        const resultados = await buscarImoveis(termo);
        cardsGrid.innerHTML = ''; // limpa o aviso de carregando
        renderizarResultados(resultados, termo);
        // Garante a rolagem mesmo se algo mudar a altura da página durante a busca
        secaoResultados.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
        .normalize('NFD').replace(/[̀-ͯ]/g, '') // remove acentos
        .replace(/[^a-z0-9 ]/g, ' ')          // pontuação -> espaço
        .replace(/\s+/g, ' ')
        .trim();
}

function ehEircodeCompleto(termo) {
    // Eircode completo: 3 chars (routing key) + 4 chars (unique identifier), ex: D24Y161
    return /^[A-Za-z]\d{2}[A-Za-z0-9]{4}$/.test(termo.trim().replace(/\s+/g, ''));
}

async function buscarImoveis(termo) {
    // A API pública NÃO aceita filtros (search/eircode/etc são ignorados) e
    // devolve apenas as ~250 vendas mais recentes (ordenadas por data desc).
    // Por isso varremos as páginas via cursor e filtramos aqui no cliente.
    // Limitar a ~20 páginas (5000 vendas recentes) cobre buscas comuns.
    const MAX_PAGINAS = 20;
    const tRaw = normalizarTexto(termo);
    const tCompacto = tRaw.replace(/\s/g, '');
    const eircodeCompleto = ehEircodeCompleto(termo);
    const t = eircodeCompleto ? tCompacto : tRaw;

    let cursor = null;
    const encontrados = [];

    for (let pagina = 0; pagina < MAX_PAGINAS; pagina++) {
        const qs = new URLSearchParams({ limit: '250' });
        // ATENÇÃO: o parâmetro aceito pela API é "after", não "after_cursor"
        // (testado em 2026-12-15: after_cursor é ignorado e devolve a 1ª página de novo)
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
                // Eircode completo: bate no eircode OU em qualquer palavra do endereço
                bateu = eircode.includes(t) || address.split(' ').includes(t) ||
                        county.split(' ').includes(t) || desc.split(' ').includes(t);
            } else {
                // Termo parcial (ex: D24): bate se qualquer token contém o termo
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
    // Contador usando i18n
    const count = resultados.length;
    const resultsText = I18N.t('results_found', { count });
    contadorEl.textContent = `${count} ${resultsText}`;

    // Ordenação
    const ordem = ordenarSelect.value;
    const ordenados = [...resultados].sort((a, b) => {
        const pa = parseFloat(a.price_in_euros || a.price || 0);
        const pb = parseFloat(b.price_in_euros || b.price || 0);
        if (ordem === 'preco-desc') return pb - pa;
        if (ordem === 'preco-asc') return pa - pb;
        // data: mais recente primeiro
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

        // Usa helpers do I18N para formatação localizada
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

// Busca por cep/eircode ao digitar Enter com foco
buscaInput.addEventListener('input', () => {
    // Auto-sugestão simples: limpa resultados antigos ao digitar novo termo
    if (buscaInput.value.trim().length === 0) {
        secaoResultados.style.display = 'none';
        cardsGrid.innerHTML = '';
    }
});

// Re-renderiza resultados quando idioma muda
window.addEventListener('langchange', (e) => {
    // Atualiza placeholder do input
    buscaInput.placeholder = I18N.t('search_placeholder');
    // Atualiza botão de busca se não estiver carregando
    if (!buscaBtn.disabled) {
        buscaBtn.innerHTML = I18N.t('search_btn');
    }
    // Se houver resultados visíveis, re-renderiza
    if (secaoResultados.style.display !== 'none' && cardsGrid.children.length > 0) {
        const termo = termoBuscaEl.textContent;
        // Re-executa a renderização com os dados atuais (precisaria guardar os dados)
        // Por simplicidade, apenas força uma nova busca visual
    }
});