import { useEffect, useMemo, useState } from 'haunted';
import { getPlayerController } from './player-registry.js';

export function usePlayer(id) {
  const player = useMemo(() => getPlayerController(id), [id]);
  const [, render] = useState(0);

  useEffect(() => {
    return player.subscribe(() => {
      render(value => value + 1);
    });
  }, [player]);

  return [player, player.state];
}
