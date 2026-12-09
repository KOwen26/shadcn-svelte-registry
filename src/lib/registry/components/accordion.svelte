<script lang="ts" module>
    export type AccordionEntry = { value: string; title: string; content?: string };
</script>

<script lang="ts">
    import AccordionContent from "$lib/registry/ui/accordion/accordion-content.svelte";
    import AccordionItem from "$lib/registry/ui/accordion/accordion-item.svelte";
    import AccordionTrigger from "$lib/registry/ui/accordion/accordion-trigger.svelte";
    import AccordionRoot from "$lib/registry/ui/accordion/accordion.svelte";
    import { cn } from "$lib/utils.js";

    let {
        items,
        type = "single",
        collapsible = true,
        value = $bindable(),
        class: className,
        ...restProps
    }: {
        items: AccordionEntry[];
        type?: "single" | "multiple";
        collapsible?: boolean;
        value?: string | string[];
        class?: string;
    } = $props();
</script>

<AccordionRoot
    type={type as never}
    {collapsible}
    bind:value={value as never}
    class={cn(className)}
    {...restProps}
>
    {#each items as item (item.value)}
        <AccordionItem value={item.value}>
            <AccordionTrigger>{item.title}</AccordionTrigger>
            <AccordionContent>{item.content ?? ""}</AccordionContent>
        </AccordionItem>
    {/each}
</AccordionRoot>
