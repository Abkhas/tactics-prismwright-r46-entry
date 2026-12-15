// PRISMWRIGHT sim — three interlocking exact laws, no dice.
// 1 POOL: connected same-hue tiles are one pool; standing in your
//   pool adds its size to your shot and shields you by its size.
// 2 CLASH: a beam hurts 6 x hue-distance on the 6-hue wheel
//   (red0 orange1 yellow2 green3 blue4 violet5, distance 0-3).
// 3 MIX: pouring one primary into another makes the secondary
//   (yellow+blue=green) — a new pool that shields and re-prices
//   every shot and beam touching it. Bleach erases a pool.
function hueDistance(a, b) {
  const d = Math.abs(a - b) % 6;
  return Math.min(d, 6 - d);
}
function beamDamage(unitHue, beamHue) {
  return 6 * hueDistance(unitHue, beamHue);
}
// Cover state: map 73 of 96, turn 9. Mother Prism splits her white
// beam and fires BLUE (4) at Pip the red fox (0), 11 HP, standing
// on a blue pool of 6. Distance 2, clash 6x2 = 12. Pip dies blind.
const COVER = {
  pip: { hue: 0, hp: 11, pool: 5, shot: 10 },
  beamHue: 4,
  bluePool: 6, greenPool: 6, violetPool: 6, yellowPool: 6,
  bossHp: 60,
  wrenShot: 5 + 6,
};
function blindEndTurn() {
  const dmg = beamDamage(COVER.pip.hue, COVER.beamHue);
  return { damage: dmg, pipHp: COVER.pip.hp - dmg, dead: dmg >= COVER.pip.hp,
    note: 'Pip dies and his red pool of 5 bleaches grey' };
}
function pricedOptions() {
  const clash = beamDamage(COVER.pip.hue, COVER.beamHue); // 12
  return [
    { verb: 'REPAINT PIP BLUE',
      line: 'distance 2->0 · beam 6x0=0',
      result: 'Pip 11 HP untouched, still on blue pool 6',
      price: 'price: red pool 5 lost · shot 10->5 · spent 3 turns' },
    { verb: 'MIX YELLOW+BLUE=GREEN',
      line: 'green pool 6 shields ' + COVER.greenPool + ' of ' + clash,
      result: 'Pip takes ' + (clash - COVER.greenPool) + ' · 11->' +
        (COVER.pip.hp - (clash - COVER.greenPool)),
      price: 'price: Sora empties yellow pool 6, her shot 11->5' },
    { verb: 'LENS-SPLIT THE BEAM',
      line: 'Pip half ' + clash / 2 + ' · reflected ' + clash + '+pool ' + COVER.violetPool + '=' + (clash + COVER.violetPool),
      result: 'Pip 11->' + (COVER.pip.hp - clash / 2) +
        ' · Mother Prism ' + COVER.bossHp + '->' +
        (COVER.bossHp - clash - COVER.violetPool),
      price: 'price: lens cracks · Bram rooted · next beam 12' },
  ];
}
if (typeof module !== 'undefined')
  module.exports = { hueDistance, beamDamage, blindEndTurn, pricedOptions, COVER };
