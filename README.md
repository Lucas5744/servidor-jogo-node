# TicTacToe Node

Jogo da Velha para dois jogadores, desenvolvido com Node.js (módulo nativo `http`), HTML, CSS e JavaScript.

## Executar no computador

1. Instale o Node.js.
2. Abra o terminal na pasta do projeto.
3. Execute `npm start`.
4. Acesse `http://localhost:3000`.

## Publicar no Render

1. Envie todos os arquivos desta pasta para um repositório GitHub.
2. No Render, escolha **New +** > **Web Service** e conecte o repositório.
3. Configure:
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Clique em **Create Web Service**.

O servidor utiliza `process.env.PORT`, conforme esperado pelo Render.

## Estrutura

- `server.js`: servidor HTTP Node.js e entrega dos arquivos.
- `package.json`: informações e comando de inicialização.
- `public/index.html`: estrutura da página.
- `public/style.css`: aparência do jogo.
- `public/game.js`: regras, turnos, vitória, empate e placar.

O placar é mantido na memória do navegador durante a sessão e não é um banco de dados persistente.
