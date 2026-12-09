<script lang="ts" module>
    import type {
        RenderComponentConfig,
        RenderSnippetConfig,
    } from "$lib/registry/components/flex-render.svelte";
    import type { Component } from "svelte";

    /**
     * A component, or a `renderComponent` / `renderSnippet` marker.
     * Bare components are accepted as-is; bare snippets must go through `renderSnippet`.
     */
    export type MenuIcon = Component<any> | RenderComponentConfig<any> | RenderSnippetConfig<any>;

    /**
     * One row of the menu. Setting `items` makes the row a submenu — inline expansion
     * (collapsible) or a flyout popover — using the row's own `submenu` when set, else
     * the component's. Capped at `maxDepth` row levels (default 3). In both, the badge
     * renders inline next to the chevron.
     */
    export type Item = {
        label: string;
        href?: string;
        icon?: MenuIcon;
        active?: boolean;
        badge?: string;
        tooltip?: string | false;
        onSelect?: (event: MouseEvent) => void;
        /** Overrides the component's `submenu` for this row. */
        submenu?: "collapsible" | "popover";
        items?: Item[];
    };
</script>

<script lang="ts">
    import type {
        SidebarMenuButtonSize,
        SidebarMenuButtonVariant,
    } from "$lib/registry/ui/sidebar/sidebar-menu-button.svelte";
    import type { HTMLAttributes } from "svelte/elements";

    import FlexRender, {
        renderComponent,
        type Renderable,
    } from "$lib/registry/components/flex-render.svelte";
    import {
        IconChevronRight,
        IconChevronsDownUp,
        IconChevronsUpDown,
    } from "$lib/registry/lib/icons.js";
    import CollapsibleContent from "$lib/registry/ui/collapsible/collapsible-content.svelte";
    import CollapsibleTrigger from "$lib/registry/ui/collapsible/collapsible-trigger.svelte";
    import Collapsible from "$lib/registry/ui/collapsible/collapsible.svelte";
    import PopoverContent from "$lib/registry/ui/popover/popover-content.svelte";
    import PopoverTrigger from "$lib/registry/ui/popover/popover-trigger.svelte";
    import Popover from "$lib/registry/ui/popover/popover.svelte";
    import MenuBadge from "$lib/registry/ui/sidebar/sidebar-menu-badge.svelte";
    import MenuButton from "$lib/registry/ui/sidebar/sidebar-menu-button.svelte";
    import MenuItem from "$lib/registry/ui/sidebar/sidebar-menu-item.svelte";
    import MenuSubButton from "$lib/registry/ui/sidebar/sidebar-menu-sub-button.svelte";
    import MenuSubItem from "$lib/registry/ui/sidebar/sidebar-menu-sub-item.svelte";
    import MenuSub from "$lib/registry/ui/sidebar/sidebar-menu-sub.svelte";
    import Menu from "$lib/registry/ui/sidebar/sidebar-menu.svelte";
    import { cn } from "$lib/utils.js";

    let {
        items,
        submenu = "collapsible",
        maxDepth = 3,
        variant = "default",
        size = "default",
        class: className,
        ...restProps
    }: HTMLAttributes<HTMLUListElement> & {
        items: Item[];
        submenu?: "collapsible" | "popover";
        maxDepth?: number;
        variant?: SidebarMenuButtonVariant;
        size?: SidebarMenuButtonSize;
    } = $props();

    const tooltipFor = (item: Item) =>
        item.tooltip === false ? undefined : (item.tooltip ?? item.label);
    const hasActiveChild = (item: Item) => item.items?.some((sub) => sub.active) ?? false;
    const mode = (item: Item) => item.submenu ?? submenu;
    const iconContent = (icon?: MenuIcon): Renderable =>
        typeof icon === "function" ? renderComponent(icon) : icon;

    /**
     * Inline sub-row indent: depth 2 lines up with the parent row's label
     * (px-3 + 16px icon + gap-2 = 36px), each deeper level adds `--submenu-indent-step`.
     * Override the variable on any ancestor to change the step.
     */
    const subIndent = (depth: number) =>
        `padding-inline-start: calc(2.25rem + var(--submenu-indent-step, 0.75rem) * ${depth - 2})`;
