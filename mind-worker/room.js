import { DurableObject } from 'cloudflare:workers';

export default {
  fetch(request, env) {
    const room = new URL(request.url).pathname.slice(1);
    if (request.headers.get('Origin') !== 'https://www.roryba.in' ||
        request.headers.get('Upgrade') !== 'websocket' ||
        !/^[a-f0-9-]{36}$/.test(room)) {
      return new Response('Invalid room request', { status: 403 });
    }
    return env.ROOMS.getByName(room).fetch(request);
  }
};

function deal(game) {
  game.lobby = false;
  delete game.departure;
  const deck = Array.from({ length: 100 }, (_, i) => i + 1);
  game.round++;
  game.played = [];
  game.missed = [];
  for (const player of game.players) {
    player.hand = [];
    for (let i = 0; i < game.level; i++) {
      const index = Math.floor(Math.random() * deck.length);
      player.hand.push(deck.splice(index, 1)[0]);
    }
    player.hand.sort((a, b) => a - b);
  }
}

function play(game, player) {
  const card = player.hand.shift();
  game.played.push({ name: player.name, card });
  const remaining = game.players.flatMap(p => p.hand);
  game.missed = remaining.filter(number => number < card).sort((a, b) => a - b);
  if (!remaining.length || game.missed.length) {
    game.finished = true;
    for (const p of game.players) p.hand = [];
  }
}

export class Room extends DurableObject {
  fetch() {
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(socket, raw) {
    if (typeof raw !== 'string' || raw.length > 512) return socket.close(1008, 'Invalid message');
    let message;
    try {
      message = JSON.parse(raw);
    } catch {
      return socket.close(1008, 'Invalid message');
    }
    const fail = error => socket.send(JSON.stringify({ error }));
    const game = this.ctx.storage.kv.get('game') || {
      players: [], round: 0, level: 1, finished: true, played: [], missed: []
    };
    let player = game.players.find(p => p.id === socket.deserializeAttachment());
    if (message?.action === 'join') {
      const { id, name } = message;
      if (typeof id !== 'string' || !/^[a-f0-9-]{36}$/.test(id)) return fail('Invalid player');
      player = game.players.find(p => p.id === id);
      if (!player) {
        if (game.round && !game.lobby) return fail('This game has already started.');
        if (game.players.length >= 10) return fail('This room is full.');
        if (typeof name !== 'string' || !name.trim() || name.length > 20) return fail('Enter a name.');
        if (game.players.some(p => p.name.toLowerCase() === name.trim().toLowerCase())) {
          return fail('Choose a different name.');
        }
        player = { id, name: name.trim(), hand: [] };
        game.players.push(player);
      }
      socket.serializeAttachment(id);
    } else if (message?.action === 'leave' && player) {
      game.players = game.players.filter(p => p !== player);
      for (const peer of this.ctx.getWebSockets()) {
        if (peer.deserializeAttachment() === player.id) peer.close(1000, 'Left room');
      }
      if (!game.players.length) {
        this.ctx.storage.kv.delete('game');
        return;
      }
      game.departure = player.name;
      if (game.round) game.round++;
      game.lobby = true;
      game.finished = true;
      game.played = [];
      game.missed = [];
      for (const p of game.players) p.hand = [];
    } else {
      if (!player || message?.round !== game.round) return;
      if (message.action === 'deal' && game.finished && player === game.players[0]) {
        if (game.players.length < 2) return fail('Invite another player first.');
        if (game.round && !game.lobby && !game.missed.length) game.level = Math.min(10, game.level + 1);
        game.finished = false;
        deal(game);
      } else if (message.action === 'play' && !game.finished && player.hand[0] === message.card) {
        play(game, player);
      } else return;
    }
    this.ctx.storage.kv.put('game', game);
    this.ctx.storage.setAlarm(Date.now() + 2 * 60 * 60 * 1000);
    const players = game.players.map(p => ({ name: p.name, count: p.hand.length }));
    for (const peer of this.ctx.getWebSockets()) {
      const index = game.players.findIndex(p => p.id === peer.deserializeAttachment());
      if (index < 0 || peer.readyState !== WebSocket.OPEN) continue;
      peer.send(JSON.stringify({
        players, index, hand: game.players[index].hand, round: game.round,
        lobby: game.lobby, departure: game.departure,
        level: game.level, finished: game.finished, played: game.played, missed: game.missed
      }));
    }
  }

  async alarm() {
    for (const peer of this.ctx.getWebSockets()) peer.close(1000, 'Room expired');
    await this.ctx.storage.deleteAll();
  }
}
