import { defineCatalogEntry } from "./types";

export const NumberFieldEntry = defineCatalogEntry({
    name: "NumberField",
    group: "form",
    summary: "A number typed in, with an optional unit. The value is a number, null when the field is cleared.",
    exampleProps: { label: "Effort", value: 3, min: 0, max: 100, unit: "h" },
    example: `<NumberField label="Effort" value={effort} min={0} unit="h" onChange={setEffort} />`,
});
