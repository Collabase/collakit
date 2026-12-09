---
title: "CollaKit typography"
version: "0.0.0"
page: "typography"
sidebarTitle: "Typography"
icon: "type"
description: "The type of a Collabase app: Inter as the only typeface, the type roles for titles, body and controls, and how the Heading and Text elements map onto them."
---

Collabase uses one typeface, Inter, for every text including titles. The host loads it, so an app ships no font file and sets no font family. Text takes one of a few roles, and no size outside them is part of the scale.

## The roles {#roles}

| Role | Size and line height | Weight | Use |
|---|---|---|---|
| `type-title` | 26 / 32 | 600 | Page and detail titles |
| `type-section` | 16 / 24 | 600 | Section titles |
| `type-body` | 14 / 20 | 400 | Body text, table cells, inputs |
| `type-control` | 13 | 500, letter spacing -0.13px | Buttons, menus, tabs |
| `type-meta` | 13 | 400, in the `--ink-subtle` colour | Dates and counters |
| `type-caption` | 12 | 500 | Tooltips and badges |
| `type-tab` | 13 | 500 | Underlined tabs |

The role names are part of the [token contract](/developer/foundations/tokens#contract). The package carries their names but no CSS for them, so the host applies the roles through its elements.

## Elements and roles {#elements}

An app that uses elements gets the roles without naming them.

| Element | Renders as |
|---|---|
| `Heading` with `level={1}` | `type-title` |
| `Heading` with `level={2}` (default) | `type-section` |
| `Heading` with `level={3}` | `type-body` in weight 600 |
| `Text` with `size="md"` (default) | `type-body` |
| `Text` with `size="sm"` | `type-caption` |
| `Text` with `weight="medium"` | The size above in a medium weight |

`Text` also takes a `tone`: `default`, `muted`, `danger` or `success`. The tone sets the colour from the [ink and status tokens](/developer/foundations/color).

## Rules {#rules}

- Pick a role by purpose, not by the size you want. A page has one `Heading` of level 1.
- Do not scale a size across breakpoints. On a narrow view take the next smaller role.
- A label is in sentence case. Do not set labels in upper case with letter spacing.
- Code, identifiers and keys use the monospace stack of the system (SF Mono, Fira Code, Cascadia Code, ui-monospace). Use the `CodeBlock` element for code.
- A text size of 10px, `text-2xs`, exists for counters in dense chrome such as the navigation rail. It is not a role for app content.

## Attribution {#attribution}

Inter is Copyright (c) The Inter Project Authors, licensed under the SIL Open Font License 1.1. The package ships no font file, and its `NOTICE.md` carries the notice.

## Related {#related}

- [CollaKit elements](/developer/collakit-elements#text)
- [Design tokens and roles of the core](/developer/ui/tokens-and-roles#roles)
