import React from 'react';
import { useStore } from '../store';

const Map: React.FC = () => {
  const runId = useStore(state => state.runId);
  const gameState = useStore(state => state.gameState);
  const setGameState = useStore(state => state.setGameState);

  const nodes = [
    { id: 1, label: 'Start' },
    { id: 2, label: 'Battle 1' },
    { id: 3, label: 'Battle 2' },
    { id: 4, label: 'Final' }
  ];

  return (
    <div className="map">
      {nodes.map((node) => (
        <div 
          key={node.id}
          className={`node ${gameState === 'battle' ? 'active' : ''}`}
          onClick={() => setGameState('battle')}
        >
          {node.label}
        </div>
      ))}
    </div>
  );
};

export default Map;