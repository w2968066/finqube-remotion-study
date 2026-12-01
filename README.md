# Finqube · 完整产品演绎
A component-based Remotion reconstruction of the Finqube vertical product spot. Independent motion study. All charts, dashboard panels, orbiting elements and typography are drawn in React, CSS and SVG. The soundtrack is an original procedurally generated approximation.

## Run
Use Node.js 22+ and npm. From this directory:

```sh
npm ci
npm start
npm run still
npm run render
```

Studio opens the editable composition. The render writes `out/finqube.mp4` (H.264, 720 × 1280, 60 fps, 2,722 frames). The npm scripts generate the soundtrack locally. Remotion may download a headless browser on first run. To use an installed Chrome, pass `-- --browser-executable="/path/to/chrome"` to the render command.

## Timeline
| Seconds | Composition |
| --- | --- |
| 0–6 | Kinetic questions, lime highlight and orbiting accent |
| 6–12 | Spreadsheet tiles and client notifications fall into a translucent funnel |
| 12–20 | Dark dashboard reveal, lateral move and orbiting audience icons |
| 20–28 | Floating income, transaction and invoice cards, then a light dashboard |
| 28–39 | Free tier, upgrade, one-time price and lifetime access |
| 39–45.37 | Finqube waitlist end card |

The reference uses a heavy grotesque typeface. This reconstruction uses the system Arial/Helvetica stack, an ivory and forest-green palette, perspective-transformed panels and frame-driven easing. Scene timing, particle trajectories and sound are approximations. Text, branding and demo amounts follow the visual reference. No remote media is requested by the composition.

## Source
- `src/index.jsx` — composition, timing and animation
- `src/Finance.jsx` — reusable dashboard, charts and cards
- `src/style.css` — UI typography and layout
- `scripts/score.cjs` — reproducible PCM soundtrack
