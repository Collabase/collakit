---
title: "CollaKit emoji"
version: "0.0.0"
page: "emoji"
sidebarTitle: "Emoji"
icon: "smile"
description: "How an app shows an emoji with the CollaKit Emoji element: the name instead of an image, the three sizes, unknown names and the Fluent Emoji notice."
---

Collabase draws its emoji from the 3D set of Fluent Emoji. An app does not ship an image. It names the emoji in English, and the host draws it.

```jsx title="An emoji by name"
<Emoji name="rocket" size="md" />
```

## Name an emoji {#names}

The `name` prop is the English name of the emoji in lower case, such as `rocket` or `test tube`. A name has up to 64 characters of letters, digits, spaces and a few marks. The element matches the name against the list of the Fluent set and ignores case.

An unknown name shows nothing. The host reports the prop as invalid, so check the name while you build the app instead of assuming that a missing emoji is a styling problem.

## Sizes {#sizes}

| `size` | Pixels |
|---|---|
| `sm` | 16 |
| `md` (default) | 24 |
| `lg` | 40 |

## Where the image comes from {#source}

The host serves the images from its own files, so an instance without internet access still shows them. If one image does not load, the host shows the plain Unicode glyph in its place.

## Use emoji with care {#care}

- An emoji is content. Use it where a person would choose one, such as a title or a reaction. For interface actions and states use an [icon](/developer/foundations/icons).
- Do not rely on an emoji to carry meaning alone. Add text next to it.
- Do not draw your own emoji as an image. A picture of an emoji does not follow the set, the size scale or the accessibility behaviour of the element.

## Attribution {#attribution}

Fluent Emoji is Copyright (c) Microsoft Corporation, licensed under the MIT licence (https://github.com/microsoft/fluentui-emoji). The package `@getcollabase/collakit` ships no emoji image, and its `NOTICE.md` carries the notice.

## Related {#related}

- [CollaKit elements](/developer/collakit-elements#emoji)
- [Icons](/developer/foundations/icons)
