---
title: "CollaKit special design"
version: "0.0.0"
---

Two parts of the Collabase look need more than a token: dark mode and the chrome around an app. Both follow rules that an app inherits when it uses elements, and that an app has to respect when it draws its own surface.

## Dark mode {#dark-mode}

Dark mode has no pure black. Surfaces are near-neutral grays with a faint cool cast, and each one is a step lighter than the one below it. That step carries the elevation, because a shadow is not visible on a dark background.

| Surface | Light | Dark |
|---|---|---|
| `--surface-page` | `#F7F8FA` | `#0E0F12` |
| `--surface-panel` | `#FFFFFF` | `#15171A` |
| `--surface-sunken` | `#F6F7F9` | `#1D1F23` |
| `--surface-raised` | `#FFFFFF` | `#24262B` |

- Never write `#000`, `bg-white` or a hex of your own. Use the surface tokens, so a change of the ladder reaches your app.
- There is one hover token, `--surface-hover`. A hand-picked hover renders darker than its surface in dark mode.
- Never put white text on an accent fill. Use `--accent-brand-foreground`.
- Photos and user images keep their colours. Do not invert or filter them.

## App chrome {#app-chrome}

The header, the rail and the sidebars around an app belong to the host. An app fills the content area and does not redraw them. When an app draws its own toolbar or page head, it matches the measures of the host.

| Part | Measure |
|---|---|
| Header row | 48 px high |
| Controls in the header and in toolbars (search, buttons, switchers) | 32 px high, rounded like a control |
| Form and dialog footer buttons | 36 px high, level with the inputs beside them |
| Icon-only action | A button with a tooltip that carries the label |

A primary action on a page head uses the brand button, a secondary action inside a sidebar uses the neutral variant. A compact action grows with its label, so a longer German or French label is never cut.

## Related {#related}

- [Colour](color.md)
- [Typography](typography.md)
- [Design tokens](tokens.md)
