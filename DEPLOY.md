# Como colocar o CasaIrlanda online (grátis)

Este guia te mostra como publicar o site na internet usando o **Render.com**, que tem um plano gratuito para sites estáticos/backend Node.js.

## O que você vai precisar
- Uma conta no GitHub (grátis): https://github.com
- Uma conta no Render (grátis): https://render.com
- Cerca de 10 minutos

---

## Passo 1: Enviar os arquivos para o GitHub

1. Acesse https://github.com e faça login (ou crie uma conta).
2. Clique no ícone **"+"** no canto superior direito e escolha **New repository**.
3. Dê o nome: `casairlanda`
4. Deixe como **Public** (obrigatório para o plano gratuito do Render).
5. Não marque nenhuma opção de inicialização (não precisa de README, .gitignore ou license).
6. Clique em **Create repository**.

Agora você precisa enviar os arquivos do projeto para lá. Duas opções:

### Opção A: Pelo navegador (mais simples)
1. Na página do repositório recém-criado, clique em **uploading an existing file**.
2. Arraste todos os arquivos da pasta `imovel-irlanda/`:
   - `index.html`
   - `style.css`
   - `script.js`
   - `server.js`
   - `package.json`
   - `render.yaml`
   - `.gitignore`
   - `start-server.ps1`
   - `README.md`
3. Clique em **Commit changes**.

### Opção B: Pelo terminal (se você tem Git instalado)
```powershell
cd "C:\Users\educo\OneDrive\Área de Trabalho\Claude\imovel-irlanda"
git init
git add .
git commit -m "Primeira versão CasaIrlanda"
git remote add origin https://github.com/SEU_USUARIO/casairlanda.git
git branch -M main
git push -u origin main
```
*(Substitua `SEU_USUARIO` pelo seu nome de usuário do GitHub.)*

---

## Passo 2: Conectar ao Render

1. Acesse https://render.com e faça login com sua conta GitHub.
2. No dashboard, clique em **New +** e escolha **Web Service**.
3. Conecte seu repositório `casairlanda` do GitHub.
4. O Render vai detectar o arquivo `render.yaml` automaticamente.
5. Confirme as configurações:
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
6. Clique em **Create Web Service**.

O Render vai começar a fazer o build. Aguarde uns 2-3 minutos. Quando terminar, você verá uma URL como:

```
https://casairlanda.onrender.com
```

Esse é o link do seu site online. Qualquer pessoa pode acessar.

---

## Passo 3: Verificar se está funcionando

Acesse a URL que o Render gerou. Você deve ver:
- A página inicial com o buscador de imóveis
- As estatísticas (810.000+ vendas, 2010, 26 condados)
- A seção do relatório pago (€9,90)

Tente buscar por um Eircode como `D24Y161` para confirmar que os resultados aparecem.

---

## Passo 4: Ativar o pagamento real (para começar a ganhar dinheiro)

No `script.js`, o botão "Comprar Relatório - €9,90" atualmente mostra um alerta simulado. Para aceitar pagamentos de verdade:

1. Crie uma conta no Stripe: https://stripe.com
2. Obtenha suas chaves de API (Publishable Key e Secret Key).
3. No `server.js`, adicione um endpoint `/criar-checkout` que gere uma sessão Stripe Checkout.
4. No `script.js`, substitua o `alert()` por um redirecionamento para o checkout do Stripe.
5. Faça commit e push das alterações no GitHub — o Render atualiza automaticamente.

---

## Solução de problemas

| Problema | Solução |
|----------|---------|
| O site não carrega | Verifique se o build terminou no Render (olhe os logs no dashboard). |
| Erro de CORS na busca | O `server.js` já inclui o proxy para a API externa; se ainda houver erro, verifique se o `cors` está instalado (`npm install`). |
| O link não funciona após o deploy | O Render pode demorar até 5 minutos para liberar o domínio após o build. |

---

Se você quiser que eu faça a integração do Stripe (pagamento real) antes de você subir para o Render, é só me avisar e eu preparo o código.