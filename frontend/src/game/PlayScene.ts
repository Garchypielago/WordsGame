import 'phaser';
import { useStore } from '../store';

export default class PlayScene extends Phaser.Scene {
  private playerHealthText!: Phaser.GameObjects.Text;
  private enemyHealthText!: Phaser.GameObjects.Text;
  private timerText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: 'PlayScene' });
  }

  create() {
    // Add health bars and timer text
    this.playerHealthText = this.add.text(16, 16, 'Player HP: 100', {
      fontSize: '32px',
      color: '#fff'
    });

    this.enemyHealthText = this.add.text(16, 64, 'Enemy HP: 100', {
      fontSize: '32px',
      color: '#fff'
    });

    this.timerText = this.add.text(16, 112, 'Time: 4.0', {
      fontSize: '32px',
      color: '#fff'
    });
  }

  update() {
    const battleState = useStore.getState().battleState;
    if (!battleState) return;

    this.playerHealthText.setText(`Player HP: ${battleState.player_hp}`);
    this.enemyHealthText.setText(`Enemy HP: ${battleState.enemy_hp}`);
    this.timerText.setText(`Time: ${battleState.time_remaining.toFixed(1)}`);
  }
}