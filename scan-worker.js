// Off-main-thread jsQR decoder worker for smooth 60 FPS camera preview on Safari/Firefox
importScripts('jsQR.js');

self.onmessage = (e) => {
  const { id, buffer, width, height } = e.data;
  try {
    const data = new Uint8ClampedArray(buffer);
    const r = jsQR(data, width, height, { inversionAttempts: 'dontInvert' });
    self.postMessage({ id, data: r ? r.data : null });
  } catch (_) {
    self.postMessage({ id, data: null });
  }
};
