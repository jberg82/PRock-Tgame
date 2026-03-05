import { useState } from 'react';
import { useGame, actions } from '../store/GameContext';

export default function ProfileSelect() {
  const { state, dispatch } = useGame();
  const [newName, setNewName] = useState('');
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const players = Object.values(state.players);

  function handleCreate(e) {
    e.preventDefault();
    const name = newName.trim();
    if (!name) { setError('Please enter a name!'); return; }
    if (name.length > 20) { setError('Name must be 20 characters or less.'); return; }
    if (players.find(p => p.name.toLowerCase() === name.toLowerCase())) {
      setError('That name is already taken!');
      return;
    }
    dispatch(actions.createPlayer(name));
    setNewName('');
    setError('');
  }

  function handleSelect(playerId) {
    dispatch(actions.selectPlayer(playerId));
  }

  function handleDelete(playerId) {
    dispatch(actions.deletePlayer(playerId));
    setConfirmDelete(null);
  }

  return (
    <div className="profile-select">
      <div className="profile-header">
        <div className="rock-logo">🪨</div>
        <h1>PRock-T</h1>
        <p className="tagline">Collect, dress up &amp; trade your pet rocks!</p>
      </div>

      {players.length > 0 && (
        <div className="player-list">
          <h2>Choose your profile</h2>
          {players.map(player => (
            <div key={player.id} className="player-card">
              <button
                className="player-card-btn"
                onClick={() => handleSelect(player.id)}
              >
                <span className="player-avatar">🪨</span>
                <div className="player-info">
                  <span className="player-name">{player.name}</span>
                  <span className="player-meta">
                    {player.rocks.length} rock{player.rocks.length !== 1 ? 's' : ''} · {player.coins} ✦
                  </span>
                </div>
                <span className="play-arrow">▶</span>
              </button>
              {confirmDelete === player.id ? (
                <div className="confirm-delete">
                  <span>Delete {player.name}?</span>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(player.id)}>Yes, delete</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setConfirmDelete(null)}>Cancel</button>
                </div>
              ) : (
                <button
                  className="delete-profile-btn"
                  onClick={() => setConfirmDelete(player.id)}
                  title="Delete profile"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="create-profile">
        <h2>{players.length === 0 ? 'Create your first profile' : 'New profile'}</h2>
        <form onSubmit={handleCreate} className="create-form">
          <input
            className="name-input"
            type="text"
            placeholder="Enter your name..."
            value={newName}
            onChange={e => { setNewName(e.target.value); setError(''); }}
            maxLength={20}
            autoFocus={players.length === 0}
          />
          <button type="submit" className="btn btn-primary">
            Create Profile
          </button>
        </form>
        {error && <p className="error-msg">{error}</p>}
        <p className="starter-note">
          New profiles start with <strong>200 ✦ coins</strong> and 1 free rock!
        </p>
      </div>
    </div>
  );
}
