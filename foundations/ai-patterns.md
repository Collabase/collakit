---
title: "CollaKit AI patterns"
version: "0.0.0"
page: "ai-patterns"
sidebarTitle: "AI patterns"
icon: "sparkles"
description: "How an app shows generated content: the AI mark and tokens, the states of a call, errors and limits, and how the person stays in charge of the result."
---

An app that uses [Collabase AI](/developer/ai) decides what the reader sees. The host decides what the model may do. This page covers the first part: how generated content looks, how it is marked, and what the page shows while a call runs, fails or is refused.

<Note>
  The patterns here are guidance for the screen. The rules of the call itself, such as the manifest lines, the fence around content and the limits, are on [Use Collabase AI](/developer/ai) and are not repeated.
</Note>

## Mark generated content {#mark}

A reader must be able to tell text a model wrote from text a person wrote. Do both of these for every generated text:

- Put the [`AiMark`](/developer/collakit-elements#aimark) element next to it. It draws the AI sign of Collabase, so do not draw your own. `kind="sign"` is the sign alone, `chip` a small label and `status` a line. The `model` prop only names a model in the label. It never selects one.
- When you draw the surface yourself, give it the AI tokens: `--ai-surface` for the background, `--ai-line` for the edge, `--ai-ink` for the text and `--ai-accent` for an icon or a single accent. Values and the checked contrast are on [Tokens](/developer/foundations/tokens#ai).

```css title="A frame for generated content"
.generated {
    background: hsl(var(--ai-surface));
    color: hsl(var(--ai-ink));
    border: 1px solid hsl(var(--ai-line));
    border-radius: var(--radius);
}

.generated .sign {
    color: hsl(var(--ai-accent));
}
```

Rules that keep the mark honest:

- Use the AI tokens only for content a model produced. A person's text in an AI-coloured frame misleads the reader about its source.
- Mark the text where it is read, not only where it was made. A summary copied into a task description loses its frame, so say in the text or next to it that it was generated, or let the person edit it first and then store it as their own.
- Do not rely on colour alone. The mark carries text or a label for people who cannot tell the tint apart.
- The AI tokens are the same for every accent preset, so the frame does not change when the administrator picks another accent.

Depth and motion follow the other tokens. There is no AI-specific shadow token: use the [shape and depth tokens](/developer/foundations/tokens#groups) as you would for any card. Use `--speed-quick` and `--speed-slow` for transitions, and turn off looping or decorative movement for people who set `prefers-reduced-motion`.

## Show where the answer comes from {#sources}

The host cannot check a model's answer, and neither can the reader at a glance. Give them something to check against:

- [`Sources`](/developer/collakit-elements#sources) lists the items behind an answer, up to 20, each with a title and optionally a link and a snippet. The host links an address only when the window accepts it.
- [`InlineCitation`](/developer/collakit-elements#inlinecitation) puts a numbered marker inside a text that opens its source.
- [`Message`](/developer/collakit-elements#message) shows one message of an exchange. An assistant message carries the AI sign, so you do not add an `AiMark` to it. `Sources` can follow as its child.

The model does not produce a list of sources by itself. Build it from the blocks you passed in `context` of the call, for example the title and the link of each page you sent, and show that list.

## Send content in `context` {#context}

Content from Collabase belongs in `context`, never in `prompt`. `withCollabaseContext` builds the input so that this holds by construction:

```ts title="Content goes to context"
import { aiGenerate, withCollabaseContext } from "@getcollabase/app-sdk/server";

const outcome = await aiGenerate(
    ctx,
    withCollabaseContext([{ label: "Task description", text: description }], {
        system: "You write summaries of one or two sentences.",
        prompt: "Summarise the task.",
        maxTokens: 200,
    }),
);
```

`ctx.ai` and `ctx.platform.ai` are the same call. The fence, the pseudonyms for people and the audit entry are on [Use Collabase AI](/developer/ai#put-content-from-collabase-in-context).

## States of a call {#states}

A call has a state the reader should see. `aiGenerate` returns a value instead of throwing, and its `status` maps to the screen:

| State | When | What the page shows |
|---|---|---|
| **Running** | The call has not returned | A line with the work in progress. A status [`AiMark`](/developer/collakit-elements#aimark) fits. The page keeps working, and the person can leave it |
| **Done** | `status` is `ok` | The text with its mark, and the actions to keep or discard it (see [Stay in charge](#charge)) |
| **Refused** | `status` is `error` with a known `code` | The message of the table below, in your own words, and what the person can do about it |
| **Invalid** | `status` is `invalid` | A message that your own input was wrong. Treat it as a bug in the app, not a message for the person |
| **Failed** | `status` is `failed` | A neutral message that it did not work, and a retry. Do not show the `code` as a text |

A model call can take several seconds. A server function stops after 10 seconds, so keep `maxTokens` small or run longer work in a job. A job that calls AI needs `aiBackground` in the manifest, and the administrator confirms that line when they activate the app. Without a person who started the call, the host answers `AI_BACKGROUND_NOT_ALLOWED`.

Show a long answer that is still being worked out in the [`Reasoning`](/developer/collakit-elements#reasoning) element with `streaming` set, or the steps in [`ChainOfThought`](/developer/collakit-elements#chainofthought). Both only display what your app gives them. A server function returns one answer, so the app decides which text it has to show. The elements do not call a model.

## Errors and limits {#errors}

A refusal has a code from `AI_ERROR_CODES`. Say what happened and what the person can do. Do not show the code or the text of the host.

| Code | What the person reads | Action |
|---|---|---|
| `AI_UNAVAILABLE` | The instance has no AI | Show the part of the page that works without a model. Do not offer a retry |
| `AI_NOT_ALLOWED` | The person or the app may not use Collabase AI | Say who decides: the administrator. Hide the AI action if you can know in advance |
| `AI_BACKGROUND_NOT_ALLOWED` | A call without a person was refused | A bug of the app: declare `aiBackground` or start the call from a person |
| `AI_APP_QUOTA_EXCEEDED` | The app reached a limit | Wait `retryAfterSeconds` when the host names it, then offer the action again |
| `AI_BUDGET_EXCEEDED` | The AI budget of the person is used up | Say it plainly. A retry does not help until the budget changes |
| `AI_PROVIDER_ERROR` | The model did not answer or answered badly | Offer a retry. The text of the error stays opaque on purpose |

The limits of the app are fixed and cannot be raised: 60 calls a minute for the app and 20 for one person, and 500,000 tokens in 24 hours. The exact values are on [Use Collabase AI](/developer/ai#limits-and-costs). A page that triggers a call on every keystroke reaches them quickly, so start a call on a decision of the person, not on every change.

An app should still work when AI is off. The page with `AI_UNAVAILABLE` is a normal state of an instance, not an error.

## Stay in charge {#charge}

The model can be wrong, and the host does not judge its answer. The person who keeps a result is responsible for it, so make that choice a visible step:

- **Propose, do not apply.** Show the generated text as a proposal with an action to accept it. Do not write it into a task, a page or a field before the person has seen it.
- **Let the person edit it.** An accepted text becomes their own and then no longer needs the AI frame.
- **Make it reversible.** Keep the previous value until the person accepts, and offer to discard or regenerate. If you do apply a change, tell them what changed and give an undo.
- **Do not make a prompt the only way in.** The primary value of an AI feature should not need the person to write a prompt. [`Suggestion`](/developer/collakit-elements#suggestion) offers ready-made options as chips. A click sends the text to your app, and the element fills no input and calls no model.
- **Treat the answer as untrusted input.** Check it like any other text before you write it into data or show it. This follows from the fence of the host, which protects the model from the content, not your data from the model.

## Name it {#name}

Call it Collabase AI, as the product does. The administrator chooses the provider, so the app does not name one and does not print a model name unless it has the name from its own data. The right to use it belongs to a group of the instance, so an app should not claim that every person has it.

## Elements for AI {#elements}

These CollaKit elements exist for AI surfaces, and each one only displays. [CollaKit elements](/developer/collakit-elements#ai) has the props.

| Element | Use |
|---|---|
| `AiMark` | The sign, chip or line that marks generated content |
| `Message` | One message of an exchange, with the sign on an assistant message |
| `Sources` | The sources behind an answer |
| `InlineCitation` | A numbered marker in a text |
| `Reasoning` | A collapsible reasoning, with a streaming state |
| `ChainOfThought` | Steps with the status complete, active or pending |
| `Suggestion` | Text options as chips |

There is no element for a prompt input or for starting a model call. Build the input from the [form elements](/developer/collakit-elements) and call the model from a server function.

## Related {#related}

- [Use Collabase AI](/developer/ai)
- [CollaKit elements](/developer/collakit-elements#ai)
- [Tokens](/developer/foundations/tokens)
- [Colour](/developer/foundations/color)
- [Server functions](/developer/apps/server-functions)
