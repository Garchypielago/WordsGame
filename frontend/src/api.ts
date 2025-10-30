const API_URL = 'http://localhost:8000';

export interface BattleState {
  player_hp: number;
  enemy_hp: number;
  words_typed: string[];
  current_word: string;
  time_remaining: number;
}

export async function createRun() {
  const response = await fetch(`${API_URL}/sessions/runs`, {
    method: 'POST'
  });
  return response.json();
}

export async function processWord(word: string, state: BattleState) {
  const response = await fetch(`${API_URL}/actions/word/${word}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(state)
  });
  return response.json();
}

export class WebSocketClient {
  private ws: WebSocket;
  
  constructor(runId: number, onMessage: (data: BattleState) => void) {
    this.ws = new WebSocket(`ws://localhost:8000/ws/${runId}`);
    
    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      onMessage(data);
    };
  }
  
  close() {
    this.ws.close();
  }
}