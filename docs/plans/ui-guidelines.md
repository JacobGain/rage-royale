# UI guidelines

## Visual direction

Use the supplied Clash Royale menu, match result, and type specimen as visual references. The target is the same broad arcade-fantasy feel through saturated royal blues, bright gold actions, chunky display lettering, and beveled controls. Put that treatment in Rage Royale's toy workshop, with midnight-blue walls and painted-wood props lit from above. Keep the wordmark, screen composition, icons, and playable artwork original to Rage Royale.

- **Lettering.** Use Archivo Black for headings, action labels, the wordmark, and the `3–0` score. Give large lettering a short, dark drop shadow to pick up the weight and depth of the supplied specimen. Use `system-ui` for form fields, rival names, and status messages so names can use the browser's script fallbacks. Bundle the display font locally with its license. [Font reference](references/type-specimen.png) · [Archivo Black license](https://github.com/google/fonts/blob/main/ofl/archivoblack/OFL.txt)
- **Illustration.** Use the reference art's expressive poses, readable silhouettes, and directed lighting as cues for original toy rivals and props. Design a single rival at a time and keep its face readable through all damage stages. [Character art reference](references/character-art.png)
- **Hierarchy.** Use a clear central focal point, a gold primary action, and smaller blue utility controls. On the home screen, the two mode cards do the navigation. Each mode gets one main interaction and a visible path home. [Screen reference](references/game-screen.png)
- **Icons.** Give original pictograms simple silhouettes, broad highlights, and a dark edge that reads at small sizes. Use a workshop door for Home, a wrench for Settings, and tally marks for Stats. Pair icons with visible labels on the main controls.

## Rival designs

Build the dummies as parodies of familiar fantasy roles. Let the scarecrow's armor signal “knight” and the rag doll's robes signal “witch.” Give Rage Royale its own silhouettes, costume details, faces, and palettes.

| Rival | Look and hit feedback | Scope |
| --- | --- | --- |
| Scarecrow Knight | Straw on a wooden stand, a crooked bucket helmet, and mismatched tin armor over a russet tunic. The armor dents and the straw comes loose before the stand falls apart. | First playable dummy |
| Workshop Witch | A rag doll with a patchwork plum robe, oversized collar, and stitched sleeves. Paper moths puff out of the sleeves with each hit. | Later rival concept |

Use the card pages as references for the broad roles of an armored brawler and a spellcaster when sketching the workshop dummies. [Knight card](https://royaleapi.com/card/knight) · [Witch card](https://royaleapi.com/card/witch) · [Card art directory](https://github.com/RoyaleAPI/cr-api-assets/tree/master/cards)

## Design tokens

| Role | Starting value | Use |
| --- | --- | --- |
| Background | `#10192B` | Workshop wall and page background |
| Surface | `#1C2B44` | Mode cards, form, and control bar |
| Main text | `#F7F0E2` | Titles and labels on dark backgrounds |
| Secondary text | `#BCCADD` | Supporting labels and status on dark backgrounds |
| Primary gold | `#FFD66A` to `#EEA522` with `#201505` text | Gold button face, lit at the top and darker at the base |
| Royal blue | `#1F5EC3` to `#174695` with `#F7F0E2` text | Secondary controls and the player side of the victory card |
| Rival raspberry | `#9E3056` with `#F7F0E2` text | Rival side of the victory card |
| Focus ring | `#8EE5DD` | Use a visible offset against a dark surface so the outline is distinct from the amber button |
| Workshop wood | `#A86D46` | Bench and props in illustrations |

Use a `4 / 8 / 12 / 16 / 24 / 32` px spacing scale, 12 px control corners, and 18 px card corners. Use a 16 px base size for fields and controls, 24 px for mode headings, and 32–48 px for the home title. Give every interactive target at least 44 × 44 CSS px. Keep the main text and form labels on solid surfaces.

Use a thin top highlight, a dark outer edge, and a 4 px shaded underside to make buttons look raised. On press, move the face down 2 px and shorten the underside so the button looks pressed. Give the workbench and mode cards a blue rim around a midnight inset. Use gold for the main action and keep supporting actions blue or neutral so each screen has a clear focus.

## Screen layouts

| Screen | Phone layout | Wider layout |
| --- | --- | --- |
| Home | Place the Rage Royale wordmark above two stacked mode cards. Put Tap a Rival first. Each card has one illustration, its title, and a short description. The whole card is the control. | Put both cards side by side in a centered grid. |
| Tap a Rival | Put **Home** and a compact **Settings** control above a large interactive dummy on its workbench. Put the damage indicator and collapsible **Stats** below. Keep the same tap target available when the dummy breaks. | Keep the workbench centered and cap its width so the target stays prominent. |
| Three-Crown Studio | Put **Home** and the mode title above the rival-name field, then show the live card and **Save PNG**. Keep **Reset** available when there is a name to clear. | Put the preview and form side by side, with the same keyboard order as on mobile. |

Use 16 px side padding on phones and 24 px or more on wider screens. Verify the layout at 320 and 390 CSS px, and switch to two columns when at least 760 CSS px is available. Let the editor scroll on short screens or while the keyboard is open.

## Interaction and export

- Keep labels in sentence case. Show visible focus on every control and give changes such as damage stages and export errors a text equivalent. Use color to reinforce the status.
- Let the player choose **Gentle** or **Punchy** hit effects. For reduced motion, switch directly to the new pose and damage indicator. If sound is added, include a labeled mute control.
- Give the portrait victory card an original scoreboard layout with a large `3–0` near the top, two name rows, three amber crown marks in the player row, and a small Rage Royale footer. Start at 720 × 1280 px for the exported card. Keep the rival name on the zero-crown row and `You` on the player row. Preview and export use the same composition. [3–0 result reference](references/three-crown-result.png)
- Give the editor a persistent **Rival name** label. Explain overlong names beside the field. Keep the preview in view while typing where the viewport allows, and show a short message if export fails.

## Artwork sources

- Start with Supercell's official fan kit for character, illustration, and icon references. The Creators page describes the collection and links to the kit. [Official fan kit](https://fankit.supercell.com/) · [Supercell Creators overview](https://creators.supercell.com/en/features/fankit)
- The linked repositories document Clash Royale materials. RoyaleAPI's `LICENSE` file points to Supercell's Fan Content Policy. `smlbiobot/cr` describes its contents as Clash Royale data and cards, and `cr-assets-png` identifies its images as files from the Clash Royale APK. [RoyaleAPI license file](https://github.com/RoyaleAPI/cr-api-assets/blob/master/LICENSE) · [Clash Royale data repo](https://github.com/smlbiobot/cr) · [APK image repo](https://github.com/smlbiobot/cr-assets-png)
- Supercell's published policy excludes new games based on its assets. Use the supplied images as visual references for original characters, controls, and card artwork. The MVP art list is one toy rival with four poses (intact, two damage stages, and broken), a workshop backdrop, and an original victory card. [Supercell Fan Content Policy](https://supercell.com/en/fan-content-policy/)
