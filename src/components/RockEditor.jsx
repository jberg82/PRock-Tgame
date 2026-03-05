import { useState } from 'react';
import { useGame, actions } from '../store/GameContext';
import { HATS, GLASSES, ACCESSORIES, BACKGROUNDS, ROCK_TYPES, ROCK_COLORS } from '../data/catalog';
import RockDisplay from './RockDisplay';

const TABS = ['Name', 'Rock', 'Hats', 'Glasses', 'Extras', 'Background'];

export default function RockEditor({ rock, onClose }) {
  const { dispatch, currentPlayer } = useGame();
  const [activeTab, setActiveTab] = useState('Name');
  const [localRock, setLocalRock] = useState({ ...rock, outfit: { ...rock.outfit } });
  const [nameInput, setNameInput] = useState(rock.name);
  const [sellConfirm, setSellConfirm] = useState(false);

  const owned = currentPlayer?.ownedItems || [];

  function updateOutfit(key, value) {
    setLocalRock(r => ({ ...r, outfit: { ...r.outfit, [key]: value } }));
  }

  function save() {
    dispatch(actions.updateRock(rock.id, {
      name: nameInput.trim() || 'My Rock',
      type: localRock.type,
      colorId: localRock.colorId,
      outfit: localRock.outfit,
      backgroundId: localRock.backgroundId,
    }));
    onClose();
  }

  function sellToShop() {
    const baseValue = 30;
    const outfitBonus = ['hat', 'glasses', 'accessory'].filter(k => localRock.outfit[k] !== 'none').length * 10;
    const price = baseValue + outfitBonus;
    dispatch(actions.sellRockToShop(rock.id, price));
    onClose();
  }

  const sellPrice = 30 + ['hat', 'glasses', 'accessory']
    .filter(k => localRock.outfit[k] !== 'none').length * 10;

  return (
    <div className="editor-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="editor-modal">
        <div className="editor-header">
          <h2>Customize Rock</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="editor-body">
          {/* Preview */}
          <div className="editor-preview">
            <RockDisplay rock={{ ...localRock, name: nameInput }} size={140} showName />
          </div>

          {/* Tabs */}
          <div className="editor-tabs">
            {TABS.map(tab => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="editor-panel">
            {activeTab === 'Name' && (
              <div className="panel-name">
                <label>Rock Name</label>
                <input
                  className="name-input"
                  value={nameInput}
                  onChange={e => setNameInput(e.target.value)}
                  maxLength={24}
                  placeholder="Name your rock..."
                  autoFocus
                />
                <p className="hint">Give your rock a unique personality!</p>
              </div>
            )}

            {activeTab === 'Rock' && (
              <>
                <div className="panel-section">
                  <label>Rock Shape</label>
                  <div className="option-grid">
                    {ROCK_TYPES.map(rt => (
                      <button
                        key={rt.id}
                        className={`option-btn ${localRock.type === rt.id ? 'selected' : ''}`}
                        onClick={() => setLocalRock(r => ({ ...r, type: rt.id }))}
                        title={rt.desc}
                      >
                        {rt.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="panel-section">
                  <label>Rock Color</label>
                  <div className="color-grid">
                    {ROCK_COLORS.map(col => (
                      <button
                        key={col.id}
                        className={`color-btn ${localRock.colorId === col.id ? 'selected' : ''}`}
                        style={{ backgroundColor: col.fill, borderColor: col.shade }}
                        onClick={() => setLocalRock(r => ({ ...r, colorId: col.id }))}
                        title={col.name}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'Hats' && (
              <OutfitPicker
                items={HATS}
                selected={localRock.outfit.hat}
                owned={owned}
                onChange={v => updateOutfit('hat', v)}
              />
            )}

            {activeTab === 'Glasses' && (
              <OutfitPicker
                items={GLASSES}
                selected={localRock.outfit.glasses}
                owned={owned}
                onChange={v => updateOutfit('glasses', v)}
              />
            )}

            {activeTab === 'Extras' && (
              <OutfitPicker
                items={ACCESSORIES}
                selected={localRock.outfit.accessory}
                owned={owned}
                onChange={v => updateOutfit('accessory', v)}
              />
            )}

            {activeTab === 'Background' && (
              <BgPicker
                items={BACKGROUNDS}
                selected={localRock.backgroundId}
                owned={owned}
                onChange={v => setLocalRock(r => ({ ...r, backgroundId: v }))}
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="editor-footer">
          {sellConfirm ? (
            <div className="sell-confirm">
              <span>Sell for <strong>{sellPrice} ✦</strong>? You'll lose this rock!</span>
              <button className="btn btn-danger btn-sm" onClick={sellToShop}>Sell it!</button>
              <button className="btn btn-ghost btn-sm" onClick={() => setSellConfirm(false)}>Cancel</button>
            </div>
          ) : (
            <>
              <button className="btn btn-danger" onClick={() => setSellConfirm(true)}>
                Sell ({sellPrice} ✦)
              </button>
              <div style={{ flex: 1 }} />
              <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={save}>Save Changes</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function OutfitPicker({ items, selected, owned, onChange }) {
  return (
    <div className="outfit-picker">
      {items.map(item => {
        const isOwned = owned.includes(item.id) || item.price === 0;
        const isSelected = selected === item.id;
        return (
          <button
            key={item.id}
            className={`outfit-option ${isSelected ? 'selected' : ''} ${!isOwned ? 'locked' : ''}`}
            onClick={() => isOwned && onChange(item.id)}
            title={isOwned ? item.desc : `Not owned — buy in Shop (${item.price} ✦)`}
          >
            <span className="outfit-name">{item.name}</span>
            {item.seasonal && <span className="seasonal-tag">{item.seasonal}</span>}
            {!isOwned && <span className="lock-icon">🔒</span>}
            {item.price === 0 && item.id !== 'none' && <span className="free-tag">FREE</span>}
          </button>
        );
      })}
    </div>
  );
}

function BgPicker({ items, selected, owned, onChange }) {
  return (
    <div className="bg-picker">
      {items.map(bg => {
        const isOwned = owned.includes(bg.id) || bg.price === 0;
        const isSelected = selected === bg.id;
        const previewStyle = bg.type === 'gradient'
          ? { background: `linear-gradient(to bottom, ${bg.colors[0]}, ${bg.colors[bg.colors.length - 1]})` }
          : { background: getBgPreviewColor(bg.scene) };

        return (
          <button
            key={bg.id}
            className={`bg-option ${isSelected ? 'selected' : ''} ${!isOwned ? 'locked' : ''}`}
            onClick={() => isOwned && onChange(bg.id)}
            title={isOwned ? bg.desc : `Not owned — buy in Shop (${bg.price} ✦)`}
          >
            <div className="bg-swatch" style={previewStyle} />
            <span className="bg-name">{bg.name}</span>
            {bg.seasonal && <span className="seasonal-tag">{bg.seasonal}</span>}
            {!isOwned && <span className="lock-icon">🔒</span>}
          </button>
        );
      })}
    </div>
  );
}

function getBgPreviewColor(scene) {
  const colors = {
    beach: '#87CEEB', forest: '#8DC3A7', space: '#0a0a1a', rainbow: '#E8F4FD',
    city: '#90A4AE', underwater: '#006994', snow: '#E3F2FD', haunted: '#1a0a2e',
    northpole: '#BBDEFB', spring: '#C8E6C9',
  };
  return colors[scene] || '#f0e6ff';
}
