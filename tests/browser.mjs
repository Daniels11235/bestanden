// Ersatz-Browser für Node: gerade genug, damit die Module laden
const el = () => ({ style: {}, dataset: {}, classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, setAttribute() {}, removeAttribute() {}, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], focus() {}, close() {}, showModal() {} });
globalThis.window = globalThis; globalThis.document = { ...el(), documentElement: el(), body: el(), createElement: el, visibilityState: 'visible' };
globalThis.addEventListener = () => {}; globalThis.dispatchEvent = () => {}; globalThis.scrollTo = () => {}; globalThis.scrollY = 0; globalThis.innerWidth = 1200;
globalThis.location = { hash: '', protocol: 'http:', search: '' }; globalThis.matchMedia = () => ({ matches: false, addEventListener() {} });
const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; }; const st = globalThis.setTimeout; globalThis.setTimeout = (...a) => { const t = st(...a); t.unref?.(); return t; };
