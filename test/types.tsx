import Player, { type Plugin } from 'nanoplayer';
import { NanoPlayer, useNanoPlayer } from 'nanoplayer/react';
import { createRef } from 'react';
const plugin: Plugin = (player) => {
  const fn = (time: number) => console.log(time);
  player.on('timeupdate', fn);
  return () => {
    player.off('timeupdate', fn);
  };
};
const p = new Player('#player', { theme: 'ocean', plugins: [plugin] });
p.setSource({ src: '/video.mp4' });
p.on('timeupdate', (time) => time.toFixed(2));
const ref = createRef<Player>();
const component = <NanoPlayer src="/a.mp4" ref={ref} onReady={(player) => player.pause()} />;
void component;
void useNanoPlayer;
// @ts-expect-error invalid theme
new Player('#p', { theme: 'invalid' });
