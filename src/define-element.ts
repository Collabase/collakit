import "./polyfill";

import { REMOTE_ELEMENTS, type REMOTE_EVENT_DETAILS, type RemoteElementName } from "@getcollabase/app-contract";
import { createRemoteElement } from "@remote-dom/core/elements";
import { createRemoteComponent } from "@remote-dom/react";
import { createElement, type ComponentType, type ReactElement, type ReactNode } from "react";
import type { z } from "zod";

import { tagFromName } from "./tags";

type Definition<Name extends RemoteElementName> = (typeof REMOTE_ELEMENTS)[Name];
type EventName<Name extends RemoteElementName> = Definition<Name>["events"][number];

type EventValue<Name extends RemoteElementName, Event extends string> = Name extends keyof typeof REMOTE_EVENT_DETAILS
    ? (typeof REMOTE_EVENT_DETAILS)[Name] extends Record<Event, infer Schema extends z.ZodType>
        ? z.output<Schema>
        : never
    : never;

/**
 * `press` becomes `onPress`: the handler props of an element follow from the events of its contract.
 * An event with a value hands it to the handler as its one argument.
 */
type Handlers<Name extends RemoteElementName> = {
    [Event in EventName<Name> as `on${Capitalize<Event>}`]?: [EventValue<Name, Event>] extends [never]
        ? () => void
        : (value: EventValue<Name, Event>) => void;
};

/** The props of an element as an app writes them: the contract, the children and the handlers. */
export type ElementProps<Name extends RemoteElementName> = z.input<Definition<Name>["props"]> &
    Handlers<Name> & { children?: ReactNode; slot?: string };

function handlerName(event: string): string {
    return `on${event.charAt(0).toUpperCase()}${event.slice(1)}`;
}

function defineTag(name: RemoteElementName): string {
    const tag = tagFromName(name);
    if (customElements.get(tag)) return tag;
    const definition = REMOTE_ELEMENTS[name];
    customElements.define(
        tag,
        createRemoteElement({ properties: Object.keys(definition.props.shape), events: [...definition.events] }),
    );
    return tag;
}

/** The registry lookup in `defineTag` makes the tag known; the guard tells the types so. */
function isDefinedTag(tag: string): tag is keyof HTMLElementTagNameMap {
    return customElements.get(tag) !== undefined;
}

/** `@remote-dom/react` ships its own React types, so its component type is narrowed through a guard. */
function isComponent(value: unknown): value is ComponentType<Record<string, unknown>> {
    return typeof value === "function" || (typeof value === "object" && value !== null);
}

/**
 * The React component of one contract element. Properties and events come from the contract, so a new
 * element needs one line in the index and nothing here.
 */
export function defineElement<Name extends RemoteElementName>(name: Name): (props: ElementProps<Name>) => ReactElement {
    const tag = defineTag(name);
    if (!isDefinedTag(tag)) throw new Error(`The element ${tag} is not defined.`);
    const eventProps = Object.fromEntries(REMOTE_ELEMENTS[name].events.map((e) => [handlerName(e), { event: e }]));
    const Remote: unknown = createRemoteComponent(tag, undefined, { eventProps });
    if (!isComponent(Remote)) throw new Error(`The component for ${tag} could not be created.`);
    const Resolved = Remote;
    function CollaKitElement(props: ElementProps<Name>): ReactElement {
        return createElement(Resolved, { ...props });
    }
    CollaKitElement.displayName = name;
    return CollaKitElement;
}
