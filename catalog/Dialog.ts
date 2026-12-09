import { defineCatalogEntry } from "./types";

export const DialogEntry = defineCatalogEntry({
    name: "Dialog",
    group: "overlay",
    summary: "A dialog the app opens and closes. The host traps the focus and reports Escape as close.",
    exampleProps: { open: true, title: "Rename" },
    example: `<Dialog open={open} title="Rename" onClose={() => setOpen(false)}>...</Dialog>`,
});
