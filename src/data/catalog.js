// =============================================================
//  CATALOG.JS — Central content file for PRock-T
//  Add new outfits, backgrounds, and rock types here.
//  Players will NOT lose existing items when you add new ones.
//  To add holiday items: set seasonal to a string tag (e.g. 'halloween')
//  and optionally set availableFrom / availableTo date strings.
// =============================================================

// ── Rock Base Types ──────────────────────────────────────────
export const ROCK_TYPES = [
  { id: 'round',  name: 'Round Rock',  desc: 'A classic, friendly round rock.' },
  { id: 'flat',   name: 'Flat Rock',   desc: 'Great for skipping.' },
  { id: 'tall',   name: 'Tall Rock',   desc: 'Stands proud above the rest.' },
  { id: 'chunky', name: 'Chunky Rock', desc: 'Big, bold, and lovable.' },
  { id: 'heart',  name: 'Heart Rock',  desc: 'Nature\'s little love note.' },
];

// Rock color options
export const ROCK_COLORS = [
  { id: 'grey',    name: 'Classic Grey',  fill: '#848484', shade: '#5e5e5e', highlight: 'rgba(255,255,255,0.28)' },
  { id: 'sandstone', name: 'Sandstone',   fill: '#C4A882', shade: '#9a7d58', highlight: 'rgba(255,255,255,0.28)' },
  { id: 'obsidian', name: 'Obsidian',     fill: '#2d2d3a', shade: '#1a1a24', highlight: 'rgba(255,255,255,0.18)' },
  { id: 'rose',    name: 'Rose Quartz',   fill: '#e8a0b4', shade: '#c4687e', highlight: 'rgba(255,255,255,0.32)' },
  { id: 'jade',    name: 'Jade',          fill: '#5aaa7a', shade: '#3a7a54', highlight: 'rgba(255,255,255,0.28)' },
  { id: 'gold',    name: 'Fool\'s Gold',  fill: '#d4a832', shade: '#9e7a18', highlight: 'rgba(255,255,255,0.30)' },
  { id: 'lavender',name: 'Lavender',      fill: '#9b7ec8', shade: '#6b4e98', highlight: 'rgba(255,255,255,0.28)' },
  { id: 'midnight',name: 'Midnight Blue', fill: '#3a4e8c', shade: '#1e2e5c', highlight: 'rgba(255,255,255,0.20)' },
];

// ── Hats ─────────────────────────────────────────────────────
// seasonal: null = always available | string = seasonal tag
// price: coins cost in the shop (0 = free)
export const HATS = [
  {
    id: 'none', name: 'No Hat', price: 0, seasonal: null,
    desc: 'Au naturel.',
  },
  {
    id: 'tophat', name: 'Top Hat', price: 60, seasonal: null,
    desc: 'Distinguished and dapper.',
  },
  {
    id: 'baseball', name: 'Baseball Cap', price: 40, seasonal: null,
    desc: 'Sporty and casual.',
  },
  {
    id: 'crown', name: 'Royal Crown', price: 120, seasonal: null,
    desc: 'For the royalty in your collection.',
  },
  {
    id: 'flowercrown', name: 'Flower Crown', price: 50, seasonal: null,
    desc: 'Blooming with personality.',
  },
  {
    id: 'hardhat', name: 'Hard Hat', price: 45, seasonal: null,
    desc: 'Safety first!',
  },
  // ── Holiday / Seasonal ────────────────────────────────────
  {
    id: 'santahat', name: 'Santa Hat', price: 30, seasonal: 'christmas',
    desc: 'Ho ho ho!',
  },
  {
    id: 'witchhat', name: 'Witch Hat', price: 30, seasonal: 'halloween',
    desc: 'Hocus pocus!',
  },
  {
    id: 'bunnyears', name: 'Bunny Ears', price: 30, seasonal: 'easter',
    desc: 'Hippity hoppity.',
  },
  {
    id: 'partyhat', name: 'Party Hat', price: 25, seasonal: 'newyear',
    desc: 'Let\'s celebrate!',
  },
  {
    id: 'leprechaunhat', name: 'Leprechaun Hat', price: 30, seasonal: 'stpatricks',
    desc: 'Luck of the rocks!',
  },
  {
    id: 'christmastree', name: 'Xmas Tree Hat', price: 40, seasonal: 'christmas',
    desc: 'A walking Christmas tree.',
  },
  {
    id: 'graduationcap', name: 'Graduation Cap', price: 35, seasonal: 'graduation',
    desc: 'Smart rock!',
  },
  {
    id: 'cowboy', name: 'Cowboy Hat', price: 50, seasonal: null,
    desc: 'Yeehaw!',
  },
  {
    id: 'beanie', name: 'Cozy Beanie', price: 35, seasonal: 'winter',
    desc: 'Warm and fuzzy.',
  },
  {
    id: 'sunhat', name: 'Sun Hat', price: 35, seasonal: 'summer',
    desc: 'Beach vibes.',
  },
];

