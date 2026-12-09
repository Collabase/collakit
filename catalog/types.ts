import type { REMOTE_ELEMENTS, RemoteElementName } from "@getcollabase/app-contract";
import type { z } from "zod";

export const CATALOG_GROUPS = [
    "layout",
    "text",
    "action",
    "form",
    "display",
    "data",
    "overlay",
    "navigation",
    "ai",
    "object",
] as const;

export type CatalogGroup = (typeof CATALOG_GROUPS)[number];

/** The props an example may carry: exactly what the schema of the element accepts. */
export type ExampleProps<Name extends RemoteElementName> = z.input<(typeof REMOTE_ELEMENTS)[Name]["props"]>;

/**
 * One element of the gallery, the docs page and the website snapshot. The file is named after the element
 * (`Button.ts`), `example` is the code an app writes, shown as text and never run.
 */
export interface CatalogEntry<Name extends RemoteElementName = RemoteElementName> {
    name: Name;
    group: CatalogGroup;
    summary: string;
    exampleProps: ExampleProps<Name>;
    example: string;
}

export function defineCatalogEntry<Name extends RemoteElementName>(entry: CatalogEntry<Name>): CatalogEntry<Name> {
    return entry;
}
