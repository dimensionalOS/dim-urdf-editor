# Theme inventory: dim-urdf-editor

Where the app's own code sets a visual value (colors, gradients, shadows, radii, fonts, colors-as-opacity, 3D/canvas
colors), before Desktop's theme system changes. Taken at 408a9bf.

Classes: **(a)** reads a Desktop theme token today (named); **(b)** hardcoded but should come from the theme (token
proposed); **(c)** legitimately fixed (data, brand, image, interaction constant).

The page is one view: dimos-react's Scene3D (grid, background) with the app's own frame drawing (axis triads, link
labels, connection lines, translucent URDF visuals), glass Panels for the Frames tree and the Selected Frame, key
hints, a toolbar and Alerts. Controls are dimos-react (v0.3.x) components, which read the tokens themselves; they are
listed, not counted. The 3D frame colors are read from tokens at runtime (`cssColor("var(--x)")`) and re-read on every
skin change.

## Theme test page

`frontend/theme-test.html` (built to `dist/theme-test.html`, served at `/apps/dim-urdf-editor/theme-test.html`).
`?skin=<id>` picks the skin, `?section=<name>` shows one section full-page; no section stacks every section, one
screen each, in iframes. No backend: `src/theme_test/stubs.ts` answers `api/model` with the backend's own sample robot
(`src/theme_test/fixtures.ts`, from backend/sample.ts) and `api/files`, and silences the zenoh-gateway socket. Fixed
camera (the app's own default), frozen clock (2026-06-18 15:00 UTC), seeded `Math.random`, animations and transitions
off.

| Section | What it shows |
| --- | --- |
| `editor` | the sample robot as it opens: 3D frames, labels, connection lines, URDF boxes; Frames tree; Selected Frame "(none)"; sample hint; key hints; arrows toolbar |
| `selected` | a leg link selected: selected/neighbor/dimmed frame styles and labels, thick neighbor lines, warn-toned tree rows, the joint's fields (type, axis, limits, value slider), unsaved dot, undo enabled |
| `root-selected` | the root selected: no joint, origin rows disabled |
| `error` | the backend fails: the warn EmptyState over the empty scene |

Shots need WebGL: headless Chrome with `--disable-gpu` only gets it with `--enable-unsafe-swiftshader`.

## dimos-react components (themed inside dimos-react, not counted)

- `frontend/src/App.tsx`: Alert (info), AppShell, Button (default / primary / danger), Column, EmptyState (warn),
  Field, Heading, Hud, IconButton, KeyHints, Label, NumberInput, Panel (glass), Row, Select, Slider, Text (muted,
  warn tone), TextInput, Toolbar (floating), TopBar, Tree; `dimos-react/three`: Scene3D (background, grid), KeyboardFly,
  FatLines

## Values set by the app's own code

| Component / view | File:line | Value | Class | Token (today, or proposed) |
| --- | --- | --- | --- | --- |
| Selected Frame: x / y / z row letters | frontend/src/App.tsx:97 | `color: var(--axis-${axis})` (inline style) | a | --axis-x, --axis-y, --axis-z |
| 3D axis triads (shaft + head per axis) | frontend/src/scene/frames.ts:8-10, used :119 | `cssColor("var(--axis-x/y/z)")` | a | --axis-x, --axis-y, --axis-z |
| 3D selected frame: sphere + label background (95% alpha) | frontend/src/scene/frames.ts:11, used :70, :325 | `var(--fg)` | a | --fg |
| 3D label background, default (70% alpha) | frontend/src/scene/frames.ts:12, used :74 | `var(--card)` | a | --card |
| 3D label text on selected / neighbor | frontend/src/scene/frames.ts:13, used :70, :72 | `var(--bg)` | a | --bg |
| 3D frame sphere, default | frontend/src/scene/frames.ts:14, used :208, :325 | `var(--muted-fg)` | a | --muted-fg |
| 3D connection lines (60% opacity) | frontend/src/scene/frames.ts:15, used :255, :351 | `var(--muted-fg)` | a | --muted-fg |
| 3D hovered frame sphere | frontend/src/scene/frames.ts:16, used :325 | `var(--info)` | a | --info |
| 3D neighbor frames: sphere, label background, thick lines | frontend/src/scene/frames.ts:17, used :72, :256, :325, :352 | `var(--warn)` | a | --warn |
| first-paint fallback before /theme.css loads | frontend/index.html:10 | `background: var(--bg, #05070d)` | a | --bg (the `#05070d` fallback is the bundled Portal page color, kept by dim-app's vendor.js) |
| 3D link labels: font | frontend/src/scene/frames.ts:45 | `'32px "IBM Plex Mono", ui-monospace, monospace'` (canvas) | b | --mono (read like the colors) |
| 3D link labels: drawn once on a canvas, possibly before the font loads | frontend/src/scene/frames.ts:45-61 | the fallback monospace when IBM Plex Mono isn't loaded yet | b | redraw on `document.fonts` load (the theme test waits for the font first, so its shots are stable) |
| 3D label backgrounds: alphas | frontend/src/scene/frames.ts:70, :72, :74 | 0.95 (selected, neighbor), 0.7 (default) over --fg / --warn / --card | b | an overlay/label alpha from the theme (the new format's overlay group), or keep as is |
| 3D dimmed labels: opacity by light/dark | frontend/src/scene/frames.ts:77 | 0.2 on dark, 0.5 on light (`data-dr-dark`) | b | depends on the theme's light/dark (the new `mode.dark`); the two alphas could be a theme value |
| 3D dimmed frames | frontend/src/scene/frames.ts:313, :318-321 | opacity 0.5 (neighbor) / 0.22, saturation x0.5 | c | interaction state, the same in every skin |
| URDF visuals (boxes, cylinders, spheres) | frontend/src/scene/frames.ts:161-165 | the URDF's own `color`, opacity 0.25 | c | data (the translucency is a fixed design choice) |
| URDF visual outlines | frontend/src/scene/frames.ts:179 | the URDF's color, opacity 0.5 | c | data |
| app icon | icon.svg:4-17 | tile gradient `#0f1a33 → #07070f`, sheen/rim `#fff`, axis glyph `#ff2d55/#ff9bb5`, `#2ee87a/#e8ff7a`, `#3d8bff/#b3dcff`, scan rows `#fff/#e2e2e2/#c2c2c2`, bloom `#fffaf0`, glyph opacity .6 | c | brand (the icon migration to icon.* vars is a separate step) |

The sample robot's colors (fixtures.ts) are test data, not counted.

## Counts

- (a) reads a theme token: 10
- (b) should come from the theme: 4 (the label font, its load race, the label background alphas, the dimmed-label opacity by mode)
- (c) legitimately fixed: 4 (dimming constants, URDF visual colors and outlines, the app icon)
