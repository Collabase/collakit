---
title: "CollaKit icons"
version: "0.0.0"
page: "icons"
sidebarTitle: "Icons"
icon: "shapes"
description: "How an app shows icons with the CollaKit Icon element: semantic names, the three sizes, labels for screen readers, and the attribution of the Solar licence."
---

An app shows an icon by naming it. The host draws it from the icon layer of Collabase, so the icon matches the rest of the interface, follows the text colour and works in light and dark mode. An app ships no icon file.

```jsx title="An icon with a label"
<Icon name="Calendar" size="md" label="Calendar" />
```

## The style {#style}

Icons are Solar in the style Bold Duotone: a solid shape with a second tone drawn at half opacity. They use `currentColor`, so an icon takes the colour of the text around it. A glyph that Solar lacks comes from a second set in the same weight, or is drawn by Collabase in the same style. An app does not need to know which.

## Name an icon {#names}

The `name` prop takes a semantic name such as `CalendarIcon`. The names of an older icon library also resolve, so `Calendar` and `CalendarIcon` show the same glyph. A name that matches nothing shows the link icon, so check the result when you pick a name.

A name is letters and digits only and at most 64 characters. The same rule applies to the `icon` prop of `IconButton`.

## Sizes {#sizes}

| `size` | Pixels | Use |
|---|---|---|
| `sm` | 16 | Inline with text |
| `md` (default) | 20 | Standard interface icons |
| `lg` | 24 | Prominent places such as an empty state |

## Labels {#labels}

An icon without `label` is decoration and is hidden from screen readers. Give an icon a `label` when it carries meaning on its own, such as a status icon next to no text. When text already says the same, leave the label out.

Use `IconButton` for an icon that triggers an action. It requires a `label`, which becomes the accessible name and the tooltip.

## Colour {#colour}

An icon inherits the text colour. For a state, put the icon in an element that already carries the tone, such as `Badge` or `Alert`, rather than colouring it yourself. See [Colour](/developer/foundations/color#status).

## Attribution {#attribution}

The Solar Icon Set by 480 Design is licensed under Creative Commons Attribution 4.0 (CC BY 4.0). The package `@getcollabase/collakit` ships no icon files, and its `NOTICE.md` carries the notice. An app that shows these icons through CollaKit names the set and the licence in its own notices.

```text title="A line for the notices of your app"
Icons: Solar Icon Set by 480 Design, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
```

## Related {#related}

- [CollaKit elements](/developer/collakit-elements#icon)
- [Icon layer of the core](/developer/ui/icons)
- [Emoji](/developer/foundations/emoji)
