# mini_app_1

A dependency-free front-end experiment in state-driven SVG animation, event-based UI interaction and real-time canvas rendering.

## Technical overview

| Layer | Implementation |
| --- | --- |
| Rendering | Inline SVG with independent character rigs, grouped limbs, facial components and scalable view boxes. |
| State model | JavaScript-driven emotion transitions using data attributes, with separate state for each rig. |
| Animation | CSS keyframes for idle motion, blinks, facial expressions, tear cycles, head tilt, limb motion and state transitions. |
| Pointer input | Pointer Events and requestAnimationFrame scheduling for bounded gaze tracking and dynamic positioning. |
| Canvas | A single device-pixel-ratio-aware rendering loop for transient particle effects. |
| Responsiveness | Fluid dimensions, safe-area insets, visual viewport bounds and landscape adaptations. |
| Accessibility | Semantic controls, keyboard focus management, live regions and reduced-motion media queries. |
| Performance | No runtime framework, build pipeline or external JavaScript libraries; bounded animations and explicit timer cleanup. |

## Architecture

- `index.html` — semantic document structure and inline vector rigs.
- `styles.css` — layout, rig animations, facial-state selectors and responsive rules.
- `app.js` — DOM events, state transitions, animation lifecycle and canvas rendering.
- `interaction-utils.js` — pure functions for geometry, sizing and expression selection.
- `tests/interaction.test.cjs` — unit checks for geometry, interaction bounds and deterministic state selection.

## Local development

```sh
python3 -m http.server 8000
```

## Tests

```sh
node --test tests/interaction.test.cjs
```

All rights reserved; see [LICENSE](LICENSE).
