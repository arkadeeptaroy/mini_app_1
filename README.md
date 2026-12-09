# Do You Love Me?

A playful vanilla-JavaScript micro-interaction featuring Bubu and Dudu, changing button sizes, animated reactions, a bounded evasive button and a celebration.

[Play the demo](https://arkadeeptaroy.github.io/mini_app_1/)

## Features

- Responsive layout for narrow screens, landscape orientation and desktop browsers.
- Mouse-only playful evasion; touch and keyboard controls remain usable.
- An always-available **No, really** action and a replay button on either result.
- Single canvas animation for confetti, with reduced-motion and background-tab support.
- No framework, backend, tracking or build step.

## Run locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. For the interaction-utility tests (Node.js 18+):

```sh
node --test tests/interaction.test.cjs
```

`index.html` defines the page, `styles.css` preserves the visual theme, `app.js` handles interaction and animation, and `interaction-utils.js` contains testable positioning and size calculations. The original artwork is retained in `image.png`.

All rights reserved; see [LICENSE](LICENSE).
