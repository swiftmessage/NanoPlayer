import type {
  CSSProperties,
  ForwardRefExoticComponent,
  RefAttributes,
  RefObject,
  Ref,
} from 'react';
import Player, { Options, Source } from './index.js';
export interface NanoPlayerProps extends Options {
  id?: string;
  className?: string;
  style?: CSSProperties;
  onReady?: (player: Player) => void;
  onPlay?: () => void;
  onPause?: () => void;
  onEnded?: () => void;
  onTimeUpdate?: (time: number) => void;
  onError?: (error: Error) => void;
  onVolumeChange?: (volume: number) => void;
  onRateChange?: (rate: number) => void;
  onSourceChange?: (source: Source) => void;
  onTheaterChange?: (theater: boolean) => void;
}
export declare const NanoPlayer: ForwardRefExoticComponent<NanoPlayerProps & RefAttributes<Player>>;
export declare function useNanoPlayer(
  props?: NanoPlayerProps,
  ref?: Ref<Player | null>,
): { containerRef: RefObject<HTMLDivElement | null>; playerRef: RefObject<Player | null> };
export default NanoPlayer;
