const env = { time_now: () => BigInt(Date.now()) };
const odin_env = new Proxy(env, { get: (t, k) => t[k] ?? (() => 0) });

const ready = WebAssembly.instantiateStreaming(fetch('adugo.wasm'), { odin_env })
  .then(r => { r.instance.exports.ai_init(); return r.instance.exports; });

onmessage = async (e) => {
  try {
    const x = await ready;
    new Uint8Array(x.memory.buffer, x.ai_in_ptr(), e.data.byteLength).set(new Uint8Array(e.data));
    x.ai_run();
    const out = x.memory.buffer.slice(x.ai_out_ptr(), x.ai_out_ptr() + 12); // size_of(Jump) on wasm32
    postMessage(out, [out]);
  } catch (err) {
    console.error("ai worker run failed:", err);
    postMessage(new ArrayBuffer(12));   // zeroed Jump: apply_move rejects it and your fallback plays moves[0]
  }
};

