import { defineCatalogEntry } from "./types";

export const BannerEntry = defineCatalogEntry({
    name: "Banner",
    group: "display",
    summary:
        "A compact notice above a view with a tone, a title and an optional icon. Children are its actions, usually one button.",
    exampleProps: { tone: "info", title: "A new version is ready", description: "Reload to get the latest changes." },
    example: `<Banner tone="info" title="A new version is ready">
  <Button onPress={reload}>Reload</Button>
</Banner>`,
});
