# PRISMWRIGHT clash=6x(hue-distance): Mother Prism fires blue, red Pip 11HP takes 12 dies unless repaint, mix green shield or lens-split onto boss 18; 96 maps/24 classes/144 skills/288 stars

[![make.fun bounty](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-prismwright-r46-entry/rank.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-prismwright-r46-entry/reward.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)

Every tile is a colour, and three exact laws interlock on all of
them: connected same-hue tiles form a **pool** that feeds shots and
shields by its size; a beam hurts **6 x hue-distance** on the
6-hue wheel; **mixing** primaries (yellow+blue=green) creates a new
pool that re-prices every shot and beam touching it. Six verbs work
the same colours: PAINT, MIX, LENS, BLEACH, STAIN, SPLIT. No dice,
no hit%: every intent is printed exact before you confirm.

The cover decision (map 73 of 96, turn 9): Mother Prism, the giant
white crystal, splits her beam and fires blue at Pip the red fox,
11 HP on a blue pool of 6. Distance 2, clash 6x2=12.

- **Blind END TURN** — Pip is **DEAD** and his red pool of 5
  bleaches grey. Blind pressing is negative-EV.
- **1 REPAINT** — Pip turns blue: distance 0, beam 0, untouched.
  Price: red pool lost, his shot drops 10->5, repaint spent 3 turns.
- **2 MIX** — Sora pours yellow into the blue pool: green pool 6
  shields 6 of 12, Pip 11->5. Price: Sora empties her yellow pool,
  her shot drops 11->5.
- **3 LENS-SPLIT** — Bram splits the beam: Pip takes half, 11->5,
  and the reflected 12 + violet pool 6 = 18 hits Mother Prism,
  60->42. Price: lens cracks, Bram rooted, next beam unsplit 12.

8 galleries, 96 maps, 24 classes, 144 skills, 72 relics, 16 bosses,
28 terrains, 288 stars — every count is an array in
`game/src/data.js`, every number on the sheet comes from
`game/src/sim.js` (`pricedOptions()`), node-verified.

## Play

Open `game/index.html` in desktop Chrome (static, offline, no
network). **1/2/3** decide the priced options, **E** ends the
turn blind, **C** codex, **L** campaign ledger, **R** reset.
Mouse clicks the option cards.

MIT licensed. Built for the make.fun turn-based tactics bounty above.
