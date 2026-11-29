import { createElement, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { NanoPlayer } from 'nanoplayer/react';
import 'nanoplayer/dist/nanoplayer.css';
import './host.css';

createRoot(document.getElementById('root')).render(
  createElement(
    StrictMode,
    null,
    createElement('button', { id: 'host-button' }, 'Website theme'),
    createElement(NanoPlayer, {
      src: '/test/fixtures/flower.mp4',
      controls: true,
      theme: 'dark',
      onReady: (player) => {
        window.reactPlayer = player;
      },
    }),
  ),
);
