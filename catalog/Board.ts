import { defineCatalogEntry } from "./types";

export const BoardEntry = defineCatalogEntry({
    name: "Board",
    group: "data",
    summary:
        "A board of cards in columns like the sprint board of the host. The app gives the columns and a source; each row is a card in the column its columnKey names. A card moves by drag or keyboard and the app only hears about it. Events: move ({ id, toColumn, position }) and open (card id). The app decides what a move means and sends new rows.",
    exampleProps: {
        label: "Sprint board",
        columns: [
            { id: "todo", title: "To do" },
            { id: "done", title: "Done" },
        ],
        source: { kind: "rows", rows: [{ id: "c1", title: "Write docs", column: "todo" }] },
        columnKey: "column",
        cardTitleKey: "title",
    },
    example: `<Board label="Sprint board" columns={columns} source={source} columnKey="column" cardTitleKey="title" onMove={moveCard} />`,
});
