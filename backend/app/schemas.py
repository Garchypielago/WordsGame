from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional

class RunCreate(BaseModel):
    pass

class RunResponse(BaseModel):
    id: int
    created_at: datetime
    completed: bool
    score: int

class SessionCreate(BaseModel):
    run_id: int

class SessionResponse(BaseModel):
    id: int
    run_id: int
    started_at: datetime
    active: bool

class BattleState(BaseModel):
    player_hp: int
    enemy_hp: int
    words_typed: List[str]
    current_word: str
    time_remaining: float