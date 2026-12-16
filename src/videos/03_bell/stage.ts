// STAGE - "The Bell": who stands where, per frame (identity timeline: frame f = voice time f / 30).
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {GRAVE, CHAIR} from './bellData';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; shovel: number};
const F = (s: number) => Math.round(s * 30);
const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t));
const SIT: V3 = [CHAIR[0], 0, CHAIR[2] + 0.12];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], extra: string[] = [], t = f / 30;
  K.push({p: [14.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-26.5, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  const add = (who: PersonP['who'], p: V3, list: Parameters<typeof seq>[1], o: Partial<PersonP> = {}) => P.push({who, p, ...seq(lf, list), ...o});
  const WIFE = (list: Parameters<typeof seq>[1], o: Partial<PersonP> = {}) => add('youngwoman', SIT, list, {sit: true, ...o});
  let shovel = 1;
  switch (s.name) {
    case 'bury': case 'graves': case 'string':       // the burial: preacher + mourners around the mound
      add('preacher', [-13.4, 0, 6.9], [[0, 'idle', 'sad']], {gaze: [GRAVE[0], 0.4, GRAVE[2]]});
      add('woman', [-11.4, 0, 7.1], [[0, 'slump', 'sad']], {gaze: [GRAVE[0], 0.4, GRAVE[2]]});
      add('man', [-12.5, 0, 7.7], [[0, 'idle', 'sad']], {gaze: [GRAVE[0], 0.4, GRAVE[2]]}); break;
    case 'scared':
      add('rancher', [-12.0, 0, 7.2], [[0, 'think', 'worried'], [F(1.4), 'shrug', 'shock']], {gaze: 'cam'});
      add('grandma', [-13.2, 0, 7.6], [[0, 'idle', 'worried']]); break;
    case 'ring':
      add('rancher', [-9.4, 0, 7.0], [[0, 'idle', 'neutral'], [F(0.6), 'lookSide', 'surprised']], {gaze: [-11.1, 1.3, 5.6]}); break;
    case 'wind':
      add('rancher', [-9.4, 0, 7.0], [[0, 'shrug', 'smug'], [F(2.6), 'lookSide', 'worried']], {gaze: [-11.1, 1.3, 5.6]}); break;
    case 'porches':
      add('woman', [-10.9, 0, 6.9], [[0, 'cross', 'worried'], [Math.round((T('porches', 'go') - T('porches', 'And')) * 30), 'point', 'angry']], {gaze: [-9.5, 1.3, 6.6]});
      add('rancher', [-9.5, 0, 6.6], [[0, 'cross', 'worried'], [F(1.4), 'point', 'angry']], {gaze: [-10.9, 1.3, 6.9]});
      add('man', [-8.3, 0, 7.0], [[0, 'idle', 'worried'], [F(1.9), 'point', 'angry']], {gaze: [-9.5, 1.3, 6.6]});
      add('grandma', [-12.2, 0, 6.9], [[0, 'cross', 'worried']], {gaze: [-10.9, 1.3, 6.9]});
      break;
    case 'doctor': case 'twitch': {
      const f0 = F(T('doctor', 'Somebody') - 18.8), x = s.name === 'doctor' ? lerp(-5.8, -9.9, (lf - f0) / F(1.4)) : -9.9;
      if (s.name === 'twitch') add('magee', [-9.9, 0, 6.4], [[0, 'shrug', 'smug'], [F(1.3), 'talk', 'smug']], {dir: -1});
      else if (lf >= f0) add('magee', [x, 0, 6.4], [[0, 'walk', 'tired'], [f0 + F(1.4), 'talk', 'tired']].map(([a, b, c]: any, i) => i ? [a, b, c] : [f0, b, c]) as any, {dir: -1});
      add('woman', [-11.4, 0, 7.0], [[0, 'cross', 'worried']], {gaze: [-9.9, 1.3, 6.4]});
      add('rancher', [-8.2, 0, 7.5], [[0, 'cross', 'angry'], [f0, 'idle', 'worried']], {gaze: [-9.9, 1.3, 6.4]});
      break;
    }
    case 'wife': WIFE([[0, 'idle', 'neutral'], [F(1.6), 'think', 'worried']], {gaze: [GRAVE[0], 1, GRAVE[2]]}); break;
    case 'ring2': WIFE([[0, 'idle', 'worried'], [F(2.3), 'think', 'worried']], {gaze: [GRAVE[0], 1, GRAVE[2]]}); break;
    case 'signal': WIFE([[0, 'think', 'worried'], [F(1.9), 'wink', 'smirk']], {gaze: 'cam'}); break;
    case 'owed': {   // flashback (sepia): the husband and his creditors
      extra.push('sepia'); shovel = 0;
      add('shopper2', [-12.2, 0, 7.3], [[0, 'shrug', 'worried']], {gaze: [-14.0, 1.3, 7.0]});
      add('goldman', [-14.2, 0, 7.0], [[0, 'point', 'angry']], {gaze: [-12.2, 1.3, 7.3]});
      add('cop', [-10.3, 0, 7.2], [[0, 'cross', 'angry']], {gaze: [-12.2, 1.3, 7.3]});
      add('man', [-12.9, 0, 8.2], [[0, 'cross', 'angry']], {gaze: [-12.2, 1.3, 7.3]}); break;
    }
    case 'grab': {   // flashback (sepia): the plan - she digs, he escapes
      extra.push('sepia'); shovel = 0;
      add('youngwoman', [-12.9, 0, 7.0], [[0, 'present', 'grin'], [F(1.2), 'pull', 'grin']], {gaze: [GRAVE[0], 0.2, GRAVE[2]]});
      add('shopper2', [-11.5, 0, 7.1], [[0, 'idle', 'smug'], [F(1.8), 'cheer', 'grin']], {gaze: [-12.9, 1.3, 7.0]}); break;
    }
    case 'instead': WIFE([[0, 'idle', 'neutral']], {gaze: [GRAVE[0], 1, GRAVE[2]]}); break;
    case 'fast': WIFE([[0, 'idle', 'tired'], [F(1.9), 'tired', 'tired']], {gaze: [GRAVE[0], 1, GRAVE[2]]}); break;
    case 'sunrise': WIFE([[0, 'tired', 'closed']], {gaze: [GRAVE[0], 1, GRAVE[2]]}); break;
    case 'debts': add('youngwoman', [-13.0, 0, 7.2], [[0, 'idle', 'smug'], [F(1.5), 'proud', 'smug']], {gaze: [GRAVE[0], 0.4, GRAVE[2]]}); break;
    case 'house': add('youngwoman', [-17.4, 0, 6.5], [[0, 'idle', 'smug'], [F(0.6), 'proud', 'grin']], {gaze: 'cam'}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra, cars: K, meters: Mt, things: {}, clock: t < 9.7 ? 15.0 : 2.0, nStoryCars: K.length, shovel};
}
