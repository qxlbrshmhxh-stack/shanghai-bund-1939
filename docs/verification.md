# Verification

## Portfolio release

Windows · Node.js 24.24.0 · Vite 7.3.7 · Three.js 0.180.0 · Chrome 159.0.8154.112 in headless mode with software WebGL 2.

| Check | Result |
| --- | --- |
| Spatial regression checks | Four passed. They cover tile origin, axis direction and ground scale, polygon inset, frontage fit and piecewise plan adjustment. |
| Production build | Passed with 16 modules. The minified JavaScript bundle was 630.02 kB (162.70 kB gzip). Vite emitted its advisory for chunks above 500 kB. |
| Model loading | The browser loaded the synthetic glTF model and displayed three instances. HTTP requests went only to the local preview origin. The final run recorded no browser errors. |
| Camera and picking | All three presets worked. Browser input exercised orbit, pan and zoom. A canvas click selected an envelope through the raycaster. Escape cleared the selection. Side-panel selection displayed the dimensions. |
| Layout and captures | Checked at 1280 × 850 and 430 × 820. The narrow view had no horizontal overflow. The three screenshots are production browser captures at 1280 × 850. |
| Dependencies | Tests, build and preview used the locally available packages and the same entry points as the npm scripts. A fresh registry install was not performed. |
| Original folder | Before and after SHA-256 inventories matched across 12,789 files and 857 directories, including hidden files and local dependencies. Total size was 13,183,545,443 bytes. |

Desktop and narrow tests assess functional behaviour. This release provides no GPU performance benchmark.

## Earlier original project records

The October 27 integration notes record passing layout, asset, road, driving, lighting and northern integration checks, plus a production build. The stored browser report shows 21 historical model groups loaded in a single map view and two test drives. It also records a graphics-context loss with simultaneous full-detail views. This audit inspected those records and independently tested the lightweight release. The original historical scene was kept read-only.

The [reconstruction notes](reconstruction-evidence.md) describe where historical evidence supports the geometry and where interpretation remains necessary.
