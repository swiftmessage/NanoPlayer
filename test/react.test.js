import { it, expect, vi } from 'vitest';
import { createElement, StrictMode, createRef, act } from 'react';
import { createRoot } from 'react-dom/client';
import { NanoPlayer } from '../src/react.js';
it('mounts StrictMode once after cleanup, updates props and latest handlers, clears ref', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const ref = createRef();
  const first = vi.fn(),
    second = vi.fn();
  const render = (props) =>
    act(() =>
      root.render(
        createElement(
          StrictMode,
          null,
          createElement(NanoPlayer, { ref, src: '/a.mp4', ...props }),
        ),
      ),
    );
  await render({ theme: 'dark', onPlay: first });
  const player = ref.current;
  expect(host.querySelectorAll('video')).toHaveLength(1);
  await act(() => player.play());
  expect(first).toHaveBeenCalledOnce();
  await render({ theme: 'ocean', src: '/b.mp4', volume: 0.4, onPlay: second });
  expect(ref.current).toBe(player);
  expect(player.wrapper.dataset.theme).toBe('ocean');
  expect(player.video.volume).toBe(0.4);
  expect(player.video.src).toContain('/b.mp4');
  await act(() => player.play());
  expect(second).toHaveBeenCalledOnce();
  await act(() => root.unmount());
  expect(ref.current).toBeNull();
  expect(player.destroyed).toBe(true);
  expect(host.children).toHaveLength(0);
  host.remove();
});

it('resets removed optional React props and updates ref identity without recreating', async () => {
  const host = document.createElement('div');
  const root = createRoot(host);
  const a = createRef(),
    b = createRef();
  await act(() =>
    root.render(
      createElement(NanoPlayer, { ref: a, src: '/a.mp4', theme: 'gold', playbackRates: [1, 2] }),
    ),
  );
  const instance = a.current;
  await act(() => root.render(createElement(NanoPlayer, { ref: b, src: '/a.mp4' })));
  expect(a.current).toBeNull();
  expect(b.current).toBe(instance);
  expect(instance.wrapper.dataset.theme).toBe('dark');
  expect(instance.options.playbackRates).toContain(0.25);
  await act(() => root.unmount());
  expect(b.current).toBeNull();
});
