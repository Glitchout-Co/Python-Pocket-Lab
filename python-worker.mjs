// Run Python in a same-origin module worker; Pyodide 314 requires module workers.
const base = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/';
let py;
self.onmessage = async ({data}) => {
  let out = '', err = '', phase = 'runtime';
  try {
    if (!py) {
      self.postMessage({type: 'loading'});
      const {loadPyodide} = await import(base + 'pyodide.mjs');
      py = await loadPyodide({indexURL: base});
    }
    py.setStdout({batched: s => { if (out.length < 12000) out += s + '\n'; }});
    py.setStderr({batched: s => { if (err.length < 12000) err += s + '\n'; }});
    const dict = py.globals.get('dict');
    let globals;
    try { globals = dict(); } finally { dict.destroy(); }
    try {
      const version = py.runPython('import sys\nsys.version.split()[0]');
      self.postMessage({type: 'running', version});
      phase = 'code';
      const result = await py.runPythonAsync(data.code, {globals});
      if (result && typeof result.destroy === 'function') result.destroy();
      if (data.tests) {
        const testResult = await py.runPythonAsync(data.tests, {globals});
        if (testResult && typeof testResult.destroy === 'function') testResult.destroy();
      }
      self.postMessage({type: 'done', ok: true, out, err, version});
    } finally { globals.destroy(); }
  } catch (ex) {
    // Only actual Python errors are graded; transport, runtime and JS errors are not.
    const pythonError = phase === 'code' && ex?.name === 'PythonError';
    self.postMessage({type: 'done', ok: false, out, err,
      phase: pythonError ? 'code' : 'runtime', error: String(ex).slice(-5000)});
  }
};
