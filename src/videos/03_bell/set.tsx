// SET - downtown street (kit) + the story props: grave mound, headstone, bell post with a string to the body, porch chair, shovel.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
import {GRAVE, POST, ARM, CHAIR, SHOVEL, bellAng} from './bellData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'bell/voice.wav', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const INK = '#241726';
const M = (c: string) => <meshStandardMaterial color={c} roughness={0.9} />;
const Rod: React.FC<{a: [number, number, number]; b: [number, number, number]; r: number; c: string}> = ({a, b, r, c}) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), mid = A.clone().add(B).multiplyScalar(0.5), len = A.distanceTo(B);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  return <mesh position={mid} quaternion={q}><cylinderGeometry args={[r, r, len, 8]} />{M(c)}</mesh>;
};
const Props: React.FC<{f: number; st: Stage}> = ({f, st}) => {
  const ang = bellAng(f / 30), px = POST[0], pz = POST[2], ax = px - 0.55;     // arm points toward the grave
  const bx = ax + Math.sin(ang) * 0.34, by = ARM - 0.1 - Math.cos(ang) * 0.34 + 0.34;
  return (<group>
    {/* grave: mound, headstone, wooden cross-board */}
    <mesh position={[GRAVE[0], 0.1, GRAVE[2]]} scale={[1.15, 0.22, 0.52]}><sphereGeometry args={[1, 20, 12]} />{M('#6b4a32')}</mesh>
    <mesh position={[GRAVE[0] - 1.25, 0.38, GRAVE[2]]}><boxGeometry args={[0.18, 0.76, 0.5]} />{M('#b9b3a6')}</mesh>
    <mesh position={[GRAVE[0] - 1.25, 0.8, GRAVE[2]]}><cylinderGeometry args={[0.25, 0.25, 0.18, 14, 1, false, 0, Math.PI]} />{M('#b9b3a6')}</mesh>
    {/* bell post + arm + bell + string down to the mound */}
    <mesh position={[px, ARM / 2, pz]}><cylinderGeometry args={[0.05, 0.06, ARM, 10]} />{M('#4a3524')}</mesh>
    <Rod a={[px, ARM, pz]} b={[ax, ARM, pz]} r={0.035} c="#4a3524" />
    <mesh position={[ax, ARM - 0.02, pz]}><sphereGeometry args={[0.06, 10, 8]} />{M(INK)}</mesh>
    <Rod a={[ax, ARM - 0.02, pz]} b={[bx, by + 0.17, pz]} r={0.012} c={INK} />
    <group position={[bx, by, pz]} rotation={[0, 0, -ang * 0.8]}>
      <mesh position={[0, 0.02, 0]}><cylinderGeometry args={[0.07, 0.17, 0.26, 18]} />{M('#d9a63a')}</mesh>
      <mesh position={[0, -0.12, 0]}><sphereGeometry args={[0.045, 10, 8]} />{M(INK)}</mesh>
    </group>
    <Rod a={[bx, by - 0.12, pz]} b={[GRAVE[0] + 0.55, 0.2, GRAVE[2]]} r={0.01} c={INK} />
    {/* wife's porch chair */}
    <group position={CHAIR}>
      <mesh position={[0, 0.42, 0]}><boxGeometry args={[0.55, 0.06, 0.5]} />{M('#5a3a22')}</mesh>
      <mesh position={[0, 0.75, -0.24]}><boxGeometry args={[0.55, 0.62, 0.05]} />{M('#5a3a22')}</mesh>
      {[[-0.24, -0.21], [0.24, -0.21], [-0.24, 0.21], [0.24, 0.21]].map(([x, z], i) => <mesh key={i} position={[x, 0.2, z]}><boxGeometry args={[0.05, 0.4, 0.05]} />{M('#5a3a22')}</mesh>)}
    </group>
    {/* shovel leaning on the door (hidden in the two flashback beats) */}
    {st.shovel > 0 && <group position={SHOVEL} rotation={[0, 0, 0.2]}>
      <mesh position={[0, 0.8, 0]}><cylinderGeometry args={[0.025, 0.025, 1.5, 8]} />{M('#7a5a3a')}</mesh>
      <mesh position={[0, 0.12, 0.0]}><boxGeometry args={[0.22, 0.3, 0.03]} />{M('#8a8f98')}</mesh>
    </group>}
  </group>);
};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  <Props f={f} st={st} />
</>);
export const SetAfter: React.FC<P> = () => null;
