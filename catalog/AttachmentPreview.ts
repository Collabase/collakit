import { defineCatalogEntry } from "./types";

export const AttachmentPreviewEntry = defineCatalogEntry({
    name: "AttachmentPreview",
    group: "object",
    summary:
        "A file as a button with its name, type and size; it opens the preview of the core. You give only the id. The host shows the file only if the signed-in person may read it, and 'Not accessible' otherwise.",
    exampleProps: { attachmentId: "file-1" },
    example: `<AttachmentPreview attachmentId="file-1" />`,
});