</script>

{#snippet rowContent(item: Item)}
    {#if item.icon}
        <FlexRender content={iconContent(item.icon)} />
    {/if}
    <span class="min-w-0 truncate">{item.label}</span>
{/snippet}

{#snippet rowButton(row: Item, props: Record<string, unknown>, kind: "popover" | "collapsible")}
    <MenuButton {...props} {variant} {size} isActive={row.active} tooltipContent={tooltipFor(row)}>
        {@render rowContent(row)}
        {#if row.badge}
            <span
                class="ms-auto text-xs text-muted-foreground tabular-nums group-data-[collapsible=icon]:hidden"
            >
                {row.badge}
            </span>
        {/if}
        {#if kind === "popover"}
            <IconChevronRight class={row.badge ? "ms-1" : "ms-auto"} />
        {:else}
            <IconChevronsUpDown
                class={cn(
                    row.badge ? "ms-1" : "ms-auto",
                    "group-data-[state=open]/collapsible:hidden"
                )}
            />
            <IconChevronsDownUp
                class={cn(
                    row.badge ? "ms-1" : "ms-auto",
                    "hidden group-data-[state=open]/collapsible:block"
                )}
            />
        {/if}
    </MenuButton>
{/snippet}

{#snippet subButton(
    row: Item,
    props: Record<string, unknown>,
    depth: number,
    kind: "popover" | "collapsible"
)}
    <MenuSubButton {...props} isActive={row.active}>
        {#snippet child({ props })}
            <button
                type="button"
                {...props}
                class={cn(props.class as string, "w-full")}
                style={subIndent(depth)}
            >
                {@render rowContent(row)}
                {#if kind === "popover"}
                    <IconChevronRight class="ms-auto" />
                {:else}
                    <IconChevronsUpDown
                        class="ms-auto group-data-[state=open]/collapsible:hidden"
                    />
                    <IconChevronsDownUp
                        class="ms-auto hidden group-data-[state=open]/collapsible:block"
                    />
                {/if}
            </button>
        {/snippet}
    </MenuSubButton>
{/snippet}

{#snippet flyoutButton(row: Item, props: Record<string, unknown>, kind: "popover" | "collapsible")}
    <MenuButton {...props} size="sm" isActive={row.active}>
        {@render rowContent(row)}
        {#if kind === "popover"}
            <IconChevronRight class="ms-auto" />
        {:else}
            <IconChevronsUpDown class="ms-auto group-data-[state=open]/collapsible:hidden" />
            <IconChevronsDownUp class="ms-auto hidden group-data-[state=open]/collapsible:block" />
        {/if}
    </MenuButton>
{/snippet}

{#snippet subRows(rows: Item[], depth: number)}
    {#each rows as row (row.label)}
        <MenuSubItem>
            {#if row.items?.length && depth < maxDepth}
                {#if mode(row) === "popover"}
                    <Popover>
                        <PopoverTrigger>
                            {#snippet child({ props })}
                                {@render subButton(row, props, depth, "popover")}
                            {/snippet}
                        </PopoverTrigger>
                        <PopoverContent
                            side="right"
                            align="start"
                            sideOffset={6}
                            class="w-(--bits-floating-anchor-width) min-w-44 rounded-2xl p-1"
                        >
                            {@render flyoutRows(row.items, depth + 1)}
                        </PopoverContent>
                    </Popover>
                {:else}
                    <Collapsible class="group/collapsible" open={hasActiveChild(row)}>
                        <CollapsibleTrigger>
                            {#snippet child({ props })}
                                {@render subButton(row, props, depth, "collapsible")}
                            {/snippet}
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                            <MenuSub class="mx-0 border-l-0 px-0">
                                {@render subRows(row.items, depth + 1)}
                            </MenuSub>
                        </CollapsibleContent>
                    </Collapsible>
                {/if}
            {:else if row.href}
                <MenuSubButton
                    href={row.href}
                    isActive={row.active}
                    onclick={row.onSelect}
                    style={subIndent(depth)}
                >
                    {@render rowContent(row)}
                </MenuSubButton>
            {:else}
                <MenuSubButton isActive={row.active} onclick={row.onSelect}>
                    {#snippet child({ props })}
                        <button
                            type="button"
                            {...props}
                            class={cn(props.class as string, "w-full")}
                            style={subIndent(depth)}
                        >
                            {@render rowContent(row)}
                        </button>
                    {/snippet}
                </MenuSubButton>
            {/if}
        </MenuSubItem>
    {/each}
{/snippet}

{#snippet flyoutRows(rows: Item[], depth: number)}
    <ul class="flex flex-col gap-0.5">
        {#each rows as row (row.label)}
            <li class="relative">
                {#if row.items?.length && depth < maxDepth}
                    {#if mode(row) === "collapsible"}
                        <Collapsible class="group/collapsible" open={hasActiveChild(row)}>
                            <CollapsibleTrigger>
                                {#snippet child({ props })}
                                    {@render flyoutButton(row, props, "collapsible")}
                                {/snippet}
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                {@render flyoutRows(row.items, depth + 1)}
                            </CollapsibleContent>
                        </Collapsible>
                    {:else}
                        <Popover>
                            <PopoverTrigger>
                                {#snippet child({ props })}
                                    {@render flyoutButton(row, props, "popover")}
                                {/snippet}
                            </PopoverTrigger>
                            <PopoverContent
                                side="right"
                                align="start"
                                sideOffset={6}
                                class="w-(--bits-floating-anchor-width) min-w-44 rounded-2xl p-1"
                            >
                                {@render flyoutRows(row.items, depth + 1)}
                            </PopoverContent>
                        </Popover>
                    {/if}
                {:else if row.href}
                    <MenuButton size="sm" isActive={row.active} onclick={row.onSelect}>
                        {#snippet child({ props })}
                            <a href={row.href} {...props}>{@render rowContent(row)}</a>
                        {/snippet}
                    </MenuButton>
                {:else}
                    <MenuButton size="sm" isActive={row.active} onclick={row.onSelect}>
                        {@render rowContent(row)}
                    </MenuButton>
                {/if}
            </li>
        {/each}
    </ul>
{/snippet}

<Menu class={cn(className)} {...restProps}>
    {#each items as item (item.label)}
        <MenuItem>
            {#if item.items?.length}
                {#if mode(item) === "popover"}
                    <Popover>
                        <PopoverTrigger>
                            {#snippet child({ props })}
                                {@render rowButton(item, props, "popover")}
                            {/snippet}
                        </PopoverTrigger>
                        <PopoverContent
                            side="right"
                            align="start"
                            sideOffset={6}
                            class="w-(--bits-floating-anchor-width) min-w-44 rounded-2xl p-1"
                        >
                            {@render flyoutRows(item.items, 2)}
                        </PopoverContent>
                    </Popover>
                {:else}
                    <Collapsible class="group/collapsible" open={hasActiveChild(item)}>
                        <CollapsibleTrigger>
                            {#snippet child({ props })}
                                {@render rowButton(item, props, "collapsible")}
                            {/snippet}
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                            <MenuSub class="mx-0 border-l-0 px-0">
                                {@render subRows(item.items, 2)}
                            </MenuSub>
                        </CollapsibleContent>
                    </Collapsible>
                {/if}
            {:else if item.href}
                <MenuButton
                    {variant}
                    {size}
                    isActive={item.active}
                    tooltipContent={tooltipFor(item)}
                    onclick={item.onSelect}
                >
                    {#snippet child({ props })}
                        <a href={item.href} {...props}>
                            {@render rowContent(item)}
                        </a>
                    {/snippet}
                </MenuButton>
            {:else}
                <MenuButton
                    {variant}
                    {size}
                    isActive={item.active}
                    tooltipContent={tooltipFor(item)}
                    onclick={item.onSelect}
                >
                    {@render rowContent(item)}
                </MenuButton>
            {/if}
            {#if item.badge && !item.items?.length}
                <MenuBadge>{item.badge}</MenuBadge>
            {/if}
        </MenuItem>
    {/each}
</Menu>
