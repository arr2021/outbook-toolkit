import { PlayerController } from './player-controller.js';

const players = new Map();

export function getPlayerController(id = 'default') {
  if (!players.has(id)) {
    players.set(id, new PlayerController());
  }

  return players.get(id);
}
