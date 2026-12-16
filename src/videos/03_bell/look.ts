// "The Bell" - day burial, blue night from the first ring, golden dawn when the bell stops.
import type {Tod} from '../../engine/look/look';
export const STORE_FX = false;
export const TOD: [number, Tod][] = [[0, 'day'], [45.93, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
const ramp = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
/** night mood 0..1: dusk falls while the bell first rings, dawn at "until sunrise" */
export const MOOD = (f: number) => { const t = f / 30; return Math.min(ramp(t, 8.6, 10.2), 1 - ramp(t, 45.9, 47.0)); };
