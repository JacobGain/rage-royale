# Rage Royale

Rage Royale is a browser game in development for blowing off steam after a frustrating Clash Royale match. Tap a cartoon dummy for as long as you want or make a fictional three-crown victory image with a rival name of your choice.

The React, TypeScript, and Vite app includes **Hit a Troop**, an endless training target with quick-hit combos and local hit totals, and **3 Crown Simulator**, a live 3–0 card editor with PNG export. The [troop art guide](docs/plans/troop-art-guide.md) lists the available Base, Evolution, and Hero sprite pairs. The shared card preview and export renderer lives in `src/victory-card.ts`.

The starter troop names reference the [Clash Royale Fan Kit](https://fankit.supercell.com/clashroyale). The roster and tile colors live in `src/Rival.tsx`.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check the app and build the static site into `dist/`.

- [Web MVP plan](docs/plans/web-mvp.md) covers scope, architecture, and milestones.
- [Game modes](docs/plans/game-modes.md) describes the gameplay and image editor.
- [Troop art guide](docs/plans/troop-art-guide.md) documents the approved Archer Queen sprites and the workflow for new idle and hit pairs.
- [UI guidelines](docs/plans/ui-guidelines.md) defines the toy workshop art direction, typography, screen layouts, and controls.
- [Privacy draft](docs/privacy.md) records the intended data handling for the web MVP.
- [Patch notes](docs/patch-notes/README.md) tracks changes by release.
- [Studio templates](assets/templates/README.md) links to the supplied 3–0 screenshot and describes the artwork to build for the editor.

[GitHub repository](https://github.com/JacobGain/rage-royale)
