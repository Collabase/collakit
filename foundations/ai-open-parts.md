---
title: "CollaKit AI patterns, open parts"
version: "0.0.0"
---

Four parts of an AI surface are not fixed by a token or an element. This file states what an app does for each, and the full guidance is in [AI patterns](./ai-patterns.md).

## Contrast {#contrast}

The pairs `--ai-ink` and `--ai-accent` on `--ai-surface` are checked at 4.5:1 for light and dark mode. An app that draws a frame of its own uses these tokens and invents no new values, so the check holds for it too.

## Thinking and streaming {#thinking-and-streaming}

A server function returns one answer, so the app decides what to show while a call runs. Show a line with the work in progress, or put an answer that is still being worked out in the `Reasoning` element with `streaming` set. Steps go in `ChainOfThought`. Both only display what the app gives them.

## Errors and uncertainty {#errors-and-uncertainty}

A refusal has a closed code, and the app says in its own words what happened and what the person can do. A model can be wrong, so a result is a proposal until the person accepts it, and the previous value stays until then.

## What the AI calls itself {#self-naming}

The name is Collabase AI, as in the product. The app does not name a model provider. Where an instance must name one for legal reasons, the administrator does it in the settings of the instance, not the app.
