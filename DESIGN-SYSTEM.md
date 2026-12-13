# Design system: "stone and wine"

One visual language for the website, the online studies and social media.
Every value below lives as a CSS variable in [`assets/css/tokens.css`](assets/css/tokens.css).
To change a colour or font everywhere, change it there.

## Colour

| Name | Hex | Use | Contrast on white |
|---|---|---|---|
| Gallery white | `#F5F3F0` | page background | – |
| Band | `#E8E2DC` | one darker full-width section per page | – |
| Surface | `#FBFAF8` | photo placeholders, panels | – |
| Ink | `#2A1A22` | body text, headlines | 14.9 |
| Muted | `#675D62` | captions, secondary text (4.9 on the band) | 5.7 |
| Line | `#CFCBC6` | hairline dividers | – |
| **Wine** | `#7A1F3D` | primary accent: buttons, "Get in touch" | 9.1 |
| Wine dark | `#5E1730` | button hover | – |
| Olive | `#6F7355` | earth tone, large shapes only (never small text) | 4.0 |
| **Lapis** | `#1A2C6E` | signature detail: links, active nav, tags | 11.6 |
| Lapis dark | `#121D4A` | link hover | – |
| Lapis light | `#4A66AC` | keyboard focus ring, thin highlights | 5.0 |

Lapis is sampled from the lapis lazuli pendant in the home portrait.
4.5 is the accessibility minimum for normal text, 3 for large text.

**Light and shade:** a bright gallery-white base, with ONE warm stone band per page behind the
most important section (Teaching: the workshops; a workshop page: the key facts).

**Restraint:** mostly white, stone and ink; wine for actions; lapis for small details.
No gradients, no extra colours without a decision.

## Type

- **Headlines:** Newsreader (serif), weight 400–500.
- **Body and interface:** Instrument Sans, weight 400–500.
- Both load from Google Fonts, with system fallbacks (Georgia / system sans).
- Sizes are fluid (they grow with the screen): page title 44–88px, section heading 28–40px,
  tile title 20–24px, body 17px, small 14px.
- Body text lines stay under about 68 characters.

## Spacing and shape

- Spacing scale: 4, 8, 16, 24, 40, 64, 96px (`--space-1` to `--space-7`).
- Square corners on images and tiles; buttons have a 2px radius.
- No drop shadows. Hairline borders only.
- Motion: short (200ms) and only in response to an action; off for users who ask for reduced motion.

## Rules of thumb

- Spend boldness in one place per page; everything else stays quiet.
- Underlines and lapis colour mean "this is a link". Nothing else uses them.
- No all-caps labels, no monospace labels, no numbered markers unless the content is a sequence.
- Real photos and research figures over decoration.
