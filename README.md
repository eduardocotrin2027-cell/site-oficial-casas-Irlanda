# CasaIrlanda — Consulta gratuita de preços de imóveis na Irlanda

MVP que consome o **Property Price Register** oficial do governo irlandês (dados gratuitos desde 2010) e permite buscar o preço real de venda de qualquer imóvel por endereço, cidade ou Eircode. Inclui opção de relatório pago (monetização).

## O que está aqui

| Arquivo | Função |
|---------|--------|
| `index.html` | Frontend (busca, cards de resultado, relatório pago) |
| `style.css` | Estilos responsivos |
| `script.js` | Lógica de busca e renderização |
| `server.py` | Proxy Flask que resolve CORS da API pública |
| `requirements.txt` | Dependências Python |

## Dados

Fonte: `https://priceregister.civictech.ie/api/v1/residential/sales` (API não-oficial gratuita do Property Price Register irlandês).

Campos retornados: endereço, preço, data da venda, condado, descrição do imóvel e Eircode.

**Aviso:** este site não é afiliado ao governo irlandês. Os dados são históricos e não substituem avaliação profissional.

## Rodar localmente

1. Instale dependências:
```powershell
pip install -r requirements.txt
```

2. Inicie o servidor:
```powershell
python server.py
```

3. Abra o navegador em:
```
http://localhost:5000
```

O frontend chama `/api/sales` que é proxyado para a API pública (sem bloqueio de CORS).

## Deploy gratuito (Recomendado: Render.com)

1. Crie conta em https://render.com (grátis).
2. Conecte seu GitHub ou faça upload desta pasta.
3. Crie um **Web Service**:
   - Build command: `pip install -r requirements.txt`
   - Start command: `gunicorn server:app` (ou `python server.py`)
4. O Render dá uma URL pública (ex: `https://casairlanda.onrender.com`).

Alternativas gratuitas: Railway, PythonAnywhere, Fly.io.

## Monetização (como ganhar dinheiro)

O buscador é **gratuito** (captura tráfego). O pagamento está no **Relatório Completo** (€9,90 pagamento único):

- Histórico completo de vendas do imóvel e da rua
- Comparativo com imóveis similares no condado
- Estimativa de valor de mercado
- Exportação em PDF
- Alerta de nova venda na rua

### Implementar pagamento (Stripe)

No `script.js`, substitua o `alert()` do botão "Comprar Relatório" por um checkout Stripe:

```javascript
const stripe = Stripe('sua_chave_publica_stripe');

comprarBtn.addEventListener('click', async () => {
    const response = await fetch('/criar-checkout', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ imovel: enderecoSelecionado })
    });
    const { url } = await response.json();
    window.location = url;
});
```

E no `server.py`, adicione um endpoint `/criar-checkout` que gere uma sessão Stripe Checkout.

### Alternativa sem código

Use um botão "Comprar" que leva a um link de pagamento PayPal/Stripe manual e envie o relatório por email depois de confirmar o pagamento.

## Público-alvo

- Compradores de imóveis na Irlanda (querem saber se estão pagando caro)
- Vendedores (querem precificar corretamente)
- Corretores imobiliários (querem relatório para clientes)
- Investidores imobiliários (buscam barganhas por Eircode)

## Próximos passos para escalar

1. Adicionar histórico de preços por rua (gráfico)
2. Alertas por email quando houver nova venda
3. Expandir para outros condados/cidades da UE com dados abertos
4. API paga para corretores (acesso em bulk)

---

**Criado por CasaIrlanda — dados gratuitos do governo irlandês.**