// ── Glasses ───────────────────────────────────────────────────
export const GLASSES = [
  {
    id: 'none', name: 'No Glasses', price: 0, seasonal: null,
    desc: '20/20 vision.',
  },
  {
    id: 'sunglasses', name: 'Sunglasses', price: 40, seasonal: null,
    desc: 'Too cool for school.',
  },
  {
    id: 'roundglasses', name: 'Round Glasses', price: 45, seasonal: null,
    desc: 'Wizardly wisdom.',
  },
  {
    id: 'heartglasses', name: 'Heart Glasses', price: 50, seasonal: null,
    desc: 'Love is in the air.',
  },
  {
    id: 'starglasses', name: 'Star Glasses', price: 55, seasonal: null,
    desc: 'A star is born.',
  },
  {
    id: 'monocle', name: 'Monocle', price: 65, seasonal: null,
    desc: 'Quite distinguished.',
  },
  {
    id: 'skigoggles', name: 'Ski Goggles', price: 50, seasonal: 'winter',
    desc: 'Ready for the slopes.',
  },
  {
    id: '3dglasses', name: '3D Glasses', price: 35, seasonal: null,
    desc: 'The future is now.',
  },
];

// ── Accessories (scarves, bow ties, etc.) ────────────────────
export const ACCESSORIES = [
  {
    id: 'none', name: 'Nothing', price: 0, seasonal: null,
    desc: 'Simple and clean.',
  },
  {
    id: 'bowtie', name: 'Bow Tie', price: 35, seasonal: null,
    desc: 'Fancy occasion ready.',
  },
  {
    id: 'scarf', name: 'Scarf', price: 40, seasonal: null,
    desc: 'Stylishly wrapped.',
  },
  {
    id: 'lei', name: 'Lei', price: 45, seasonal: null,
    desc: 'Aloha!',
  },
  {
    id: 'cape', name: 'Cape', price: 70, seasonal: null,
    desc: 'Swoosh!',
  },
  {
    id: 'spiderwebs', name: 'Spider Webs', price: 30, seasonal: 'halloween',
    desc: 'Spooky and chic.',
  },
  {
    id: 'tinsel', name: 'Tinsel', price: 30, seasonal: 'christmas',
    desc: 'Sparkle and shine.',
  },
  {
    id: 'heartnecklace', name: 'Heart Necklace', price: 40, seasonal: 'valentines',
    desc: 'For your special rock.',
  },
  {
    id: 'shamrock', name: 'Shamrock Pin', price: 25, seasonal: 'stpatricks',
    desc: 'Lucky charm.',
  },
  {
    id: 'tiara', name: 'Tiara', price: 80, seasonal: null,
    desc: 'Royalty vibes.',
  },
  {
    id: 'medalion', name: 'Gold Medallion', price: 60, seasonal: null,
    desc: 'Bling bling.',
  },
];

