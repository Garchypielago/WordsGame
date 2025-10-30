from fastapi import APIRouter, Depends
from ..services.combat import CombatService
from ..state import BattleState
from ..schemas import BattleState as BattleStateSchema

router = APIRouter(prefix="/actions")
combat_service = CombatService()

@router.post("/word/{word}")
def process_word(word: str, battle_state: BattleState) -> BattleStateSchema:
    updated_state = combat_service.process_word(battle_state, word)
    return BattleStateSchema(**updated_state.__dict__)