import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { v4 as uuid } from 'uuid';
import { ROCK_TYPES, ROCK_COLORS } from '../data/catalog';

// ── Storage key & version ─────────────────────────────────────
const STORAGE_KEY = 'procket_game_v1';
const COINS_START = 200; // coins given to new players

// ── Initial State ─────────────────────────────────────────────
function initialState() {
  return {
    players: {},
    currentPlayerId: null,
    marketplace: [],   // shared listing board
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState();
    return JSON.parse(raw);
  } catch {
    return initialState();
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    console.warn('Could not save game state.');
  }
}

// ── Rock factory ─────────────────────────────────────────────
function createRock(overrides = {}) {
  return {
    id: uuid(),
    name: 'My Rock',
    type: ROCK_TYPES[0].id,
    colorId: ROCK_COLORS[0].id,
    outfit: {
      hat: 'none',
      glasses: 'none',
      accessory: 'none',
    },
    backgroundId: 'pastel',
    createdAt: Date.now(),
    ...overrides,
  };
}

// ── Player factory ────────────────────────────────────────────
function createPlayer(name) {
  const id = uuid();
  const starterRock = createRock({ name: `${name}'s Rock` });
  return {
    id,
    name,
    coins: COINS_START,
    rocks: [starterRock],
    ownedItems: ['none', 'plain', 'pastel'], // always own "no item" options
  };
}

// ── Reducer ───────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {

    case 'CREATE_PLAYER': {
      const player = createPlayer(action.name);
      return {
        ...state,
        players: { ...state.players, [player.id]: player },
        currentPlayerId: player.id,
      };
    }

    case 'SELECT_PLAYER':
      return { ...state, currentPlayerId: action.playerId };

    case 'DELETE_PLAYER': {
      const { [action.playerId]: _removed, ...rest } = state.players;
      // Remove their marketplace listings too
      const marketplace = state.marketplace.filter(l => l.sellerId !== action.playerId);
      return {
        ...state,
        players: rest,
        marketplace,
        currentPlayerId: state.currentPlayerId === action.playerId ? null : state.currentPlayerId,
      };
    }

    case 'UPDATE_PLAYER_NAME': {
      const player = state.players[action.playerId];
      return updatePlayer(state, action.playerId, { name: action.name });
    }

    case 'ADD_ROCK': {
      const player = state.players[state.currentPlayerId];
      const rock = createRock(action.rockOverrides || {});
      return updatePlayer(state, state.currentPlayerId, {
        rocks: [...player.rocks, rock],
      });
    }

    case 'UPDATE_ROCK': {
      const player = state.players[state.currentPlayerId];
      const rocks = player.rocks.map(r =>
        r.id === action.rockId ? { ...r, ...action.updates } : r
      );
      return updatePlayer(state, state.currentPlayerId, { rocks });
    }

    case 'DELETE_ROCK': {
      const player = state.players[state.currentPlayerId];
      const rocks = player.rocks.filter(r => r.id !== action.rockId);
      return updatePlayer(state, state.currentPlayerId, { rocks });
    }

    case 'SELL_ROCK_TO_SHOP': {
      // Sell a rock to the shop for coins
      const player = state.players[state.currentPlayerId];
      const rock = player.rocks.find(r => r.id === action.rockId);
      if (!rock) return state;
      const rocks = player.rocks.filter(r => r.id !== action.rockId);
      return updatePlayer(state, state.currentPlayerId, {
        rocks,
        coins: player.coins + action.price,
      });
    }

    case 'BUY_ITEM': {
      // Buy an outfit item or background from the shop
      const player = state.players[state.currentPlayerId];
      if (player.coins < action.price) return state; // can't afford
      if (player.ownedItems.includes(action.itemId)) return state; // already owned
      return updatePlayer(state, state.currentPlayerId, {
        coins: player.coins - action.price,
        ownedItems: [...player.ownedItems, action.itemId],
      });
    }

    case 'BUY_BUNDLE': {
      const player = state.players[state.currentPlayerId];
      if (player.coins < action.price) return state;
      const newItems = action.itemIds.filter(id => !player.ownedItems.includes(id));
      return updatePlayer(state, state.currentPlayerId, {
        coins: player.coins - action.price,
        ownedItems: [...player.ownedItems, ...newItems],
      });
    }

    case 'LIST_ON_MARKETPLACE': {
      const player = state.players[state.currentPlayerId];
      const rock = player.rocks.find(r => r.id === action.rockId);
      if (!rock) return state;

      // Remove from player's collection and list it
      const rocks = player.rocks.filter(r => r.id !== action.rockId);
      const listing = {
        id: uuid(),
        sellerId: player.id,
        sellerName: player.name,
        rock,
        price: action.price,
        listedAt: Date.now(),
      };
      return {
        ...updatePlayer(state, state.currentPlayerId, { rocks }),
        marketplace: [...state.marketplace, listing],
      };
    }

    case 'CANCEL_LISTING': {
      // Return rock to seller
      const listing = state.marketplace.find(l => l.id === action.listingId);
      if (!listing) return state;
      const player = state.players[listing.sellerId];
      if (!player) return state;
      const marketplace = state.marketplace.filter(l => l.id !== action.listingId);
      return {
        ...updatePlayer(state, listing.sellerId, {
          rocks: [...player.rocks, listing.rock],
        }),
        marketplace,
      };
    }

    case 'BUY_FROM_MARKETPLACE': {
      const buyer = state.players[state.currentPlayerId];
      const listing = state.marketplace.find(l => l.id === action.listingId);
      if (!listing || buyer.coins < listing.price) return state;
      if (listing.sellerId === state.currentPlayerId) return state; // can't buy own

      const seller = state.players[listing.sellerId];
      const marketplace = state.marketplace.filter(l => l.id !== action.listingId);

      // Transfer rock to buyer, coins to seller
      let newState = {
        ...state,
        marketplace,
      };
      newState = updatePlayer(newState, buyer.id, {
        coins: buyer.coins - listing.price,
        rocks: [...buyer.rocks, { ...listing.rock }],
      });
      if (seller) {
        newState = updatePlayer(newState, seller.id, {
          coins: seller.coins + listing.price,
        });
      }
      return newState;
    }

    case 'ADD_COINS': {
      const player = state.players[state.currentPlayerId];
      return updatePlayer(state, state.currentPlayerId, {
        coins: player.coins + action.amount,
      });
    }

    default:
      return state;
  }
}