// ── Backgrounds ───────────────────────────────────────────────
export const BACKGROUNDS = [
  {
    id: 'plain',    name: 'Plain White',  price: 0,   seasonal: null,
    desc: 'Clean and simple.',
    type: 'gradient', colors: ['#f8f8f8', '#e8e8e8'],
  },
  {
    id: 'pastel',   name: 'Pastel Dream', price: 0,   seasonal: null,
    desc: 'Soft and dreamy.',
    type: 'gradient', colors: ['#FFE8F0', '#E8E0FF'],
  },
  {
    id: 'beach',    name: 'Beach Day',    price: 80,  seasonal: null,
    desc: 'Sun, sand, and surf.',
    type: 'scene', scene: 'beach',
  },
  {
    id: 'forest',   name: 'Enchanted Forest', price: 80, seasonal: null,
    desc: 'Deep in the woods.',
    type: 'scene', scene: 'forest',
  },
  {
    id: 'space',    name: 'Outer Space',  price: 100, seasonal: null,
    desc: 'To infinity and beyond.',
    type: 'scene', scene: 'space',
  },
  {
    id: 'rainbow',  name: 'Rainbow',      price: 70,  seasonal: null,
    desc: 'Over the rainbow.',
    type: 'scene', scene: 'rainbow',
  },
  {
    id: 'city',     name: 'City Skyline', price: 90,  seasonal: null,
    desc: 'Urban rock life.',
    type: 'scene', scene: 'city',
  },
  {
    id: 'underwater', name: 'Underwater', price: 90,  seasonal: null,
    desc: 'Life under the sea.',
    type: 'scene', scene: 'underwater',
  },
  {
    id: 'snowy',    name: 'Snowy Field',  price: 70,  seasonal: 'winter',
    desc: 'Let it snow!',
    type: 'scene', scene: 'snow',
  },
  {
    id: 'haunted',  name: 'Haunted House', price: 70, seasonal: 'halloween',
    desc: 'Bump in the night.',
    type: 'scene', scene: 'haunted',
  },
  {
    id: 'northpole', name: 'North Pole',  price: 70,  seasonal: 'christmas',
    desc: 'Santa\'s workshop.',
    type: 'scene', scene: 'northpole',
  },
  {
    id: 'sunset',   name: 'Sunset Glow',  price: 85,  seasonal: null,
    desc: 'Golden hour.',
    type: 'gradient', colors: ['#FF6B35', '#FF8E53', '#FFCA6B'],
  },
  {
    id: 'galaxy',   name: 'Galaxy',       price: 110, seasonal: null,
    desc: 'Stellar.',
    type: 'gradient', colors: ['#0d0221', '#190b3a', '#2d1b6e'],
  },
  {
    id: 'spring',   name: 'Spring Meadow', price: 70, seasonal: 'spring',
    desc: 'Flowers in bloom.',
    type: 'scene', scene: 'spring',
  },
];

// ── Seasonal Bundles (for easy seasonal drops) ────────────────
// Add a bundle and all its items become purchasable together at a discount
export const SEASONAL_BUNDLES = [
  {
    id: 'halloween2024',
    name: 'Spooky Bundle',
    seasonal: 'halloween',
    items: ['witchhat', 'spiderwebs', 'haunted'],
    bundlePrice: 95,   // cheaper than buying individually (30+30+70 = 130)
    desc: 'Everything you need for a spooky season!',
  },
  {
    id: 'christmas2024',
    name: 'Holiday Bundle',
    seasonal: 'christmas',
    items: ['santahat', 'tinsel', 'northpole'],
    bundlePrice: 95,
    desc: 'Deck the rocks with boughs of holly!',
  },
  {
    id: 'easter2024',
    name: 'Easter Bundle',
    seasonal: 'easter',
    items: ['bunnyears', 'spring'],
    bundlePrice: 75,
    desc: 'Hoppy Easter!',
  },
];

// ── Helper: get item by id across all categories ─────────────
export function getItemById(id) {
  const all = [...HATS, ...GLASSES, ...ACCESSORIES, ...BACKGROUNDS, ...ROCK_TYPES, ...ROCK_COLORS];
  return all.find(item => item.id === id) || null;
}

export function getAllShopItems() {
  return [
    ...HATS.filter(h => h.id !== 'none'),
    ...GLASSES.filter(g => g.id !== 'none'),
    ...ACCESSORIES.filter(a => a.id !== 'none'),
    ...BACKGROUNDS.filter(b => b.id !== 'plain' && b.id !== 'pastel'),
  ];
}
