import { defineCatalogEntry } from "./types";

export const SliderEntry = defineCatalogEntry({
    name: "Slider",
    group: "form",
    summary: "A number on a scale between min and max, moved in steps. The value is the number.",
    exampleProps: { label: "Weight", min: 0, max: 10, step: 1, value: 3 },
    example: `<Slider label="Weight" min={0} max={10} step={1} value={weight} onChange={setWeight} />`,
});
