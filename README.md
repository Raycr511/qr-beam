# QR Beam

Fast offline phone-to-phone file transfer via animated QR codes with LT fountain codes and GF(2) tail solving.

## Fast Mode Highlights

- **Base45 Alphanumeric QR (`QB3`)**: Encodes frames using RFC 9285 Base45 in QR Alphanumeric mode (5.5 bits/char vs. 8 bits/char Base64), packing ~23% more data at the same dot density. (Backwards-compatible with `QB2` frames.)
- **Speed Presets**: One-click **Fast** (~850 B/frame @ 14 FPS), **Balanced**, and **Evolution Icon** profiles.
- **Smart Compression**: Optional client-side photo resize/JPEG optimization (10–20× faster for camera photos) and automatic native `gzip` compression for compressible files.
- **High-FPS Receiver**: Automatically uses hardware-accelerated `BarcodeDetector` when available (falling back to off-main-thread `jsQR` in `scan-worker.js`) with a center-crop viewfinder reticle.
- **GF(2) Tail Solver**: Runs Gauss-Jordan elimination over pending XOR equations to eliminate the 90%→100% fountain-code stall.
