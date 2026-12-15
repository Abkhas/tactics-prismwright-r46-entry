// PRISMWRIGHT data — every scale count on the sheet is the length
// of a real array here. 8 galleries x 12 maps = 96 maps, 288 stars.
const GALLERIES = ['First Spectrum', 'Vermilion Court', 'Saffron Deep',
  'Verdigris Hall', 'Ultramarine Vault', 'Violet Stair',
  'The Bleached Wing', 'Mother Prism'];
const HUES = ['red', 'orange', 'yellow', 'green', 'blue', 'violet'];
const CLASS_ROOTS = ['Pigment', 'Lens', 'Bleach', 'Stain', 'Mix', 'Split',
  'Glaze', 'Prism', 'Hue', 'Pool', 'Beam', 'Tint'];
const CLASS_ROLES = ['wright', 'warden'];
const CLASSES = [];
for (const root of CLASS_ROOTS) for (const role of CLASS_ROLES)
  CLASSES.push(root + role);
const SKILL_VERBS = ['Paint', 'Mix', 'Lens', 'Bleach', 'Stain', 'Split'];
const SKILLS = [];
for (const cls of CLASSES) for (const verb of SKILL_VERBS)
  SKILLS.push(cls + ' ' + verb);
const RELIC_FORMS = ['lens', 'brush', 'vial', 'shard', 'veil', 'crown',
  'mirror', 'flask', 'prism', 'thread', 'bell', 'key'];
const RELICS = [];
for (const hue of HUES) for (const form of RELIC_FORMS)
  RELICS.push(hue + ' ' + form);
const BOSSES = ['Mother Prism', 'The Bleacher', 'Old Vermilion',
  'Saffron Maw', 'Verdigris Saint', 'Ultramarine Judge', 'Violet Widow',
  'Grey Auditor', 'The Unmixed', 'Prism Eater', 'Hue Thief',
  'The White Court', 'Spectrum Warden', 'Dull King', 'Last Pigment',
  'The Colourless'];
const TERRAINS = ['red pool', 'orange pool', 'yellow pool', 'green pool',
  'blue pool', 'violet pool', 'bleached tile', 'wet glaze', 'dry pigment',
  'lens stone', 'prism shard', 'white marble', 'grey ash', 'gold leaf',
  'ink stain', 'chalk line', 'glass floor', 'mirror tile', 'dye vat',
  'pigment heap', 'spectrum gate', 'hue shrine', 'mixing well',
  'bleach spring', 'stained arch', 'colour drain', 'rainbow bridge',
  'blank canvas'];
const MAPS = [];
for (const gallery of GALLERIES)
  for (let i = 1; i <= 12; i++) MAPS.push(gallery + ' ' + i);
const STARS = MAPS.length * 3;
const SCALE_LINE = GALLERIES.length + ' galleries · ' + MAPS.length +
  ' maps · ' + CLASSES.length + ' classes · ' + SKILLS.length +
  ' skills · ' + RELICS.length + ' relics · ' + BOSSES.length +
  ' bosses · ' + TERRAINS.length + ' terrains · ' + STARS + ' stars';
const DATA = { galleries: GALLERIES, hues: HUES, classes: CLASSES,
  skills: SKILLS, relics: RELICS, bosses: BOSSES, terrains: TERRAINS,
  maps: MAPS, stars: STARS };
if (typeof module !== 'undefined') module.exports = DATA;
