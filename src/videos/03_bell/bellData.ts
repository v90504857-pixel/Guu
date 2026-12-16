// Story layout (street, near sidewalk z 4.25-8.3). One place for set, stage and camera.
export type V3 = [number, number, number];
export const GRAVE: V3 = [-12.2, 0, 5.6];      // mound in front of the hardware store
export const POST: V3 = [-11.1, 0, 5.6];       // bell post at the foot of the grave
export const ARM = 1.55;                         // height of the bell arm
export const CHAIR: V3 = [-18.3, 0, 5.7];      // the wife's porch chair (barber shop front)
export const SHOVEL: V3 = [-18.95, 0, 4.7];    // leans on the barber shop door
/** bell swing windows [start s, end s, Hz, amplitude rad]: slow ring -> faster -> street panic -> 3 short + 1 long -> night vigil -> dawn */
const W: [number, number, number, number][] = [
  [9.9, 11.9, 2.0, 0.38], [12.0, 14.3, 2.5, 0.5], [14.35, 18.7, 3.6, 0.62], [18.8, 24.8, 3.2, 0.5], [24.9, 28.0, 2.4, 0.4], [28.08, 30.4, 3.0, 0.45],
  [30.55, 30.8, 4, 0.5], [30.95, 31.2, 4, 0.5], [31.35, 31.58, 4, 0.5], [31.66, 31.86, 3, 0.65],
  [40.84, 42.36, 3.6, 0.5], [42.4, 44.0, 3.4, 0.5], [44.0, 45.2, 1.7, 0.4], [45.2, 45.93, 0.9, 0.28]];
export const bellAng = (t: number) => { let a = 0; for (const [s, e, hz, amp] of W) if (t >= s && t < e) a += amp * Math.sin(Math.PI * (t - s) / (e - s)) ** 0.5 * Math.sin(2 * Math.PI * hz * (t - s)); return a; };
