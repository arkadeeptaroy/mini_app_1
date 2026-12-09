# mini_app_1

**[Live demo](https://arkadeeptaroy.github.io/mini_app_1/)**

A dependency-free front-end experiment in raster sprite animation, event-based UI interaction and real-time particle rendering.

## Technical overview

| Layer | Implementation |
| --- | --- |
| Rendering | Transparent WebP portraits and two 3×3 expression atlases rendered through native image elements and CSS clipping. |
| State model | Selection and interaction views with an in-place terminal state; deterministic role mapping, expression-state progression and responsive control-state transitions. |
| Animation | CSS keyframes, state-based atlas selection and composited transforms, with reduced-motion support. |
| Pointer input | Semantic controls supporting keyboard, touch and mouse input. |
| Canvas | Device-pixel-ratio-aware particle rendering; animation stops in hidden documents or reduced-motion mode. |
| Responsiveness | Fluid dimensions, safe-area insets, visual viewport bounds and landscape adaptations. |
| Accessibility | Semantic controls, keyboard focus management, live regions and reduced-motion media queries. |
| Performance | Optimised, preloaded WebP atlases; no runtime framework, build pipeline or external JavaScript libraries. |

## Architecture

- `index.html` — semantic view structure, native images, controls and particle canvas.
- `styles.css` — responsive layouts, uniform image matte and control transitions.
- `app.js` — DOM events, role routing, state transitions and rendering lifecycle.
- `avatar.js` — raster asset mapping, atlas coordinates and DOM sprite updates.
- `assets/` — transparent WebP portraits and expression atlases.
- `interaction-utils.js` — pure functions for geometry, sizing, role mapping and expression selection.
- `tests/interaction.test.cjs` — unit checks for geometry, interaction bounds and deterministic state selection.

## Getting started

No package installation, API key or build process is required.

### Step 1 — Get the source code

**Option A: Clone with Git**

Install [Git](https://git-scm.com/downloads) if it is not already available. Open Terminal (macOS/Linux) or PowerShell (Windows), then run:

```sh
git clone https://github.com/arkadeeptaroy/mini_app_1.git
cd mini_app_1
```

**Option B: Download the ZIP**

1. Open the [GitHub repository](https://github.com/arkadeeptaroy/mini_app_1).
2. Click **Code → Download ZIP**.
3. Extract the ZIP archive.
4. Open the extracted `mini_app_1-main` folder.

### Step 2 — Run in a browser

For the quickest local preview, open `index.html` directly in a modern browser. Alternatively, run a local HTTP server to test the project in a hosting-like environment.

### Step 3 — Start a local server (recommended)

Install [Python 3](https://www.python.org/downloads/) if needed. Open a terminal inside the project directory.

On macOS or Linux:

```sh
python3 -m http.server 8000
```

On Windows:

```powershell
py -m http.server 8000
```

If the Windows Python launcher is unavailable, try `python -m http.server 8000`.

### Step 4 — Open the local application

Navigate to [http://localhost:8000](http://localhost:8000) in your browser.

Press **Ctrl+C** in the terminal to stop the server. If port 8000 is already in use, choose another port (for example, 8080) and open the matching localhost URL.

### Step 5 — Update an existing Git clone

From the project directory, retrieve the latest changes:

```sh
git pull
```

If you downloaded a ZIP instead, download and extract a fresh copy.

## Tests

Install [Node.js](https://nodejs.org/) 18 or later, open a terminal in the project directory, and run:

```sh
node --test tests/interaction.test.cjs
```

The test suite checks viewport geometry, button sizing, role mapping, monotonic sizing, terminal-state boundaries, atlas coordinates, image signatures and sprite DOM updates. No npm dependencies are required.

All rights reserved; see [LICENSE](LICENSE).
