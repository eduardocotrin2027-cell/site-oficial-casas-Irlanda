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

buscaBtn.addEventListener('click', executarBusca);
buscaInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') executarBusca();
});
limparBtn.addEventListener('click', () => {
    secaoResultados.style.display = 'none';
    buscaInput.value = '';
    cardsGrid.innerHTML = '';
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
    cardsGrid.innerHTML = '';
    secaoResultados.style.display = 'block';
    termoBuscaEl.textContent = termo;

    try {
        const resultados = await buscarImoveis(termo);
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

async function buscarImoveis(termo) {
    // Tenta buscar com filtro no servidor (se o API suportar)
    const urls = [
        `${API_BASE}?search=${encodeURIComponent(termo)}`,
        `${API_BASE}?address=${encodeURIComponent(termo)}`,
        `${API_BASE}?eircode=${encodeURIComponent(termo)}`,
        `${API_BASE}?county=${encodeURIComponent(termo)}`,
        API_BASE // fallback: busca geral e filtra no cliente
    ];

    let dados = [];

    for (const url of urls) {
        try {
            const resposta = await fetch(url, {
                headers: { 'Accept': 'application/json' },
                mode: 'cors'
            });
            if (!resposta.ok) continue;
            const json = await resposta.json();
            const lista = json.data || json || [];
            if (lista.length > 0) {
                dados = lista;
                break;
            }
        } catch (e) {
            // Tenta próxima URL
            continue;
        }
    }

    // Se não encontrou com filtro de servidor, busca geral + filtro cliente
    if (dados.length === 0) {
        try {
            const resposta = await fetch(API_BASE, {
                headers: { 'Accept': 'application/json' },
                mode: 'cors'
            });
            if (resposta.ok) {
                const json = await resposta.json();
                dados = json.data || [];
            }
        } catch (e) {
            // Ignora, dados permanece vazio
        }
    }

    // Filtro no cliente por termo (endereço, condado, eircode, descrição)
    const t = termo.toLowerCase();
    const filtrados = dados.filter(item => {
        const texto = [
            item.address || '',
            item.county || '',
            item.eircode || '',
            item.description_of_property || '',
            item.description || ''
        ].join(' ').toLowerCase();
        return texto.includes(t);
    });

    return filtrados;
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