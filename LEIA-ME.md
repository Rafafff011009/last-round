# Last Round: como colocar o jogo no ar no Render

Este pacote tem o jogo completo e um pequeno servidor que faz a luta online funcionar fora do Claude.

## O que tem aqui

| Arquivo | Para que serve |
|---|---|
| `public/index.html` | O jogo inteiro |
| `server.js` | O servidor: entrega o jogo e liga os jogadores da luta online |
| `package.json` | Diz ao Render quais pacotes instalar e como ligar o servidor |
| `.gitignore` | Evita subir arquivos desnecessários para o GitHub |

## Passo 1: colocar os arquivos no GitHub

1. Crie uma conta em github.com, se ainda não tiver.
2. Clique em **New repository** (o botão **+** lá em cima, depois **New repository**).
3. Dê o nome `last-round`, deixe como **Public** e clique em **Create repository**.
4. Na página do repositório vazio, clique no link **uploading an existing file**.
5. Descompacte o zip no seu computador e arraste **todo o conteúdo da pasta** para a página: `server.js`, `package.json`, `package-lock.json`, `.gitignore`, `LEIA-ME.md` e a pasta `public`.
   - Confira se a pasta `public` subiu com o `index.html` dentro.
   - O `.gitignore` começa com ponto e pode ficar escondido no seu computador. Se não aparecer, tudo bem, o jogo funciona sem ele.
6. Clique em **Commit changes**.

## Passo 2: criar o site no Render

1. Entre em render.com e crie a conta usando **Sign in with GitHub** (assim o Render já enxerga seus repositórios).
2. No painel, clique em **New** e escolha **Web Service**.
3. Escolha o repositório `last-round`.
4. Preencha assim:
   - **Name**: `last-round` (vira parte do endereço do site)
   - **Language / Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`
5. Clique em **Deploy Web Service** e espere aparecer **Live** (leva alguns minutos).
6. O endereço do seu jogo aparece no topo, algo como `https://last-round-xxxx.onrender.com`. É esse link que você manda para os amigos.

## Como jogar online com os amigos

1. Todo mundo abre o link do site.
2. Um vai em **Luta online**, clica em **Criar sala** e manda o código de 4 letras.
3. O outro digita o código e clica em **Entrar**.
4. Os dois clicam em **Estou pronto**.

## Bom saber

- **O plano grátis dorme:** se ninguém usar o site por 15 minutos, o Render desliga o servidor. O primeiro acesso depois disso demora cerca de 1 minuto para acordar. É normal.
- **O progresso fica no navegador de cada um:** carreira, dinheiro e luvas ficam salvos no navegador de cada pessoa. Trocar de computador ou de navegador começa do zero.
- **Para atualizar o jogo:** substitua o arquivo `public/index.html` no GitHub (abra o arquivo, clique no lápis ou faça upload de novo e **Commit**). O Render publica a nova versão sozinho em poucos minutos.
- **Se der erro no deploy:** abra a aba **Logs** do serviço no Render. A última linha costuma dizer o que faltou.
