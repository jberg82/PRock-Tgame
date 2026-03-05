import { useState } from 'react';
import { useGame, actions } from '../store/GameContext';
import { HATS, GLASSES, ACCESSORIES, BACKGROUNDS, SEASONAL_BUNDLES, getAllShopItems } from '../data/catalog';

const SHOP_TABS = ['All', 'Hats', 'Glasses', 'Extras', 'Backgrounds', 'Bundles', 'Seasonal'];

function getItemCategory(item) {
  if (HATS.find(h => h.id === item.id)) return 'Hats';
  if (GLASSES.find(g => g.id === item.id)) return 'Glasses';
  if (ACCESSORIES.find(a => a.id === item.id)) return 'Extras';
  if (BACKGROUNDS.find(b => b.id === item.id)) return 'Backgrounds';
  return 'Other';
}

export default function Shop() {
  const { currentPlayer, dispatch } = useGame();
  const [activeTab, setActiveTab] = useState('All');
  const [buying, setBuying] = useState(null);
  const [flash, setFlash] = useState(null); // { msg, type }

  const coins = currentPlayer?.coins || 0;
  const owned = currentPlayer?.ownedItems || [];

  const allItems = getAllShopItems();

  function filterItems(items) {
    switch (activeTab) {
      case 'All': return items.filter(i => !i.seasonal);
      case 'Seasonal': return items.filter(i => i.seasonal);
      case 'Bundles': return [];
      default: return items.filter(i => getItemCategory(i) === activeTab && !i.seasonal);
    }
  }

  function handleBuy(item) {
    if (owned.includes(item.id)) return;
    if (coins < item.price) {
      showFlash(`Not enough coins! You need ${item.price - coins} more ✦`, 'error');
      return;
    }
    dispatch(actions.buyItem(item.id, item.price));
    showFlash(`You bought ${item.name}! 🎉`, 'success');
    setBuying(null);
  }

  function handleBuyBundle(bundle) {
    const alreadyOwnedAll = bundle.items.every(id => owned.includes(id));
    if (alreadyOwnedAll) return;
    if (coins < bundle.bundlePrice) {
      showFlash(`Not enough coins! You need ${bundle.bundlePrice - coins} more ✦`, 'error');
      return;
    }
    dispatch(actions.buyBundle(bundle.items, bundle.bundlePrice));
    showFlash(`You got the ${bundle.name}! 🎉`, 'success');
  }

  function showFlash(msg, type) {
    setFlash({ msg, type });
    setTimeout(() => setFlash(null), 2500);
  }

  const displayItems = activeTab === 'Bundles' ? [] : filterItems(allItems);
  const displayBundles = activeTab === 'Bundles' || activeTab === 'Seasonal' ? SEASONAL_BUNDLES : [];

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h2>🏪 Rock Shop</h2>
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

      {/* Earn coins tip */}
      <div className="earn-tip">
        💡 Sell rocks from your collection to earn coins, then spend them here!
      </div>

      {/* Tabs */}
      <div className="shop-tabs">
        {SHOP_TABS.map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Bundles */}
      {displayBundles.length > 0 && (
        <div className="bundle-section">
          <h3>Seasonal Bundles</h3>
          <div className="bundle-grid">
            {displayBundles.map(bundle => {
              const alreadyOwnedAll = bundle.items.every(id => owned.includes(id));
              const partiallyOwned = !alreadyOwnedAll && bundle.items.some(id => owned.includes(id));
              return (
                <div key={bundle.id} className={`bundle-card ${alreadyOwnedAll ? 'owned' : ''}`}>
                  <div className="bundle-tag">{bundle.seasonal}</div>
                  <h4>{bundle.name}</h4>
                  <p className="bundle-desc">{bundle.desc}</p>
                  <div className="bundle-items">
                    {bundle.items.map(itemId => {
                      const item = [...HATS, ...GLASSES, ...ACCESSORIES, ...BACKGROUNDS].find(i => i.id === itemId);
                      return (
                        <span key={itemId} className={`bundle-item-tag ${owned.includes(itemId) ? 'owned' : ''}`}>
                          {item?.name || itemId}
                          {owned.includes(itemId) && ' ✓'}
                        </span>
                      );
                    })}
                  </div>
                  <div className="bundle-footer">
                    {alreadyOwnedAll ? (
                      <span className="owned-label">Already owned ✓</span>
                    ) : (
                      <>
                        <span className="bundle-price">{bundle.bundlePrice} ✦</span>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleBuyBundle(bundle)}
                          disabled={coins < bundle.bundlePrice}
                        >
                          {coins < bundle.bundlePrice ? 'Need more ✦' : 'Buy Bundle'}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Item Grid */}
      {displayItems.length > 0 && (
        <div className="shop-grid">
          {displayItems.map(item => {
            const isOwned = owned.includes(item.id);
            const canAfford = coins >= item.price;
            return (
              <div key={item.id} className={`shop-item ${isOwned ? 'owned' : ''}`}>
                <div className="shop-item-name">{item.name}</div>
                {item.seasonal && (
                  <div className="seasonal-tag">{item.seasonal}</div>
                )}
                <div className="shop-item-desc">{item.desc}</div>
                <div className="shop-item-footer">
                  {isOwned ? (
                    <span className="owned-label">Owned ✓</span>
                  ) : (
                    <>
                      <span className="shop-price">{item.price} ✦</span>
                      <button
                        className={`btn btn-sm ${canAfford ? 'btn-primary' : 'btn-ghost disabled'}`}
                        onClick={() => handleBuy(item)}
                        disabled={!canAfford}
                      >
                        {canAfford ? 'Buy' : 'Need more ✦'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {displayItems.length === 0 && displayBundles.length === 0 && (
        <div className="empty-state">
          <p>No items in this category yet.</p>
        </div>
      )}
    </div>
  );
}
