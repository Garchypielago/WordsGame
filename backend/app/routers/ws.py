from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from ..services.combat import CombatService
from ..state import BattleState
import asyncio

router = APIRouter()
combat_service = CombatService()

@router.websocket("/ws/{run_id}")
async def websocket_endpoint(websocket: WebSocket, run_id: int):
    await websocket.accept()
    battle_state = BattleState()
    
    try:
        while True:
            # Enemy tick every 4 seconds
            await asyncio.sleep(4)
            battle_state = combat_service.process_enemy_tick(battle_state)
            
            # Send updated state
            await websocket.send_json(battle_state.__dict__)
            
            if battle_state.player_hp <= 0:
                break
                
    except WebSocketDisconnect:
        pass