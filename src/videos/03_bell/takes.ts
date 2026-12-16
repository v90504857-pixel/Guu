// CAMERA - "The Bell": one continuous take per beat (~3 s), pushing in on the subject; a few beats get a second key on the word.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {GRAVE, POST, ARM, CHAIR} from './bellData';
export const PROPS: Props = {
  grave: [[GRAVE[0] - 0.4, 0.35, GRAVE[2]], [1.3, 0.55, 0.5]],
  bell: [[POST[0] - 0.6, ARM - 0.25, POST[2]], [0.5, 0.45, 0.2]],
  chair: [[CHAIR[0], 0.7, CHAIR[2]], [0.45, 0.7, 0.3]],
};
export const TAKES: Take[] = [
  {name: 'bury', keys: [K(R.bury, ['prop:grave', 'preacher', 'woman'], 'FS', 12, 9, 44, {push: 1.06})]},
  {name: 'scared', keys: [K(R.scared, 'rancher', 'MCU', 10, 4, 38, {push: 1.07})]},
  {name: 'graves', keys: [K(R.graves, 'prop:bell', 'MS', -20, 6, 34, {push: 1.06})]},
  {name: 'string', keys: [K(R.string, ['prop:bell', 'prop:grave'], 'MS', -22, 12, 38, {push: 1.05})]},
  {name: 'ring', keys: [K(R.ring, 'prop:bell', 'MS', 12, 6, 32, {push: 1.07}), K(T('ring', 'in'), 'rancher', 'MS', 18, 4, 38, {move: 'arc', lead: 0.2, dur: 0.7})]},
  {name: 'wind', keys: [K(R.wind, 'rancher', 'MS', 20, 4, 40, {push: 1.06})]},
  {name: 'porches', keys: [K(R.porches, ['woman', 'rancher', 'man', 'grandma'], 'FS', 0, 7, 64, {push: 1.05})]},
  {name: 'doctor', keys: [K(R.doctor, ['woman', 'rancher'], 'FS', 6, 7, 60, {push: 1.04}), K(T('doctor', 'drags'), ['magee', 'woman'], 'MS', 10, 5, 50, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.04})]},
  {name: 'twitch', keys: [K(R.twitch, 'magee', 'MCU', -10, 3, 38, {push: 1.07})]},
  {name: 'wife', keys: [K(R.wife, ['youngwoman', 'prop:chair'], 'MS', -8, 5, 40, {push: 1.07})]},
  {name: 'ring2', keys: [K(R.ring2, 'youngwoman', 'MCU', 12, 2, 36, {push: 1.08, ecu: true}), K(T('ring2', 'Three'), 'prop:bell', 'MS', -15, 5, 34, {move: 'arc', lead: 0.1, dur: 0.35, ecu: true})]},
  {name: 'signal', keys: [K(R.signal, 'youngwoman', 'CU', -15, 2, 34, {push: 1.07})]},
  {name: 'owed', keys: [K(R.owed, ['shopper2', 'goldman', 'cop', 'man'], 'FS', 0, 7, 60, {push: 1.05})]},
  {name: 'grab', keys: [K(R.grab, ['youngwoman', 'shopper2'], 'MS', 15, 6, 40, {push: 1.06})]},
  {name: 'instead', keys: [K(R.instead, 'youngwoman', 'MS', -10, 4, 40, {push: 1.06})]},
  {name: 'fast', keys: [K(R.fast, 'prop:bell', 'MS', 10, 6, 32, {push: 1.06}), K(T('fast', 'slow'), 'youngwoman', 'MCU', -12, 3, 36, {move: 'arc', lead: 0.2, dur: 0.7})]},
  {name: 'sunrise', keys: [K(R.sunrise, ['prop:grave', 'prop:bell'], 'MS', 15, 8, 40, {push: 1.05})]},
  {name: 'debts', keys: [K(R.debts, ['youngwoman', 'prop:grave'], 'FS', 12, 7, 42, {push: 1.05})]},
  {name: 'house', keys: [K(R.house, 'youngwoman', 'MS', 0, 3, 38, {push: 1.08})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
