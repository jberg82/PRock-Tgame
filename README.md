# 🪨 PRock-T — Pet Rock Collector

A browser-based pet rock collecting game. Name your rocks, dress them up, choose backgrounds, and trade them with other players for coins!

## Running the Game

```bash
npm install
npm run dev
```

Then open the URL shown in your terminal (usually http://localhost:5173).

## How to Play

1. **Create a Profile** — Enter your name. You start with 200 ✦ coins and one free rock.
2. **Customize Rocks** — Click a rock → Customize. Change its shape, color, hat, glasses, accessories, and background.
3. **Earn Coins** — Sell rocks you don't want from the editor (Sell button).
4. **Buy Items** — Visit the Shop to buy new outfits and backgrounds with your coins.
5. **Trade** — List rocks on the Marketplace from the Collection tab, or buy rocks other players listed.

## Adding New Holiday Content

Open **`src/data/catalog.js`** — that's the only file you need to edit to add new items.

### Adding a new hat (example: Easter 2025)
```js
// In the HATS array:
{
  id: 'flowerpot', name: 'Flower Pot Hat', price: 35, seasonal: 'easter',
  desc: 'Spring is blooming!',
},
```
Then add its SVG in `src/components/RockDisplay.jsx` inside the `HatLayer` switch statement.

### Adding a bundle
```js
// In SEASONAL_BUNDLES:
{
  id: 'easter2025',
  name: 'Easter 2025 Bundle',
  seasonal: 'easter',
  items: ['bunnyears', 'flowerpot', 'spring'],
  bundlePrice: 80,
  desc: 'Hippity hoppity Easter!',
},
```

**No player data is ever deleted** when you add new items — players simply see new options appear in the Shop.

## Data Storage

All game data is stored in **browser localStorage**. Multiple player profiles can be created on the same device. The Marketplace is shared between all profiles on the same device (simulating multiplayer).

## Project Structure

```
src/
├── data/
│   └── catalog.js         ← ADD NEW ITEMS HERE
├── store/
│   └── GameContext.jsx    ← Game logic & localStorage
├── components/
│   ├── RockDisplay.jsx    ← SVG rock renderer
│   ├── ProfileSelect.jsx  ← Player profiles
│   ├── Collection.jsx     ← Your rocks
│   ├── RockEditor.jsx     ← Customize a rock
│   ├── Shop.jsx           ← Buy outfits/backgrounds
│   └── Marketplace.jsx    ← Trade rocks
├── App.jsx
└── index.css
```
