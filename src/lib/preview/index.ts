import type { Component } from "svelte";

import AccordionComponent from "./components/accordion.svelte";
import AlertDialogComponent from "./components/alert-dialog.svelte";
import AlertComponent from "./components/alert.svelte";
import AvatarComponent from "./components/avatar.svelte";
import CardComponent from "./components/card.svelte";
import CollapsibleComponent from "./components/collapsible.svelte";
import DialogComponent from "./components/dialog.svelte";
import DrawerComponent from "./components/drawer.svelte";
import EmptyComponent from "./components/empty.svelte";
import FieldComponent from "./components/field.svelte";
import FlexRenderComponent from "./components/flex-render.svelte";
import PopoverComponent from "./components/popover.svelte";
import ScrollAreaComponent from "./components/scroll-area.svelte";
import SidebarGroupComponent from "./components/sidebar-group.svelte";
import SidebarMenuComponent from "./components/sidebar-menu.svelte";
import TooltipComponent from "./components/tooltip.svelte";
import Alert from "./demos/alert.svelte";
import Avatar from "./demos/avatar.svelte";
import Badge from "./demos/badge.svelte";
import Button from "./demos/button.svelte";
import Card from "./demos/card.svelte";
import Input from "./demos/input.svelte";
import Kbd from "./demos/kbd.svelte";
import Label from "./demos/label.svelte";
import Progress from "./demos/progress.svelte";
import Separator from "./demos/separator.svelte";
import Skeleton from "./demos/skeleton.svelte";
import Spinner from "./demos/spinner.svelte";
import Textarea from "./demos/textarea.svelte";
import Toggle from "./demos/toggle.svelte";

/** Primitive name -> demo component. Add a file under `demos/` and register it here. */
export const demos: Record<string, Component> = {
    alert: Alert,
    avatar: Avatar,
    badge: Badge,
    button: Button,
    card: Card,
    input: Input,
    kbd: Kbd,
    label: Label,
    progress: Progress,
    separator: Separator,
    skeleton: Skeleton,
    spinner: Spinner,
    textarea: Textarea,
    toggle: Toggle,
};

export const demoSlugs = Object.keys(demos).sort();

/** Composed component name -> demo component. Add a file under `components/` and register it here. */
export const componentDemos: Record<string, Component> = {
    accordion: AccordionComponent,
    alert: AlertComponent,
    "alert-dialog": AlertDialogComponent,
    avatar: AvatarComponent,
    card: CardComponent,
    collapsible: CollapsibleComponent,
    dialog: DialogComponent,
    drawer: DrawerComponent,
    empty: EmptyComponent,
    field: FieldComponent,
    "flex-render": FlexRenderComponent,
    popover: PopoverComponent,
    "scroll-area": ScrollAreaComponent,
    "sidebar-menu": SidebarMenuComponent,
    "sidebar-group": SidebarGroupComponent,
    tooltip: TooltipComponent,
};

export const componentSlugs = Object.keys(componentDemos).sort();

/** Every `registry:component` this repo ships (see registry.json). */
export const allComponents = [
    "accordion",
    "alert",
    "alert-dialog",
    "avatar",
    "card",
    "collapsible",
    "dialog",
    "drawer",
    "empty",
    "field",
    "flex-render",
    "popover",
    "scroll-area",
    "sidebar-menu",
    "sidebar-group",
    "tooltip",
];

/** Every `registry:ui` primitive this repo ships (see registry.json). */
export const allPrimitives = [
    "accordion",
    "alert",
    "alert-dialog",
    "aspect-ratio",
    "avatar",
    "badge",
    "breadcrumb",
    "button",
    "button-group",
    "calendar",
    "card",
    "carousel",
    "chart",
    "checkbox",
    "code-block",
    "collapsible",
    "command",
    "context-menu",
    "dialog",
    "drawer",
    "dropdown-menu",
    "empty",
    "field",
    "hover-card",
    "input",
    "input-group",
    "input-otp",
    "item",
    "kbd",
    "label",
    "menubar",
    "native-select",
    "navigation-menu",
    "pagination",
    "popover",
    "progress",
    "radio-group",
    "range-calendar",
    "resizable",
    "scroll-area",
    "select",
    "separator",
    "sheet",
    "sidebar",
    "skeleton",
    "slider",
    "sonner",
    "spinner",
    "switch",
    "table",
    "tabs",
    "textarea",
    "toggle",
    "toggle-group",
    "tooltip",
];

export function primitiveLabel(slug: string): string {
    return slug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}
