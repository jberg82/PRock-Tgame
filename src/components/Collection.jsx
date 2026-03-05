import { useState } from 'react';
import { useGame, actions } from '../store/GameContext';
import RockDisplay from './RockDisplay';
import RockEditor from './RockEditor';
import { ROCK_TYPES, ROCK_COLORS } from '../data/catalog';

export default function Collection() {
  const { currentPlayer, dispatch } = useGame();
  const [editingRock, setEditingRock] = useState(null);
  const [listingRock, setListingRock] = useState(null);
  const [listPrice, setListPrice] = useState('');
  const [listError, setListError] = useState('');
  const [addingRock, setAddingRock] = useState(false);

  const rocks = currentPlayer?.rocks || [];

  function handleListOnMarketplace(rock) {
    const price = parseInt(listPrice, 10);
    if (!price || price < 1) { setListError('Enter a price of at least 1 ✦'); return; }
    if (price > 9999) { setListError('Max price is 9999 ✦'); return; }
    dispatch(actions.listOnMarketplace(rock.id, price));
    setListingRock(null);
    setListPrice('');
    setListError('');
  }

  function handleAddRock() {
    dispatch(actions.addRock({ name: 'New Rock' }));
    setAddingRock(false);
  }

  if (rocks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🪨</div>
        <h2>No rocks yet!</h2>
        <p>Your collection is empty. Add a new rock to get started.</p>
        <button className="btn btn-primary" onClick={handleAddRock}>
          + Add a Rock
        </button>
      </div>
    );
  }

  return (
    <div className="collection-page">
      <div className="collection-header">
        <h2>Your Rocks <span className="count-badge">{rocks.length}</span></h2>
        <button className="btn btn-primary btn-sm" onClick={handleAddRock}>
          + Add Rock
        </button>
      </div>

      <div className="rock-grid">
        {rocks.map(rock => (
          <div key={rock.id} className="rock-card">
            <RockDisplay rock={rock} size={130} showName />
            <div className="rock-card-info">
              <span className="rock-type-badge">
                {ROCK_TYPES.find(t => t.id === rock.type)?.name || rock.type}
              </span>
            </div>
            <div className="rock-card-actions">
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setEditingRock(rock)}
              >
                ✏️ Customize
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => { setListingRock(rock); setListPrice(''); setListError(''); }}
              >
                🏪 Trade
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Rock Editor Modal */}
      {editingRock && (
        <RockEditor
          rock={editingRock}
          onClose={() => setEditingRock(null)}
        />
      )}

      {/* Marketplace Listing Modal */}
      {listingRock && (
        <div className="editor-overlay" onClick={e => { if (e.target === e.currentTarget) setListingRock(null); }}>
          <div className="modal-sm">
            <div className="editor-header">
              <h2>List on Marketplace</h2>
              <button className="close-btn" onClick={() => setListingRock(null)}>✕</button>
            </div>
            <div style={{ padding: '20px', textAlign: 'center' }}>
              <RockDisplay rock={listingRock} size={120} showName />
              <p style={{ margin: '16px 0 8px', color: '#666' }}>
                Set your asking price in coins. Your rock will be removed from
                your collection until it sells or you cancel the listing.
              </p>
              <div className="price-input-row">
                <input
                  className="name-input"
                  type="number"
                  min="1"
                  max="9999"
                  placeholder="Price in ✦ coins"
                  value={listPrice}
                  onChange={e => { setListPrice(e.target.value); setListError(''); }}
                />
                <span className="coin-suffix">✦</span>
              </div>
              {listError && <p className="error-msg">{listError}</p>}
            </div>
            <div className="editor-footer">
              <button className="btn btn-ghost" onClick={() => setListingRock(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => handleListOnMarketplace(listingRock)}>
                List for Sale
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
