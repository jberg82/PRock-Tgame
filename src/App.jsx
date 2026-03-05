import { useState } from 'react';
import { useGame, actions } from './store/GameContext';
import ProfileSelect from './components/ProfileSelect';
import Collection from './components/Collection';
import Shop from './components/Shop';
import Marketplace from './components/Marketplace';

const NAV_TABS = [
  { id: 'collection', label: '🪨 Collection' },
  { id: 'shop',       label: '🏪 Shop' },
  { id: 'market',     label: '🏛️ Market' },
];

export default function App() {
  const { state, dispatch, currentPlayer } = useGame();
  const [activeTab, setActiveTab] = useState('collection');

  // Not logged in → show profile select
  if (!state.currentPlayerId || !currentPlayer) {
    return <ProfileSelect />;
  }

  return (
    <div className="app">
      {/* Top bar */}
      <header className="app-header">
        <div className="header-left">
          <span className="logo">🪨 PRock-T</span>
        </div>
        <div className="header-center">
          <span className="player-greeting">
            Hi, <strong>{currentPlayer.name}</strong>!
          </span>
        </div>
        <div className="header-right">
          <div className="coin-display">
            <span className="coin-icon">✦</span>
            <span className="coin-amount">{currentPlayer.coins}</span>
          </div>
          <button
            className="btn btn-ghost btn-sm switch-profile-btn"
            onClick={() => dispatch(actions.selectPlayer(null))}
            title="Switch profile"
          >
            Switch
          </button>
        </div>
      </header>

      {/* Nav */}
      <nav className="app-nav">
        {NAV_TABS.map(tab => (
          <button
            key={tab.id}
            className={`nav-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Main content */}
      <main className="app-main">
        {activeTab === 'collection' && <Collection />}
        {activeTab === 'shop'       && <Shop />}
        {activeTab === 'market'     && <Marketplace />}
      </main>
    </div>
  );
}
