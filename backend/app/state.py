from enum import Enum
from dataclasses import dataclass
from typing import List

class GameState(Enum):
    IDLE = "idle"
    BATTLE = "battle"
    VICTORY = "victory"
    DEFEAT = "defeat"

@dataclass
class BattleState:
    player_hp: int = 100
    enemy_hp: int = 100
    words_typed: List[str] = None
    current_word: str = ""
    time_remaining: float = 0.0
    
    def __post_init__(self):
        if self.words_typed is None:
            self.words_typed = []