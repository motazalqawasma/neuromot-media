# Brain Story 16: Gamma Knife (v5 look, no ElevenLabs)
1. `voice.py` makes voice.wav + timing.json with Kokoro (free, Apache 2.0). Model files: github.com/thewh1teagle/kokoro-onnx, release model-files-v1.0. FIX = pronunciation of hard words.
2. `mesh.py` makes the real brain surface (L.bin, R.bin, C.bin).
3. index.html + main.js: one Three.js scene + text, driven by `frame(t)`. Needs `npm i three@0.170.0 @fontsource/barlow-condensed` and the photos as soph.jpg / perf.jpg.
4. `shot.py` draws test frames, `sfx.py` the sound effects (no music), `render.py 0` and `render.py 1` the two halves.
