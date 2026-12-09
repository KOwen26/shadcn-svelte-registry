<script lang="ts">
    import Field from "$lib/registry/components/field.svelte";
    import Popover from "$lib/registry/components/popover.svelte";
    import Button from "$lib/registry/ui/button.svelte";
    import Input from "$lib/registry/ui/input.svelte";

    let width = $state("320");
</script>

<div class="flex flex-wrap items-start gap-3">
    <Popover title="Dimensions" description="Set the container width." closeLabel="Done">
        {#snippet trigger(props)}
            <Button variant="outline" {...props}>Open popover</Button>
        {/snippet}
        <Field label="Width" description="In pixels." htmlFor="demo-popover-width">
            <Input id="demo-popover-width" bind:value={width} />
        </Field>
    </Popover>

    <Popover align="start">
        {#snippet trigger(props)}
            <Button variant="outline" {...props}>Plain content</Button>
        {/snippet}
        <div class="grid gap-1">
            <p class="text-sm font-medium">No header</p>
            <p class="text-xs text-muted-foreground">Title and description are optional.</p>
        </div>
    </Popover>
</div>
