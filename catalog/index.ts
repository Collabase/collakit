import { BadgeEntry } from "./Badge";
import { ButtonEntry } from "./Button";
import { CardEntry } from "./Card";
import { GridEntry } from "./Grid";
import { HeadingEntry } from "./Heading";
import { DialogEntry } from "./Dialog";
import { DropdownMenuEntry } from "./DropdownMenu";
import { IconEntry } from "./Icon";
import { IconButtonEntry } from "./IconButton";
import { InlineEntry } from "./Inline";
import { LinkEntry } from "./Link";
import { SectionEntry } from "./Section";
import { SeparatorEntry } from "./Separator";
import { StackEntry } from "./Stack";
import { StatusPillEntry } from "./StatusPill";
import { TabsEntry } from "./Tabs";
import { TextEntry } from "./Text";
import { TooltipEntry } from "./Tooltip";
import { TextFieldEntry } from "./TextField";
import { TextAreaEntry } from "./TextArea";
import { SelectEntry } from "./Select";
import { CheckboxEntry } from "./Checkbox";
import { SwitchEntry } from "./Switch";
import { DatePickerEntry } from "./DatePicker";
import { PersonPickerEntry } from "./PersonPicker";
import { TableEntry } from "./Table";
import { ChartEntry } from "./Chart";
import { AvatarEntry } from "./Avatar";
import { SkeletonEntry } from "./Skeleton";
import { EmptyStateEntry } from "./EmptyState";
import { ProgressEntry } from "./Progress";
import { EmojiEntry } from "./Emoji";
import { ObjectLinkEntry } from "./ObjectLink";
import { RecordTableEntry } from "./RecordTable";
import { ListEntry } from "./List";
import { BoardEntry } from "./Board";
import { CalendarEntry } from "./Calendar";
import { TimelineEntry } from "./Timeline";
import { TreeEntry } from "./Tree";
import { GraphEntry } from "./Graph";
import { RelationGraphEntry } from "./RelationGraph";
import { ObjectPickerEntry } from "./ObjectPicker";
import { SourcesEntry } from "./Sources";
import { InlineCitationEntry } from "./InlineCitation";
import { ReasoningEntry } from "./Reasoning";
import { ChainOfThoughtEntry } from "./ChainOfThought";
import { AiMarkEntry } from "./AiMark";
import { SuggestionEntry } from "./Suggestion";
import { MessageEntry } from "./Message";
import { PersonChipEntry } from "./PersonChip";
import { TypeGlyphEntry } from "./TypeGlyph";
import { TrafficLightEntry } from "./TrafficLight";
import { WorkItemCardEntry } from "./WorkItemCard";
import { AttachmentPreviewEntry } from "./AttachmentPreview";
import { JsonTreeEntry } from "./JsonTree";
import { StatEntry } from "./Stat";
import { MatrixEntry } from "./Matrix";
import { AlertEntry } from "./Alert";
import { BannerEntry } from "./Banner";
import { HeroBannerEntry } from "./HeroBanner";
import { PageHeaderEntry } from "./PageHeader";
import { SectionHeaderEntry } from "./SectionHeader";
import { BreadcrumbEntry } from "./Breadcrumb";
import { AccordionEntry } from "./Accordion";
import { MarkdownEntry } from "./Markdown";
import { CodeBlockEntry } from "./CodeBlock";
import { KbdEntry } from "./Kbd";
import { SpinnerEntry } from "./Spinner";
import { TagEntry } from "./Tag";
import { RatingEntry } from "./Rating";
import { DescriptionListEntry } from "./DescriptionList";
import { PopoverEntry } from "./Popover";
import { HoverCardEntry } from "./HoverCard";
import { ContextMenuEntry } from "./ContextMenu";
import { CommandEntry } from "./Command";
import { ToggleGroupEntry } from "./ToggleGroup";
import { ButtonGroupEntry } from "./ButtonGroup";
import { RadioGroupEntry } from "./RadioGroup";
import { SliderEntry } from "./Slider";
import { NumberFieldEntry } from "./NumberField";
import { TagInputEntry } from "./TagInput";
import { DateRangePickerEntry } from "./DateRangePicker";
import { TimePickerEntry } from "./TimePicker";
import { FormFieldEntry } from "./FormField";

import type { CatalogEntry } from "./types";

export type { CatalogEntry, CatalogGroup } from "./types";
export { CATALOG_GROUPS } from "./types";

/** Every element of the contract with its catalog entry, in the order of `REMOTE_ELEMENT_NAMES`. */
export const CATALOG: readonly CatalogEntry[] = [
    StackEntry,
    HeadingEntry,
    TextEntry,
    ButtonEntry,
    CardEntry,
    InlineEntry,
    GridEntry,
    SectionEntry,
    SeparatorEntry,
    BadgeEntry,
    StatusPillEntry,
    LinkEntry,
    IconEntry,
    IconButtonEntry,
    DropdownMenuEntry,
    DialogEntry,
    TabsEntry,
    TooltipEntry,
    TextFieldEntry,
    TextAreaEntry,
    SelectEntry,
    CheckboxEntry,
    SwitchEntry,
    DatePickerEntry,
    PersonPickerEntry,
    TableEntry,
    ChartEntry,
    AvatarEntry,
    SkeletonEntry,
    EmptyStateEntry,
    ProgressEntry,
    EmojiEntry,
    ObjectLinkEntry,
    RecordTableEntry,
    ListEntry,
    BoardEntry,
    CalendarEntry,
    TimelineEntry,
    TreeEntry,
    GraphEntry,
    RelationGraphEntry,
    StatEntry,
    MatrixEntry,
    AlertEntry,
    BannerEntry,
    HeroBannerEntry,
    PageHeaderEntry,
    SectionHeaderEntry,
    BreadcrumbEntry,
    AccordionEntry,
    MarkdownEntry,
    CodeBlockEntry,
    KbdEntry,
    SpinnerEntry,
    TagEntry,
    RatingEntry,
    DescriptionListEntry,
    PopoverEntry,
    HoverCardEntry,
    ContextMenuEntry,
    CommandEntry,
    ToggleGroupEntry,
    ButtonGroupEntry,
    RadioGroupEntry,
    SliderEntry,
    NumberFieldEntry,
    TagInputEntry,
    DateRangePickerEntry,
    TimePickerEntry,
    FormFieldEntry,
    ObjectPickerEntry,
    SourcesEntry,
    InlineCitationEntry,
    ReasoningEntry,
    ChainOfThoughtEntry,
    AiMarkEntry,
    SuggestionEntry,
    MessageEntry,
    PersonChipEntry,
    TypeGlyphEntry,
    TrafficLightEntry,
    WorkItemCardEntry,
    AttachmentPreviewEntry,
    JsonTreeEntry,
];
