(() => {
  const element = id => document.getElementById(id);
  const roomId = location.hash.slice(1);
  const party = element('party');
  party.onclick = () => {
    location.hash = crypto.randomUUID();
  };
  window.addEventListener('hashchange', () => location.reload());
  if (!/^[a-f0-9-]{36}$/.test(roomId)) return;

  for (const id of ['card', 'next', 'party', 'home', 'share']) element(id).hidden = true;
  const join = element('join');
  const room = element('room');
  const status = element('status');
  const action = element('action');
  const bigCard = element('card');
  room.insertBefore(bigCard, element('hand'));
  let currentCard;
  const share = element('share');
  const rules = element('rules');
  const key = 'mind:' + roomId;
  const id = sessionStorage.getItem(key) || crypto.randomUUID();
  let socket;
  let retry;
  let attempts = 0;
  let name = '';
  const quit = element('quit');
  quit.hidden = false;
  quit.onclick = () => {
    clearTimeout(retry);
    sessionStorage.removeItem(key);
    if (socket) {
      socket.onclose = null;
      socket.onmessage = null;
      if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ action: 'leave' }));
      socket.close();
    }
    location.replace('/mind/');
  };
  status.hidden = false;
  rules.textContent = 'Play your cards in order, lowest first. No hints or planning.';

  function render(game) {
    sessionStorage.setItem(key, id);
    attempts = 0;
    join.hidden = true;
    room.hidden = false;
    const lobby = !game.round || game.lobby;
    share.hidden = !lobby;
    share.textContent = 'Invite players';
    const host = game.index === 0;
    element('players').textContent = game.players.map((player, index) => {
      const label = player.name + (index === game.index ? ' (you)' : '');
      return game.finished ? label : label + ' · ' + player.count;
    }).join(' / ');
    element('history').hidden = lobby;
    const total = game.players.length * game.level;
    const played = game.played.length;
    element('progress').textContent = played ? played + ' of ' + total + ' played' :
      'Waiting for the first play · ' + total + ' cards';
    const cards = game.played.map(({ name, card }) => {
      const tile = document.createElement('span');
      tile.textContent = card;
      tile.title = name + ' played ' + card;
      tile.setAttribute('role', 'img');
      tile.setAttribute('aria-label', tile.title);
      return tile;
    });
    while (!game.finished && cards.length < total) {
      const back = document.createElement('span');
      back.className = 'back';
      back.setAttribute('aria-hidden', 'true');
      cards.push(back);
    }
    element('pile').replaceChildren(...cards);
    bigCard.hidden = !game.hand.length;
    if (currentCard !== game.hand[0]) {
      currentCard = game.hand[0];
      number = currentCard;
      show(Boolean(currentCard));
    }
    element('hand').replaceChildren(...game.hand.slice(1).map(card => {
      const tile = document.createElement('span');
      tile.textContent = card;
      return tile;
    }));
    action.hidden = game.finished && (!host || game.players.length < 2);
    action.disabled = false;
    if (lobby) {
      status.textContent = game.players.length < 2 ? 'Share the link to invite someone.' :
        host ? 'Start when everyone has joined.' : 'Waiting for the host to deal.';
      if (game.departure) status.textContent = game.departure + ' left. ' + status.textContent;
      action.textContent = game.round ? 'Redeal level ' + game.level : 'Deal cards';
    } else if (game.finished) {
      status.textContent = game.missed.length ? 'Missed ' + game.missed.join(', ') + '. Try again.' :
        'Level ' + game.level + ' complete!';
      action.textContent = game.missed.length ? 'Retry level' : 'Next level';
    } else {
      status.textContent = 'Level ' + game.level + ' · ' + (game.hand.length ? 'Your lowest card goes first.' : 'You’re out of cards.');
      action.hidden = !game.hand.length;
      action.textContent = 'Play card';
    }
    action.onclick = () => {
      action.disabled = true;
      socket.send(JSON.stringify({
        action: game.finished ? 'deal' : 'play', round: game.round, card: game.hand[0]
      }));
    };
  }

  function connect() {
    status.textContent = 'Connecting…';
    action.disabled = true;
    socket = new WebSocket('wss://rory-mind.rory-party-appliances.workers.dev/' + roomId);
    socket.onopen = () => socket.send(JSON.stringify({ action: 'join', id, name }));
    socket.onmessage = event => {
      const game = JSON.parse(event.data);
      if (game.error) {
        status.textContent = game.error;
        socket.onclose = null;
        socket.close();
        join.hidden = false;
        join.querySelector('button').disabled = false;
        return;
      }
      render(game);
    };
    socket.onclose = event => {
      action.disabled = true;
      if (event.code === 1000) {
        status.textContent = 'Room closed. Tap Quit game to return to Quick draw.';
        return;
      }
      status.textContent = 'Reconnecting…';
      retry = setTimeout(connect, Math.min(10000, 1000 * 2 ** attempts++));
    };
  }

  join.onsubmit = event => {
    event.preventDefault();
    name = element('name').value.trim();
    if (!name) return;
    join.querySelector('button').disabled = true;
    connect();
  };
  if (sessionStorage.getItem(key)) connect();
  else join.hidden = false;
  window.addEventListener('pagehide', () => {
    clearTimeout(retry);
    if (socket) {
      socket.onclose = null;
      socket.close();
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted && socket) connect();
  });
})();
