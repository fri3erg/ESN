# ESN Visual Identity Manual (VIM): what applies to a party game

Condensed from the international VIM, **2023 edition**: https://issuu.com/esnint/docs/visual_identity_manual_-_2023
(33 pages; the text isn't in the page source, but each page is an image at
`https://image.isu.pub/231105112218-fa19194278b14bbd8e49160d4674b882/jpg/page_<1-33>.jpg`). Supplied by the organiser in
December 2026. No separate ESN Italia manual was found; if the organiser supplies one, it wins: update this file.

## How strict to be

The organiser wants the games *close to* VIM compliant, since they stay live, not policed line by line (December 2026).
- **Titles, award names, headings, posters and page names**: avoid the obvious conflicts (drinking, drunkenness, nudity...). Propose another name.
- **Content inside a game** (sentences, missions, words): a light joke is fine. Mention only what is clearly over the line, once.
- **Logo, colours, credit**: always right, they cost nothing. A game that is *about* drinking gets no ESN logo, name or strip (`limoncello/`).

## Required

**Content.** Strictly forbidden in anything made in ESN: nudity, drunkenness, vandalism, racism, any sign of intolerance.
Check names, jokes, emoji and missions for this, especially drinking ("Best Drinker", "take a shot").
**Alcohol** (p. 29): nothing may encourage drinking or have alcohol as its main focus. It may appear only as a side detail
of people having fun together, without excess.

**Language.** British English: colour, centre, organise, programme.

**Logo and star**
- Use the official files as provided, in [assets/logos](assets/logos). Never redraw, retype or generate them.
- Use the ESN Bologna logo (section name in the second line of the descriptor). The star is the only part that can be
  used alone. The version without descriptor is for print only, when the descriptor would be illegible.
- Full colour preferred; otherwise all in one ESN colour, black or white. Don't mix variants.
- No stretching, rotating, cropping, outlines, shadows, glows, gradients, 3D or added elements.
- Safe zone (p. 13): nothing closer than the gap between the star and the "E", page edges included, and more is better
  ("let it breathe"). In our files that gap is 5.5 of the 144 units of width, and the artboard already leaves 8 (5.9 at the
  bottom): if nothing overlaps the `<img>` box, the rule holds. Around the star alone the zone is a circle (star in a
  square, square in a circle).
- Every part legible against the background. On a busy or clashing background use the white or black version.
- One logo **or** one star per screen or poster. The star is never decoration, a pattern, a letter or a bullet.
- Animated: show it unaltered at the end for at least 1 second. Simplest: don't animate it.

**Colours** (never altered). On a screen, and in any RGB file, always the exact HEX below, `rgba()` tints included
(`rgba(122, 193, 67, .5)`). The logo files ESN gives us are print versions whose colours shift on a screen; the ones in
`assets/logos` are already corrected to these values. Do the same with any new official file.

| | HEX (screen) | CMYK (print) |
|---|---|---|
| Cyan | `#00aeef` | 100 0 0 0 |
| Magenta | `#ec008c` | 0 100 0 0 |
| Green | `#7ac143` | 57 0 100 0 |
| Orange | `#f47b20` | 0 64 100 0 |
| Dark Blue | `#2e3192` | 100 100 0 0 |

Black and white are not ESN colours. Other colours are allowed when they suit the situation, ESN ones are "highly recommended". The palette should be the backbone of the design; two colours are usually enough.

**Fonts.** Kelson Sans for titles, Lato for body text. Oswald or Francois One are the accepted stand-ins for Kelson.
`assets/fonts/title-700.woff2`, which every page uses, is Oswald.
Kelson itself is in `assets/kelson/` (all weights, plus `Kelson-Bold.woff2`), on the organiser's computer only: git ignores
it, because the file says "All rights reserved", this repo is public, and a page that uses it makes it downloadable.
Use it for print: set `"title"` to `Kelson-Bold.woff2` in the print-qr config and commit the PDF and PNG but not the HTML,
which embeds the font. For a web page, use it only once the organiser confirms with ESN that web use is allowed.
The organiser doesn't want it applied to the games made before December 2026.
Work Sans belongs to the logo descriptor only: don't use it elsewhere.

## Where a theme has freedom

Local events may have their own logotype (the game's title art). For it the VIM *suggests* at least one ESN colour and the
star. So a theme (gold gala, terracotta portici) is fine, with its title in a themed font, as long as it carries
an exact ESN colour as a visible accent and the official logo or star. Custom artwork must not contain the star, "ESN" or
the section name, and must not look like a logo.

Questions: the section's Communication Manager, then the National one; international team ci-team@esn.org.
