import { useState } from 'react';
import { useGame, actions } from '../store/GameContext';
import RockDisplay from './RockDisplay';
import { ROCK_TYPES } from '../data/catalog';

export default function Marketplace() {
  const { state, dispatch, currentPlayer } = useGame();
  const [flash, setFlash] = useState(null);
  const [confirmBuy, setConfirmBuy] = useState(null);
  const [tab, setTab] = useState('all'); // 'all' | 'mine'

  const listings = state.marketplace || [];
  const myListings = listings.filter(l => l.sellerId === currentPlayer?.id);
  const otherListings = listings.filter(l => l.sellerId !== currentPlayer?.id);
  const displayListings = tab === 'mine' ? myListings : otherListings;

  const coins = currentPlayer?.coins || 0;

  function handleBuy(listing) {
    if (coins < listing.price) {
      showFlash(`Not enough coins! You need ${listing.price - coins} more ✦`, 'error');
      return;
    }
    dispatch(actions.buyFromMarketplace(listing.id));
    showFlash(`You bought ${listing.rock.name}! 🎉`, 'success');
    setConfirmBuy(null);
  }

  function handleCancel(listingId) {
    dispatch(actions.cancelListing(listingId));
    showFlash('Listing cancelled — rock returned to your collection.', 'success');
  }

  function showFlash(msg, type) {
    setFlash({ msg, type });
    setTimeout(() => setFlash(null), 2500);
  }

  return (
    <div className="marketplace-page">
      <div className="shop-header">
        <h2>🏛️ Marketplace</h2>
        <div className="coin-display">
          <span className="coin-icon">✦</span>
          <span className="coin-amount">{coins}</span>
        </div>
      </div>

      {flash && (
        <div className={`flash-msg flash-${flash.type}`}>
          {flash.msg}
        </div>
      )}

      <p className="marketplace-intro">
        Trade rocks with other players! List your rocks from the <strong>Collection</strong> tab,
        or browse what others are selling here.
      </p>

      {/* Tabs */}
      <div className="market-tabs">
        <button
          className={`tab-btn ${tab === 'all' ? 'active' : ''}`}
          onClick={() => setTab('all')}
        >
          Browse ({otherListings.length})
        </button>
        <button
          className={`tab-btn ${tab === 'mine' ? 'active' : ''}`}
          onClick={() => setTab('mine')}
        >
          My Listings ({myListings.length})
        </button>
      </div>

      {displayListings.length === 0 ? (
        <div className="empty-state">
          {tab === 'all' ? (
            <>
              <div className="empty-icon">🏪</div>
              <h3>Nothing for sale yet</h3>
              <p>Other players haven't listed any rocks. Be the first to sell something!</p>
              <p style={{ fontSize: '13px', color: '#999', marginTop: '8px' }}>
                Tip: Go to your Collection, click a rock, and choose "Trade" to list it here.
              </p>
            </>
          ) : (
            <>
              <div className="empty-icon">📋</div>
              <h3>No active listings</h3>
              <p>You haven't listed any rocks for trade. Go to Collection → Trade to list one!</p>
            </>
          )}
        </div>
      ) : (
        <div className="market-grid">
          {displayListings.map(listing => {
            const canAfford = coins >= listing.price;
            const rockType = ROCK_TYPES.find(t => t.id === listing.rock.type);
            const timeAgo = getTimeAgo(listing.listedAt);

            return (
              <div key={listing.id} className="market-card">
                <RockDisplay rock={listing.rock} size={120} showName />
                <div className="market-info">
                  <div className="market-seller">by {listing.sellerName}</div>
                  <div className="market-type">{rockType?.name || listing.rock.type}</div>
                  <div className="market-time">{timeAgo}</div>
                </div>
                <div className="market-price-row">
                  <span className="market-price">{listing.price} ✦</span>
                  {tab === 'mine' ? (
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleCancel(listing.id)}
                    >
                      Cancel
                    </button>
                  ) : (
                    <button
                      className={`btn btn-sm ${canAfford ? 'btn-primary' : 'btn-ghost disabled'}`}
                      onClick={() => setConfirmBuy(listing)}
                      disabled={!canAfford}
                    >
                      {canAfford ? 'Buy' : 'Need ✦'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Buy Confirm Modal */}
      {confirmBuy && (
        <div className="editor-overlay" onClick={e => { if (e.target === e.currentTarget) setConfirmBuy(null); }}>
          <div className="modal-sm">
            <div className="editor-header">
              <h2>Confirm Purchase</h2>
              <button className="close-btn" onClick={() => setConfirmBuy(null)}>✕</button>
            </div>
            <div style={{ padding: '20px', textAlign: 'center' }}>
              <RockDisplay rock={confirmBuy.rock} size={130} showName />
              <p style={{ margin: '16px 0', color: '#555' }}>
                Buy <strong>{confirmBuy.rock.name}</strong> from {confirmBuy.sellerName}
                {' '}for <strong>{confirmBuy.price} ✦</strong>?
              </p>
              <p style={{ fontSize: '13px', color: '#888' }}>
                You'll have {coins - confirmBuy.price} ✦ remaining.
              </p>
            </div>
            <div className="editor-footer">
              <button className="btn btn-ghost" onClick={() => setConfirmBuy(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => handleBuy(confirmBuy)}>
                Buy for {confirmBuy.price} ✦
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function getTimeAgo(timestamp) {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}
