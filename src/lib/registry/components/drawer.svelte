<script lang="ts">
    import type { Snippet } from "svelte";
    import type { Drawer as DrawerPrimitive } from "vaul-svelte";

    import Button from "$lib/registry/ui/button.svelte";
    import DrawerClose from "$lib/registry/ui/drawer/drawer-close.svelte";
    import DrawerContent from "$lib/registry/ui/drawer/drawer-content.svelte";
    import DrawerDescription from "$lib/registry/ui/drawer/drawer-description.svelte";
    import DrawerFooter from "$lib/registry/ui/drawer/drawer-footer.svelte";
    import DrawerHeader from "$lib/registry/ui/drawer/drawer-header.svelte";
    import DrawerTitle from "$lib/registry/ui/drawer/drawer-title.svelte";
    import DrawerTrigger from "$lib/registry/ui/drawer/drawer-trigger.svelte";
    import DrawerRoot from "$lib/registry/ui/drawer/drawer.svelte";
    import { cn } from "$lib/utils.js";

    let {
        open = $bindable(false),
        direction = "bottom",
        title,
        description,
        trigger,
        children,
        footer,
        closeLabel,
        class: className,
        ...restProps
    }: Omit<DrawerPrimitive.ContentProps, "children" | "class"> & {
        open?: boolean;
        direction?: "top" | "bottom" | "left" | "right";
        title: string;
        description?: string;
        trigger?: Snippet<[Record<string, unknown>]>;
        children?: Snippet;
        footer?: Snippet;
        closeLabel?: string;
        class?: string;
    } = $props();
</script>

<DrawerRoot bind:open {direction}>
    {#if trigger}
        <DrawerTrigger>
            {#snippet child({ props })}
                {@render trigger(props)}
            {/snippet}
        </DrawerTrigger>
    {/if}
    <DrawerContent class={cn(className)} {...restProps}>
        <DrawerHeader>
            <DrawerTitle>{title}</DrawerTitle>
            {#if description}
                <DrawerDescription>{description}</DrawerDescription>
            {/if}
        </DrawerHeader>
        {@render children?.()}
        {#if footer || closeLabel}
            <DrawerFooter>
                {@render footer?.()}
                {#if closeLabel}
                    <DrawerClose>
                        {#snippet child({ props })}
                            <Button variant="outline" {...props}>{closeLabel}</Button>
                        {/snippet}
                    </DrawerClose>
                {/if}
            </DrawerFooter>
        {/if}
    </DrawerContent>
</DrawerRoot>
