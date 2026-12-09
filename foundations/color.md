---
title: "CollaKit colour"
version: "0.0.0"
page: "color"
sidebarTitle: "Colour"
icon: "palette"
description: "How colour works in a Collabase app: surface, ink, line, accent and status tokens, light and dark mode, and the accent presets an administrator picks."
---

An app does not choose colours. It names a role, and Collabase supplies the value for the person's mode and the instance's accent. CollaKit elements already do this, so an app that only uses elements follows light mode, dark mode and the accent without any colour code.

## Two axes {#two-axes}

| Axis | Who decides | Mechanism |
|---|---|---|
| **Light or dark** | Each person | The `dark` class on an ancestor of the page. The default follows the system setting |
| **Accent preset** | The administrator of the instance | The class `theme-{name}` on the `<body>` element, set under **Settings** → **System Theme** |

The two never depend on each other. Do not branch on the accent in your app, and do not set a preset class below the body: dialogs and popovers render at the body and would fall back to the defaults.

## Surface, ink and line {#neutrals}

Neutral colour comes in three groups. Each token has a light and a dark value, so one name covers both modes.

| Group | Tokens | Use |
|---|---|---|
| **Surface** | `--surface-page`, `--surface-panel`, `--surface-sunken`, `--surface-raised`, `--surface-hover`, `--surface-active`, `--surface-strong` | Page background, cards, wells, floating panels and interaction states |
| **Ink** | `--ink`, `--ink-muted`, `--ink-subtle`, `--ink-disabled` | Primary text, secondary text, hints and disabled text |
| **Line** | `--line-faint`, `--line-soft`, `--line-control`, `--line-strong` | Dividers, card borders, control borders |

| Token | Light | Dark |
|---|---|---|
| `--surface-page` | `#F7F8FA` | `#0E0F12` |
| `--surface-panel` | `#FFFFFF` | `#15171A` |
| `--surface-sunken` | `#F6F7F9` | `#1D1F23` |
| `--surface-raised` | `#FFFFFF` | `#24262B` |
| `--ink` | `#2F3443` | `#E6E8EB` |
| `--ink-muted` | `#565D70` | `#9EA3AB` |

Dark mode has no pure black. A surface is a step lighter than the one below it, and that step carries the elevation, because shadows are not visible on dark. Pick a surface by what sits under your element: a well on a panel reads clearly, the same well on the page background almost disappears, because the two are one step apart.

## Accent {#accent}

The accent is the interactive colour in light and dark alike: primary actions, selection, the active row and the focus ring. The default preset is `collabase`, a lime accent. Text and icons on an accent fill use the matching foreground token, never white.

| Token | Use |
|---|---|
| `--accent-brand` | The fill of primary actions and active indicators |
| `--accent-brand-foreground` | Text and icons on that fill |
| `--accent-brand-surface`, `--accent-brand-surface-hover` | A tinted surface with brand context |
| `--accent-brand-line`, `--accent-brand-border` | Thin lines and strokes in brand context |
| `--accent-brand-text`, `--accent-brand-text-strong` | Text and links in brand context |

Lime is a fill. On the default preset it has a contrast of about 1.1:1 on white, so never use it as text or as a thin line on a light surface.

### Presets {#presets}

The package carries these presets: `collabase`, `zinc`, `slate`, `stone`, `gray`, `neutral`, `red`, `rose`, `orange`, `green`, `blue`, `yellow` and `violet`. A preset recolours the accent slots and the focus ring. Neutrals and status colours stay as they are.

## Status {#status}

State colour does not change with the accent. Four tokens carry it: `--success`, `--warning`, `--info` and `--destructive`, each with a `-foreground` token for text on a solid fill. The elements `Badge`, `StatusPill`, `Alert` and `Banner` take a `tone` and use them for you.

Colour is never the only carrier of a state. Pair it with an icon or a text label, so a person who cannot tell the colours apart still reads the state.

## Charts {#charts}

Eight series colours, `--chart-1` to `--chart-8`, exist for data series in a drawing. Do not use them for status.

## Contrast {#contrast}

Every new colour pairing is held to WCAG AA: at least 4.5:1 for text, and at least 3:1 for large text and icons. How far the package guarantees this is on [Design tokens](/developer/foundations/tokens#contrast).

Four dark accent presets, `red`, `rose`, `blue` and `violet`, do not yet reach 4.5:1 for white text on their fill. They are a documented exception that the contrast check lists by name. The list only shrinks: once a preset reaches the floor the check reports the stale entry, so it gets removed. Do not rely on white text on those fills in dark mode, and use `--accent-brand-foreground`, which follows the preset.

## Related {#related}

- [Design tokens](/developer/foundations/tokens)
- [Typography](/developer/foundations/typography)
- [CollaKit](/developer/collakit)
