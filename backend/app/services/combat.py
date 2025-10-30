from ..state import BattleState

class CombatService:
    def __init__(self):
        self.word_list = ["attack", "defend", "heal", "magic", "shield"]  # Example words
    
    def process_word(self, battle_state: BattleState, word: str) -> BattleState:
        if word not in self.word_list:
            return battle_state
            
        damage = len(word) * 2
        battle_state.enemy_hp -= damage
        battle_state.words_typed.append(word)
        
        return battle_state
        
    def process_enemy_tick(self, battle_state: BattleState) -> BattleState:
        battle_state.player_hp -= 5  # Example: enemy does 5 damage per tick
        return battle_state