// Wiederholungsplan nach FSRS-6 (Free Spaced Repetition Scheduler).
// Formeln und Standardwerte aus py-fsrs, MIT-Lizenz, Copyright (c) 2022 Open Spaced Repetition.
// S = Stabilität: nach S Tagen liegt die Chance, die Karte noch zu wissen, bei 90 %. D = Schwierigkeit von 1 bis 10.
const W = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
const DECAY = -W[20], FACTOR = 0.9 ** (1 / DECAY) - 1;
const kD = (d) => Math.min(Math.max(d, 1), 10), kS = (s) => Math.max(s, 0.001);
const D0 = (g) => W[4] - Math.exp(W[5] * (g - 1)) + 1;

// Chance, die Karte nach t Tagen noch zu wissen
export const wissen = (t, s) => (s ? (1 + (FACTOR * Math.max(0, t)) / s) ** DECAY : 0);
export const abstand = (s, ziel = 0.9) => Math.max(1, Math.min(3650, Math.round((s / FACTOR) * (ziel ** (1 / DECAY) - 1))));

// k = bisheriger Stand oder null, g = Note (1 nochmal, 2 schwer, 3 gut, 4 leicht), tag = Tagesnummer
export function schritt(k, g, tag) {
  if (!k) return { s: kS(W[g - 1]), d: kD(D0(g)), zuletzt: tag, n: 1, aus: g === 1 ? 1 : 0 };
  const t = Math.max(0, tag - k.zuletzt), r = wissen(t, k.s);
  let s;
  if (t < 1) { let f = Math.exp(W[17] * (g - 3 + W[18])) * k.s ** -W[19]; if (g > 1) f = Math.max(f, 1); s = k.s * f; }
  else if (g === 1) s = Math.min(W[11] * k.d ** -W[12] * ((k.s + 1) ** W[13] - 1) * Math.exp((1 - r) * W[14]), k.s / Math.exp(W[17] * W[18]));
  else s = k.s * (1 + Math.exp(W[8]) * (11 - k.d) * k.s ** -W[9] * (Math.exp((1 - r) * W[10]) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
  const d2 = k.d + ((10 - k.d) * -(W[6] * (g - 3))) / 9;
  return { s: kS(s), d: kD(W[7] * D0(4) + (1 - W[7]) * d2), zuletzt: tag, n: k.n + 1, aus: k.aus + (g === 1 ? 1 : 0) };
}
export const faellig = (k, ziel) => k.zuletzt + abstand(k.s, ziel);
