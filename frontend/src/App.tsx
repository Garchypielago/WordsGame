import React, { useEffect } from 'react';
import { useStore } from './store';
import Map from './ui/Map';
import Battle from './ui/Battle';
import PhaserGame from './game/PhaserGame';

function App() {
  const gameState = useStore(state => state.gameState);
  
  useEffect(() => {
    // Initialize Phaser game
    const game = new PhaserGame();
    return () => {
      game.destroy(true);
    };
  }, []);

  return (
    <div className="app">
      <Map />
      {gameState === 'battle' && <Battle />}
    </div>
  );
}

export default App;