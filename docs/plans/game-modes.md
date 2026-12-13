# Game modes

## Tap a Rival

The player takes out their frustration on an original cartoon training dummy. Prototype the scarecrow knight first with four visible stages and a single big finish. It's a straw practice target wearing a patchwork tin breastplate, a crooked bucket helmet, and a painted grin. Hits dent the tin and loosen the straw before the dummy collapses into a pile of toy parts. The [rival designs](ui-guidelines.md#rival-designs) include a Workshop Witch concept for later.

1. Open the mode and start tapping or clicking the dummy. Keyboard activation works too.
2. Adjust the hit effects at any time. **Gentle** emphasizes pose changes. **Punchy** adds a brief recoil and larger particles. Offer a dummy selector once there is more than one design.
3. Keep tapping as long as you like. Each hit gets immediate visual feedback, and the dummy eventually breaks into cartoon pieces. The next activation brings in a fresh dummy and lands the first hit. The player can leave whenever they like.

Start tuning around eight hits per dummy. Play has no time limit, levels, score, or unlocks. Make the dummy a large focusable control with a visible damage indicator. The system's reduced-motion preference takes priority over the chosen effect style. Sound effects are optional polish and should have a mute control if added.

Show **Today**, **This week**, and **Lifetime** hit totals in a collapsible **Stats** panel. Count each activation that lands a hit once, including the activation that brings in a fresh dummy. Treat the totals as personal records with no goals or rewards attached.

## Three-Crown Studio

The player types a rival name into a fictional 3–0 victory card, previews the card, and saves it as an image. The supplied [victory screenshot](references/three-crown-result.png) establishes the result and the two name roles for an original Rage Royale card.

| Text in the reference | Role | Editor behavior |
| --- | --- | --- |
| `Trainer Earl` | Rival name on the zero-crown side. | Use the **Rival name** input in the first release. |
| `You` | Player name on the three-crown side. | Display `You` in the first release. Add an optional **Player name** input later, with `You` as the fallback when blank. |

1. Open the mode to see the template and an empty rival name field.
2. Enter a name to update the preview. Trim surrounding whitespace and fit text inside the template's name area. If a name exceeds the legible space, show the limit before export and let the player shorten it.
3. Save the preview as a PNG. Use a generic filename. A reset clears the previewed name.

Give each name its own text area in the [original template](../../assets/templates/README.md) so the player input can be added later using the same preview and export renderer. Include a small, readable Rage Royale label in the exported composition so the saved image reads as a custom victory card.

## Ideas for later playtests

| Idea | How it plays |
| --- | --- |
| Tower Tumble | Knock apart a stack of original toy towers by choosing where to tap. |
| Emote Pop | Pop a screenful of original cartoon reaction bubbles at your own pace. |
| Victory Encore | Pick a celebratory effect to play over your finished Three-Crown Studio card. |

Try additional modes only after the first two core loops are playable. Tower Tumble adds a choice about where to hit, Emote Pop is the simplest drop-in activity, and Victory Encore extends the image editor.
