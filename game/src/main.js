// PRISMWRIGHT main — screens + input. Keys 1/2/3 decide the priced
// options, E ends the turn blind, C codex, L ledger, R reset.
// Mouse clicks the option cards. Classic script, file:// offline.
(function () {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  let screen = 'cover';
  function draw() {
    if (screen === 'cover') drawCover(ctx);
    else if (screen === 'resolved') drawResolved(ctx);
    else if (screen === 'codex') drawCodex(ctx);
    else if (screen === 'ledger') drawLedger(ctx);
  }
  function decide(n) {
    const options = pricedOptions();
    screen = 'resolved';
    draw();
    ctx.fillStyle = 'rgba(38,50,56,.92)';
    rr(ctx, 212, 470, 600, 64, 12); ctx.fill();
    text(ctx, 'YOU CHOSE ' + n + ' · ' + options[n - 1].verb,
      512, 492, 19, '#ffd54f', 'center', 900);
    text(ctx, options[n - 1].result + ' — R to reset',
      512, 518, 15, '#ffffff', 'center', 800);
  }
  document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === '1' || key === '2' || key === '3') decide(Number(key));
    else if (key === 'e') {
      const blind = blindEndTurn();
      screen = 'resolved'; draw();
      ctx.fillStyle = 'rgba(183,28,28,.94)';
      rr(ctx, 212, 470, 600, 64, 12); ctx.fill();
      text(ctx, 'BLIND END TURN — PIP TAKES ' + blind.damage + ' AND DIES',
        512, 492, 19, '#ffffff', 'center', 900);
      text(ctx, blind.note + ' — R to reset', 512, 518, 15, '#ffcdd2', 'center', 800);
    }
    else if (key === 'c') { screen = 'codex'; draw(); }
    else if (key === 'l') { screen = 'ledger'; draw(); }
    else if (key === 'r') { screen = 'cover'; draw(); }
  });
  canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * 1024 / rect.width;
    const y = (event.clientY - rect.top) * 640 / rect.height;
    if (screen === 'cover' && y > 462 && y < 566) {
      const n = Math.floor((x - 14) / 336) + 1;
      if (n >= 1 && n <= 3) decide(n);
    } else if (screen !== 'cover') { screen = 'cover'; draw(); }
  });
  const params = new URLSearchParams(location.search);
  if (params.get('screen')) screen = params.get('screen');
  draw();
})();
