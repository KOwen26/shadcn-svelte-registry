<script lang="ts">
    import { Command as CommandPrimitive } from "bits-ui";

    import { IconSearch } from "$lib/registry/lib/icons.js";
    import InputGroupAddon from "$lib/registry/ui/input-group/input-group-addon.svelte";
    import InputGroupInput from "$lib/registry/ui/input-group/input-group-input.svelte";
    import InputGroupRoot from "$lib/registry/ui/input-group/input-group.svelte";
    import { cn } from "$lib/utils.js";

    let {
        ref = $bindable(null),
        class: className,
        value = $bindable(""),
        ...restProps
    }: CommandPrimitive.InputProps = $props();
</script>

<div data-slot="command-input-wrapper" class="p-1 pb-0">
    <InputGroupRoot class="h-9 bg-input/50">
        <CommandPrimitive.Input
            {value}
            data-slot="command-input"
            class={cn(
                "w-full text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
                className
            )}
            {...restProps}
        >
            {#snippet child({ props })}
                <InputGroupInput {...props} bind:value bind:ref />
            {/snippet}
        </CommandPrimitive.Input>
        <InputGroupAddon>
            <IconSearch class="size-4 shrink-0 opacity-50" />
        </InputGroupAddon>
    </InputGroupRoot>
</div>
