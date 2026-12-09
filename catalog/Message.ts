import { defineCatalogEntry } from "./types";

export const MessageEntry = defineCatalogEntry({
    name: "Message",
    group: "ai",
    summary:
        "One message of an exchange, shown with its role (user or assistant). The text is set in the Markdown subset; an assistant message carries the AI sign. Children, such as Sources, follow the text. It has no input and calls no model.",
    exampleProps: { role: "assistant", text: "Two risks are open: **budget** and **staffing**." },
    example: `<Message role="assistant" text={answer}><Sources items={sources} /></Message>`,
});
