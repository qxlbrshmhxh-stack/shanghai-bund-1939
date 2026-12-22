# Release inventory

| Material | Outcome | Review basis |
| --- | --- | --- |
| English README and documentation | Included | New summaries and links based on the original project’s records. The portfolio describes the historical scene and the runnable example separately. |
| `src/` | Included | Original reusable tile-pixel conversion, polygon inset, model-plan adjustment, orbit rendering, framing and Raycaster logic. Example UI and block assembly authored for this release. The original map origin and digitised arrays are replaced by a neutral synthetic fixture. |
| `examples/frontage-envelope.gltf` | Included | A small three-tier building envelope created for the example, with embedded geometry and no texture, image, downloaded model or historical design. |
| `docs/images/` | Included | Browser captures of the standalone demo, taken from its production build. Each shows synthetic geometry and the example’s on-page disclosure. |
| Dependency manifests and geometry checks | Included | Pinned Three.js and Vite dependencies, with a lockfile and tests for the example layout and conversion. Dependency contents are installed locally. |
| Source scan, recovered archive files and historic coordinates | Excluded | Local overlays, tile caches, photographs, research logs, vectors and historical trace arrays have mixed rights or require project-specific clearance. |
| Blender projects, exported historic buildings, prototypes and textures | Excluded | Large working files and duplicate model versions. Some files contain or depend on reference imagery and asset-level permissions remain open. |
| Full-scene historical renders and browser previews | Excluded | The assets, derived layout and any source overlays visible in a capture require a separate rights review. |
| Driving project, vehicles, audio services and private working files | Excluded | Outside the portfolio’s methods focus. Rights and provenance are incomplete for bundled vehicle resources. Machine-specific configs, dependency caches, private logs and backup material are omitted. |

This release uses a new Git history for the selected files. There is no project-wide open-source licence. Upstream dependencies retain their own licences. See the [source register](source-register.md) for source-specific evidence and conditions.
