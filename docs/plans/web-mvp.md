# Web MVP plan

The goal is an easy-to-start diversion after a frustrating match that players can use for as long as they like. From the home screen, either mode should be one click or tap away. Both should fit on a phone and be easy to leave.

## First release

| Mode | Player goal | End of a session |
| --- | --- | --- |
| Hit a Troop | Build combos by hitting original cartoon training dummies. | The player leaves when ready. Targets remain available for continuous play. |
| 3 Crown Simulator | Put a rival name into a three-crown victory template and preview the result. | The player can save a PNG or clear the name and start another card. |

The first release has no accounts, multiplayer, Clash Royale account lookup, analytics, or server-side image processing. It uses original game art and UI. The Studio uses the supplied [3–0 result](references/three-crown-result.png) as a design reference. Rage Royale has no progression levels or unlocks. An editable player name, offline install, native builds, and additional modes can come later.

## Proposed web stack

- **React, TypeScript, and Vite.** Build the first version as a static browser app. React is familiar to the project owner and can handle the mode picker, inputs, and sprite swaps. Vite serves the app locally and produces the static bundle. [React setup guide](https://react.dev/learn/build-a-react-app-from-scratch)
- **Svelte.** Svelte with Vite would also suit these two client-side modes if learning Svelte is a project goal. SvelteKit adds built-in routing and rendering options that we can consider if the app grows beyond the initial screens. [Svelte overview](https://svelte.dev/docs/svelte/overview) · [SvelteKit introduction](https://svelte.dev/docs/kit/introduction)
- **Astro and Rust.** Astro's islands fit a content-heavy site with interactive widgets. Rust compiled to WebAssembly is an option if profiling a future simulation or image effect shows a compute bottleneck. [Astro islands](https://docs.astro.build/en/concepts/islands/) · [Rust to WebAssembly guide](https://developer.mozilla.org/en-US/docs/WebAssembly/Guides/Rust_to_Wasm)

## Browser implementation

- **App shell.** Use React, HTML controls, and CSS for the menu and training dummy so they work with touch, mouse, and keyboard. Load the Studio artwork when the player opens the editor.
- **Dummy state.** Keep the selected troop, variant, and combo in memory. Swap the idle and hit frames while keeping the arena focused and responsive. [Troop art guide](troop-art-guide.md)
- **Local stats.** Store hit totals in `localStorage`. Today uses the device's local date, This week uses the local Monday-to-Sunday calendar week, and Lifetime covers all recorded hits in that browser profile for the app. Count each hit once and test reloads, date boundaries, and concurrent tabs. Keep the mode playable when storage is unavailable. [MDN localStorage documentation](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- **Studio rendering.** Draw the bundled template and fitted text to Canvas 2D when the image or text changes. Keep the drawing logic in a TypeScript module that the React editor calls for both preview and export. Export a PNG with `toBlob()`. [MDN Canvas export documentation](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob)
- **Data handling.** Keep the entered name in the current browser tab and clear it on reset or reload. Persistent browser storage contains only hit totals. Serve locally during development. If the site is hosted later, serve static files over HTTPS and document the chosen host's actual logging in the [privacy policy draft](../privacy.md).
- **Mobile path.** Establish responsive layouts and touch controls in the web build. Revisit a PWA or a Capacitor wrapper after validating the web version, including image saving on phones. [Capacitor integration documentation](https://capacitorjs.com/docs/getting-started)

## Build order and acceptance

| Milestone | Work | Ready when |
| --- | --- | --- |
| 1. App shell | Set up the static app and add the home screen and mode navigation using the [UI guidelines](ui-guidelines.md). | Both modes open and return home on desktop and a narrow phone viewport. Navigation is usable by keyboard. The first visual review checks the blue-and-gold palette, beveled control states, and display type against the supplied references. |
| 2. Hit a Troop | Build continuous tapping, variant filters, combo reactions, and local hit totals. | Mouse, touch, and keyboard register rapid hits. Paired sprites return to idle, and reduced-motion mode retains pose feedback. Hit totals persist on reload and the daily and weekly periods roll over locally. |
| 3. 3 Crown Simulator | Build the rival name field, 3–0 card preview, and PNG export. Reserve a player-name area displaying `You`. | Preview and export match. Editing the rival name updates the zero-crown side. Empty, long, and non-Latin names have defined behavior. The output saves on desktop and a phone browser. |
| 4. Release check | Exercise the two modes in recent Chrome and Safari, including at least one phone browser. Measure the initial download, tap-to-feedback time, and PNG export time on the phone. Check privacy copy against the build and update patch notes. | Both core loops work. Rapid taps register, the preview stays responsive when typing, and the baseline timings are recorded. Browser request inspection shows that names and image data stay on-device during editing and export. |

The renderer can be prototyped with a plain card showing the 3–0 result and both name areas while the original Studio artwork is being designed.
