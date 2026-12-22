# Shanghai Bund 1939
## Historical Urban Reconstruction and Interactive Spatial Visualisation

Shanghai Bund 1939 investigates how historical maps and photographs can be used to interpret urban form around the Bund and Fuzhou Road. The project combines manually traced street geometry, a local metre-based coordinate system, evidence-led Blender modelling and an interactive Three.js viewer. Its focus is the relationship between street alignment, block structure, building frontage and architectural massing around 1939.

**Repository demonstration.** This repository documents the historical research and contains a runnable spatial-methods example with six invented blocks and three selectable building envelopes. The underlying archive material, historical coordinate data and complete historical scene are held separately. The example’s geometry, coordinates and dimensions are synthetic.

![Oblique view of the runnable synthetic district with its building inspection panel](docs/images/spatial-methods-overview.png)

### Research questions

- How can historical maps of different origins, dates and scales be compared with a modern reference without treating their apparent alignment as a measure of accuracy?
- Which street alignments, frontages and block relationships can be read directly from the historical map, and where do depth, height and property boundaries require interpretation?
- How can façade photographs, architectural drawings and aerial views be combined to assess the form of individual buildings?
- How can an interactive 3D view make these spatial relationships and their uncertainty legible?

### Historical study area

The original scene covers the west bank of the Huangpu River from the Bund inland through Sichuan, Jiangxi and Henan Roads toward Shandong Road, centred on the Fuzhou Road corridor. It extends north to Beijing Road and Yuanmingyuan Road and south to the historic Avenue Edward VII, now East Yan’an Road. The integrated historical viewer contains 16 road polylines, 23 blocks and 21 named model groups, some representing more than one building. The inland background is illustrative block texture. The architectural investigation concentrates on the riverfront and selected neighbouring buildings.

### Cartography and spatial method

The traced layout comes from the 1939 Shanghai business-directory map served as an upstream georeferenced raster by Academia Sinica and viewed through Wendao. The Virtual Shanghai cadastral catalogue record (1939, 1:5,000) and the 2007 *Buildings of the Bund, 1939* research map were consulted as catalogue references. The project records no high-resolution measurement from either Virtual Shanghai item. Modern OpenStreetMap served as a limited check of orientation, scale and junction positions. See the [source and rights register](docs/source-register.md).

The workflow was iterative.

1. Read local raster pixels for street bends, junctions, the river edge and landmark frontage endpoints. Higher-zoom reviews were referenced back to the same local pixel grid.
2. Transform XYZ tile pixels through inverse spherical Mercator to longitude and latitude. Express differences from a local origin using a spherical radius and the cosine of the origin’s latitude for the east–west scale. In Three.js, X increases eastward, Z southward and Y upward. One scene unit represents approximately one ground metre.
3. Construct blocks and approximate building envelopes from road and frontage constraints. Use inferred setbacks, depths and rear edges where the raster is ambiguous. Geometry checks flag intersections between model envelopes and roads or adjacent buildings.
4. Review architectural evidence, export Blender geometry as glTF and adjust placement or footprint in the web scene. Preserve the original model when a frontage correction calls for translation, rotation, scaling or local plan adjustment. Review in 3D and revise where sources reveal a conflict.

The upstream georeferencing control points and transformations are undocumented in the project. Four manually compared historical and modern junction positions differ by roughly 14–24 m. Those values describe the selected comparisons and may reflect street changes and reading error as well as raster distortion. No control-point residuals or RMSE were calculated. The scene’s spatial reference is described as rough.

### Architectural evidence and uncertainty

The historical viewer represents landmark forms at greater detail than the surrounding blocks. The project compared street-facing elevations with drawings and photographs and used aerial views to check roof and rear-volume relationships where visible. Evidence varies by feature. HSBC’s central dome and principal façade composition have several lines of support. The Custom House’s completed clock tower requires care because one aerial view predates completion. The model at No. 14 was revised to show the prewar Bank of Communications building after a review of map labelling and period imagery. Its exact chronology remains open. See [reconstruction evidence](docs/reconstruction-evidence.md) for specific claims, sources and provisional interpretations.

### Interactive visualisation and reproduction

The historical implementation uses Blender, JavaScript, Vite and Three.js, with OrbitControls, Raycaster selection and glTF/GLB asset loading. A secondary driving view shared the layout and used separate lightweight models. The methods example retains the coordinate conversion, polygon inset, camera framing and object-picking routines. It loads a small purpose-made glTF model from the same origin and runs without map requests, archival imagery or external asset services.

Install Node.js 22.12 or newer with npm and use a WebGL 2 browser.

```sh
npm ci
npm run check
npm run dev
```

Open the loopback URL printed by Vite. Use **Overview**, **Plan** or **Frontage** to switch viewpoints. Drag to orbit, right-drag to pan and scroll to zoom. Select a study building in the view or the side panel to inspect its dimensions. Press Escape to clear the selection.

```sh
npm run build
npm run preview
```

See the [plan view](docs/images/spatial-methods-plan.png), [frontage view](docs/images/spatial-methods-frontage.png) and [verification record](docs/verification.md).

### Personal contribution and AI assistance

I defined the target period and study boundary, collected and compared maps and photographs, and reviewed the interpretation of street geometry and building placement. I identified inconsistencies in frontage, side elevations, roof volumes and relationships between neighbouring buildings, requested revisions and assessed their fit against the references. My broader research interest is how Shanghai’s street network and architectural form changed over time.

AI-assisted work contributed to coding, modelling, material creation and technical checks. I directed the historical questions and reviewed the resulting interpretations. The asset and source records describe a collaborative, iterative process.

### Limitations and future research

Raster linework can represent a wall, parcel edge or other feature. A frontage that fits the map provides limited evidence about depth, side or rear details, cornice projection, height and material. Westward context massing is illustrative. The project documents exterior form and uses manual interpretation. Additional dated rear and roof views, original surveyed plans, a documented set of stable control points and an independent positional error assessment would support a more rigorous comparison.

### Attribution and asset rights

OpenStreetMap contributors are credited for the modern reference data. The original study also drew on Academia Sinica, Virtual Shanghai, University of Bristol Historical Photographs of China and local archival reports. The [source register](docs/source-register.md) documents each source’s role and rights review. The [release inventory](docs/release-inventory.md) lists the implementation, example and images included here. Dependencies retain their upstream licences.
