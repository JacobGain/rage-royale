# Game modes

## Hit a Troop

Pick a troop and tap, click, or press keys to hit its training dummy. Play continues for as long as the player wants. The dummy returns to idle after each hit.

1. The troop picker opens on **Base**. **Evolution** and **Hero** filter the alphabetical troop grid to available variants. The search field narrows that list as you type while leaving the selected target in the arena. Keep the current troop when switching to an available variant. An unavailable variant leaves the arena empty and does not count hits.
2. Chain hits less than 600 ms apart to build a combo. The arena shows the combo and its timing bar, with stronger feedback at each milestone through 256×.
3. Where hit art is available, the arena shows a brief hit frame during recoil and then returns to idle. With reduced motion enabled, the pose and counter provide the feedback. [Troop art guide](troop-art-guide.md)

The sort button offers A–Z, Z–A, and elixir cost from lowest to highest. Equal-cost troops stay in alphabetical order. [Card cost reference](https://liquipedia.net/clashroyale/Portal%3ACards)

The stats panel shows **Today**, **This week**, and **Lifetime**. Each successful activation counts once. The totals are personal records.

## 3 Crown Simulator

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
| Victory Encore | Pick a celebratory effect to play over your finished 3 Crown Simulator card. |

Try additional modes only after the first two core loops are playable. Tower Tumble adds a choice about where to hit, Emote Pop is the simplest drop-in activity, and Victory Encore extends the image editor.
