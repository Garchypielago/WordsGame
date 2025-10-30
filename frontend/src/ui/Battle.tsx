import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { processWord, WebSocketClient } from '../api';

const Battle: React.FC = () => {
  const [input, setInput] = useState('');
  const runId = useStore(state => state.runId);
  const battleState = useStore(state => state.battleState);
  const setBattleState = useStore(state => state.setBattleState);

  useEffect(() => {
    if (!runId) return;

    const wsClient = new WebSocketClient(runId, (data) => {
      setBattleState(data);
    });

    return () => wsClient.close();
  }, [runId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!battleState) return;

    const updatedState = await processWord(input, battleState);
    setBattleState(updatedState);
    setInput('');
  };

  return (
    <div className="battle">
      <div className="stats">
        <div>Player HP: {battleState?.player_hp}</div>
        <div>Enemy HP: {battleState?.enemy_hp}</div>
      </div>
      
      <div className="log">
        {battleState?.words_typed.map((word, i) => (
          <div key={i}>{word}</div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a word..."
        />
        <button type="submit">Attack!</button>
      </form>
    </div>
  );
};

export default Battle;