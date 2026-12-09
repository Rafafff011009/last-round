// Servidor do Last Round
// - entrega o jogo (pasta public)
// - faz as salas da luta online: cada jogador manda o "estado" dele e o servidor repassa para quem está na mesma sala
const path = require('path');
const http = require('http');
const express = require('express');
const { WebSocketServer } = require('ws');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.get('/saude', (req, res) => res.send('ok')); // usado para saber se o servidor está de pé

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 16 * 1024 });

const salas = new Map(); // nome da sala -> Map(id -> { ws, estado })
const MAX_POR_SALA = 8;
const novoId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

function enviar(ws, msg) {
  if (ws.readyState === ws.OPEN) ws.send(JSON.stringify(msg));
}
function paraOsOutros(sala, deId, msg) {
  const txt = JSON.stringify(msg);
  for (const [id, j] of sala) if (id !== deId && j.ws.readyState === j.ws.OPEN) j.ws.send(txt);
}

wss.on('connection', (ws) => {
  const id = novoId();
  let nomeSala = null;
  ws.vivo = true;
  ws.on('pong', () => { ws.vivo = true; });

  ws.on('message', (dados) => {
    let m;
    try { m = JSON.parse(dados); } catch { return; }

    if (m.t === 'join' && typeof m.room === 'string' && !nomeSala) {
      const nome = m.room.toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 48);
      if (!nome) return;
      if (!salas.has(nome)) salas.set(nome, new Map());
      const sala = salas.get(nome);
      if (sala.size >= MAX_POR_SALA) { enviar(ws, { t: 'full' }); return; }
      nomeSala = nome;
      sala.set(id, { ws, estado: {} });
      const outros = [...sala].filter(([i]) => i !== id).map(([i, j]) => ({ id: i, d: j.estado }));
      enviar(ws, { t: 'welcome', id, peers: outros });
      paraOsOutros(sala, id, { t: 'join', id });
      return;
    }

    if (m.t === 'p' && nomeSala && m.d && typeof m.d === 'object') {
      const sala = salas.get(nomeSala);
      if (!sala || !sala.has(id)) return;
      sala.get(id).estado = m.d;
      paraOsOutros(sala, id, { t: 'p', id, d: m.d });
    }
  });

  ws.on('close', () => {
    if (!nomeSala) return;
    const sala = salas.get(nomeSala);
    if (!sala) return;
    sala.delete(id);
    paraOsOutros(sala, id, { t: 'leave', id });
    if (sala.size === 0) salas.delete(nomeSala);
  });
});

// derruba conexões mortas a cada 25 segundos
setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.vivo) { ws.terminate(); continue; }
    ws.vivo = false;
    ws.ping();
  }
}, 25000);

const PORTA = process.env.PORT || 3000;
server.listen(PORTA, () => console.log('Last Round rodando na porta ' + PORTA));