function updatePlayer(state, playerId, updates) {
  return {
    ...state,
    players: {
      ...state.players,
      [playerId]: { ...state.players[playerId], ...updates },
    },
  };
}

// ── Context ───────────────────────────────────────────────────
const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  // Persist on every state change
  useEffect(() => {
    saveState(state);
  }, [state]);

  const currentPlayer = state.players[state.currentPlayerId] || null;

  return (
    <GameContext.Provider value={{ state, dispatch, currentPlayer }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}

// ── Convenience action creators ───────────────────────────────
export const actions = {
  createPlayer: (name) => ({ type: 'CREATE_PLAYER', name }),
  selectPlayer: (playerId) => ({ type: 'SELECT_PLAYER', playerId }),
  deletePlayer: (playerId) => ({ type: 'DELETE_PLAYER', playerId }),
  updatePlayerName: (playerId, name) => ({ type: 'UPDATE_PLAYER_NAME', playerId, name }),
  addRock: (rockOverrides) => ({ type: 'ADD_ROCK', rockOverrides }),
  updateRock: (rockId, updates) => ({ type: 'UPDATE_ROCK', rockId, updates }),
  deleteRock: (rockId) => ({ type: 'DELETE_ROCK', rockId }),
  sellRockToShop: (rockId, price) => ({ type: 'SELL_ROCK_TO_SHOP', rockId, price }),
  buyItem: (itemId, price) => ({ type: 'BUY_ITEM', itemId, price }),
  buyBundle: (itemIds, price) => ({ type: 'BUY_BUNDLE', itemIds, price }),
  listOnMarketplace: (rockId, price) => ({ type: 'LIST_ON_MARKETPLACE', rockId, price }),
  cancelListing: (listingId) => ({ type: 'CANCEL_LISTING', listingId }),
  buyFromMarketplace: (listingId) => ({ type: 'BUY_FROM_MARKETPLACE', listingId }),
  addCoins: (amount) => ({ type: 'ADD_COINS', amount }),
};
