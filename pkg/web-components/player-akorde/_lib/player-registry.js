import { PlayerController } from './player-controller.js';

const players = new Map();

export function getPlayerController(id = 'default') {
  if (!players.has(id)) {
    players.set(id, {
      controller: new PlayerController(),
      refs: 0
    });
  }

  const entry = players.get(id);
  entry.refs += 1;
  return entry.controller;
}

export function releasePlayerController(id = 'default') {
  const entry = players.get(id);
  if (!entry) {
    return;
  }

  entry.refs -= 1;

  if (entry.refs <= 0) {
    // Free the registry slot when no component is using this controller.
    entry.controller.stop();
    players.delete(id);
  }
}
