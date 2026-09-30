import { useEffect, useMemo, useState } from 'haunted';
import {
  getPlayerController,
  releasePlayerController
} from './player-registry.js';

export function usePlayer(id, { trackProgress = true } = {}) {
  const player = useMemo(() => getPlayerController(id), [id]);
  const [, render] = useState(0);

  useEffect(() => {
    let prevState = player.state;

    const unsubscribe = player.subscribe(() => {
      const nextState = player.state;
      const isProgressOnlyUpdate =
        prevState.playlist === nextState.playlist &&
        prevState.index === nextState.index &&
        prevState.playing === nextState.playing &&
        prevState.expanded === nextState.expanded &&
        prevState.shuffle === nextState.shuffle &&
        prevState.repeatMode === nextState.repeatMode;

      prevState = nextState;

      if (!trackProgress && isProgressOnlyUpdate) {
        return;
      }

      render(value => value + 1);
    });

    return () => {
      unsubscribe();
      releasePlayerController(id);
    };
  }, [player, id]);

  return [player, player.state];
}
