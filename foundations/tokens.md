---
title: "CollaKit design tokens"
version: "0.0.0"
page: "tokens"
sidebarTitle: "Tokens"
icon: "swatch-book"
description: "How an app reads the CollaKit tokens: the CSS and JSON files, the token groups, the AI tokens, the stable contract and the contrast the package checks."
---

The package `@getcollabase/collakit` carries the design tokens of Collabase. An app that draws something the elements do not cover reads the same values as the core, so it matches in light mode, dark mode and every accent preset.

<Note>
  Most apps need no tokens. The CollaKit elements already use them. Reach for a token only for something you draw yourself.
</Note>

## Files {#files}

| Export | Content |
|---|---|
| `@getcollabase/collakit/tokens.css` | Token values for light and dark and for every accent preset |
| `@getcollabase/collakit/tokens.json` | The same data for tools, in the groups `tokens`, `presets` and `roles` |

The files are generated from the core styles, so they follow the core and are never edited by hand. How the generator works is on [Token package](/developer/ui/collakit-tokens).

## Use the tokens {#use}

Light values sit on `:root`, dark values on `.dark`, and each preset on `.theme-{name}` with a `.dark .theme-{name}` twin. Put `dark` on an ancestor for dark mode and `theme-{name}` on the body for a preset.

Colour tokens are HSL triples without the function, so wrap them in `hsl()`. Tokens that hold a full value, such as the shadows and `--backdrop`, are used as they are.

```css title="Read a token"
.panel {
    background: hsl(var(--surface-panel));
    color: hsl(var(--ink));
    border: 1px solid hsl(var(--line-soft));
    box-shadow: var(--sh-card);
}

.panel .hint {
    color: hsl(var(--ink-muted));
}
```

For an alpha value use the slash form: `hsl(var(--accent-brand) / 0.2)`.

## Token groups {#groups}

| Group | Tokens |
|---|---|
| **Surface** | `--surface-page`, `--surface-panel`, `--surface-sunken`, `--surface-raised`, `--surface-hover`, `--surface-active`, `--surface-strong` |
| **Ink** | `--ink`, `--ink-muted`, `--ink-subtle`, `--ink-disabled` |
| **Line** | `--line-faint`, `--line-soft`, `--line-control`, `--line-strong` |
| **Accent** | `--accent-brand` and its `-foreground`, `-surface`, `-surface-hover`, `-line`, `-border`, `-text` and `-text-strong` slots |
| **Status** | `--success`, `--warning`, `--info`, `--destructive`, each with a `-foreground` token |
| **AI** | `--ai-surface`, `--ai-line`, `--ai-ink`, `--ai-accent` |
| **Chart** | `--chart-1` to `--chart-8` |
| **Shape and depth** | `--radius`, `--sh-control`, `--sh-primary`, `--sh-card`, `--sh-menu`, `--sh-dialog`, `--backdrop`, `--backdrop-blur` |
| **Motion** | `--speed-quick` (100ms), `--speed-slow` (250ms) |
| **Control** | `--control-height` (32px), `--control-fill`, `--control-border`, `--control-hover` |

The package also carries the names that installed shadcn components read, such as `--background`, `--primary` and `--border`, and the sidebar tokens. New code uses the surface, ink and line names.

### AI tokens {#ai}

Content that a model generated has its own tokens, so a reader can tell it from content a person wrote. They are a violet at hue 262 and are the same for every accent preset.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ai-surface` | `#F6F3FC` | `#221C2C` | Background of generated content |
| `--ai-line` | `#D7CDEA` | `#443956` | Its edge |
| `--ai-ink` | `#3F2768` | `#E3DBF0` | Its text |
| `--ai-accent` | `#5B30A6` | `#BA97F7` | Its accent, for example an icon |

The patterns for showing AI content are on [AI patterns](/developer/foundations/ai-patterns).

## Contract {#contract}

`CONTRACT.md` in the package lists every role, preset and token name. A name in it keeps its meaning until a major release of CollaKit, so an app that reads it does not break in a minor release. The package never defines a name of its own: a new token is added to the core first and then generated.

## Contrast {#contrast}

The generator checks these pairs in light and dark mode and fails when one is below WCAG AA (4.5:1):

- `--ink` and `--ink-muted` on `--surface-page`, `--surface-panel` and `--surface-raised`.
- `--ai-ink` and `--ai-accent` on `--ai-surface`.
- `--accent-brand-foreground` on `--accent-brand`, for every preset.

Four dark presets are known exceptions: `red`, `rose`, `blue` and `violet` have white accent text between 3.67:1 and 4.23:1. They stay unchanged until the owner decides between darker text and a lighter fill. A pairing that the check does not list, such as `--ink-subtle` or `--ink-disabled` on a surface, is not guaranteed. Check it before you ship it.

## Related {#related}

- [Colour](/developer/foundations/color)
- [Typography](/developer/foundations/typography)
- [Token package](/developer/ui/collakit-tokens)
- [Design tokens and roles of the core](/developer/ui/tokens-and-roles)
