import { defineCatalogEntry } from "./types";

export const TrafficLightEntry = defineCatalogEntry({
    name: "TrafficLight",
    group: "object",
    summary:
        "Three lights for a health state: ok, warning, critical or unknown, with your label in front. The host writes the state out beside the lights, so the colour never carries the meaning alone.",
    exampleProps: { state: "warning", label: "Budget" },
    example: `<TrafficLight state="warning" label="Budget" />`,
});
