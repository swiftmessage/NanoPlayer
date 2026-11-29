import { createElement, forwardRef, useEffect, useRef } from 'react';
import Player from './NanoPlayer.js';
const eventNames = {
  onPlay: 'play',
  onPause: 'pause',
  onEnded: 'ended',
  onTimeUpdate: 'timeupdate',
  onError: 'error',
  onVolumeChange: 'volumechange',
  onRateChange: 'ratechange',
  onSourceChange: 'sourcechange',
  onTheaterChange: 'theaterchange',
};
export function useNanoPlayer(props = {}, forwardedRef) {
  const containerRef = useRef(null);
  const playerRef = useRef(null);
  const latest = useRef(props);
  latest.current = props;
  useEffect(() => {
    const player = new Player(containerRef.current, latest.current);
    playerRef.current = player;
    for (const [prop, event] of Object.entries(eventNames))
      player.on(event, (value) => latest.current[prop]?.(value));
    latest.current.onReady?.(player);
    return () => {
      player.destroy();
      playerRef.current = null;
    };
  }, []);
  // Keep ref identity changes independent from the player's lifetime.
  useEffect(() => {
    if (typeof forwardedRef === 'function') forwardedRef(playerRef.current);
    else if (forwardedRef) forwardedRef.current = playerRef.current;
    return () => {
      if (typeof forwardedRef === 'function') forwardedRef(null);
      else if (forwardedRef) forwardedRef.current = null;
    };
  }, [forwardedRef]);
  const previous = useRef(props);
  useEffect(() => {
    const changes = {};
    for (const key of new Set([...Object.keys(previous.current), ...Object.keys(props)])) {
      if (
        props[key] !== previous.current[key] &&
        !(key in eventNames) &&
        !['onReady', 'className', 'style', 'id'].includes(key)
      )
        changes[key] = props[key];
    }
    if (Object.keys(changes).length) playerRef.current?.updateOptions(changes);
    previous.current = props;
  });
  return { containerRef, playerRef };
}
export const NanoPlayer = forwardRef(function NanoPlayer(props, ref) {
  const { containerRef } = useNanoPlayer(props, ref);
  return createElement('div', {
    ref: containerRef,
    className: props.className,
    style: props.style,
    id: props.id,
  });
});
export default NanoPlayer;
