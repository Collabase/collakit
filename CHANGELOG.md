# @getcollabase/collakit

## 0.1.2

### Patch Changes

- Updated dependencies [2b37cb8]
    - @getcollabase/app-contract@0.1.2

## 0.1.1

### Patch Changes

- Updated dependencies [fa601eb]
    - @getcollabase/app-contract@0.1.1

## 0.1.0

### Minor Changes

- dead289: Add the CollaKit elements IconButton, DropdownMenu, Dialog, Tabs and Tooltip, and events that carry a value (`onSelect` and `onChange` hand the chosen id to the handler).
- 74873e9: Add the AI display elements Sources, InlineCitation, Reasoning, ChainOfThought, AiMark, Suggestion and Message.
- 74873e9: Add the AI tokens `--ai-surface`, `--ai-line`, `--ai-ink` and `--ai-accent` in light and dark, a WCAG AA contrast check of the text and surface pairs (including every accent preset) in the token generator, and `NOTICE.md` with the licence notices for Inter, the Solar icons and Fluent Emoji.
- 74873e9: Add the host-owned views `Board` and `Calendar`. A board moves cards and tells the app the move; a calendar shows month, week or agenda and tells the app the range it shows.
- 74873e9: Add the element catalog (`catalog/`) with an entry for each of the 13 elements, and the coverage list `COVERAGE.md` that names every core building block as an element or an exclusion.
- 74873e9: Add the Stat and Matrix elements and the chart kinds pie, gauge, funnel, treemap and flow, with the select event on Chart and the open event on Matrix.
- 74873e9: Add the core object elements PersonChip, TypeGlyph, TrafficLight, WorkItemCard, AttachmentPreview and JsonTree.
- 74873e9: Add the CollaKit data and display elements Table, Chart, Avatar, Skeleton, EmptyState, Progress and Emoji. `Table` shows up to 200 rows with paging and reports `onPageChange`, `Chart` draws bars, lines and areas from plain numbers (no formatter functions or code strings), `Avatar` takes images only from the app package, and `Emoji` shows an emoji of the Fluent set by its English name.
- 74873e9: Add the CollaKit form elements TextField, TextArea, Select, Checkbox, Switch, DatePicker and PersonPicker. Every field needs a `label`, `TextField` has no password type, the DatePicker value is always `YYYY-MM-DD`, and `onChange` hands the new value to the handler.
- 74873e9: Add the form elements `RadioGroup`, `Slider`, `NumberField`, `TagInput`, `DateRangePicker`, `TimePicker` and `FormField`. Each field carries a label; `FormField` ties a visible label, a hint and an error to the field inside it.
- 74873e9: Add the foundations for color, iconography, emoji, typography, special design and tokens as markdown, with a scan that keeps third-party material out of them.
- 74873e9: Add the host-owned views `Graph` and `RelationGraph`. A graph draws nodes and edges the app sends; a relation graph shows the neighbourhood of a work item, page, test case or registry object, read by the host with the rights of the person, so an object they may not open is never drawn.
- 74873e9: Add the CollaKit layout and text elements Inline, Grid, Section, Separator, Badge, StatusPill and Link with their prop schemas.
- 74873e9: Add the CollaKit elements Alert, Banner, HeroBanner, PageHeader, SectionHeader, Breadcrumb and Accordion with their prop schemas. Accordion fills its items through slots and reports the open item ids on `change`; the way back of a PageHeader and the targets of a Breadcrumb are paths of the host.
- 74873e9: Add the CollaKit element `ObjectLink`, a link to a task, page or project by its id. The host resolves the title with the rights of the signed-in person and shows "Not accessible" for an object that is hidden, in another space or deleted, without telling the three apart.
- 74873e9: Add the `ObjectPicker` element, which finds work items, pages, projects, spaces, saved filters, registry objects, people and groups under the rights of the person and reports only `{ type, id }` of the choice.
- 74873e9: Add the CollaKit elements Popover, HoverCard, ContextMenu, Command, ToggleGroup and ButtonGroup with their prop schemas. A popover and a hover card take their trigger as the child with `slot="trigger"`; a command holds up to 200 items or asks a function source for each query and reports `select` and `query`; a toggle group reports the list of chosen item ids.
- 74873e9: Add the host-owned data views `RecordTable` and `List`. Both read their rows from a data source and the host pages and sorts them.
- c83bba6: `RelationGraph` accepts `TEST_CASE` as subject and shows test cases as nodes next to work items, with the rights of the person in the test project.
- c83bba6: Add the CollaKit elements Markdown, CodeBlock, Kbd, Spinner, Tag, Rating and DescriptionList with their prop schemas. Markdown draws a locked subset (headings, lists, links, code, tables) and drops HTML; Tag reports `remove` and Rating reports `change` with the number of stars.
- c83bba6: Add the host-owned views `Timeline` and `Tree`. A timeline draws bars on a time axis and tells the app the dates of a dragged bar; a tree shows a hierarchy and tells the app which node is selected or opened.

### Patch Changes

- Updated dependencies [930d6f1]
- Updated dependencies [b71e96a]
- Updated dependencies [930d6f1]
- Updated dependencies [930d6f1]
- Updated dependencies [930d6f1]
- Updated dependencies [930d6f1]
- Updated dependencies [930d6f1]
- Updated dependencies [37656b8]
- Updated dependencies [930d6f1]
- Updated dependencies [dead289]
- Updated dependencies [dead289]
- Updated dependencies [dead289]
- Updated dependencies [dead289]
- Updated dependencies [dead289]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [74873e9]
- Updated dependencies [c83bba6]
- Updated dependencies [c83bba6]
- Updated dependencies [c83bba6]
    - @getcollabase/app-contract@0.1.0
