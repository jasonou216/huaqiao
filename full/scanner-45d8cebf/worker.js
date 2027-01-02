// Runs the text recognition away from the screen, so the page stays quick. Started by src/tester/scanner.ts.
importScripts('ort.wasm.min.js');
ort.env.wasm.numThreads = 1; // More needs special headers that GitHub Pages can't send.
ort.env.wasm.wasmPaths = new URL('./', self.location.href).href;
const models = {};
const load = (name) => (models[name] ??= fetch(`${name}.onnx`).then((r) => { if (!r.ok) throw new Error(`${name}: ${r.status}`); return r.arrayBuffer(); }).then((file) => ort.InferenceSession.create(new Uint8Array(file), { executionProviders: ['wasm'] })).catch((e) => { delete models[name]; throw e; }));
let last = Promise.resolve();

async function run({ model, data, width, height }) {
  const session = await load(model);
  if (!data) return {};
  const out = (await session.run({ [session.inputNames[0]]: new ort.Tensor('float32', data, [1, 3, height, width]) }))[session.outputNames[0]];
  if (model === 'det') return { map: out.data };
  // Only the best guess at each step is needed, not all 18,385.
  const [, steps, size] = out.dims;
  const best = new Uint16Array(steps);
  const chance = new Float32Array(steps);
  for (let i = 0; i < steps; i++) for (let j = 0, at = i * size; j < size; j++, at++) if (out.data[at] > chance[i]) { chance[i] = out.data[at]; best[i] = j; }
  return { best, chance };
}
onmessage = ({ data: ask }) => { last = last.then(() => run(ask)).then((got) => postMessage({ id: ask.id, ...got }), (e) => postMessage({ id: ask.id, problem: String(e?.message ?? e) })); };
