<script lang="ts">
    import type { FieldOrientation } from "$lib/registry/ui/field/field.svelte";
    import type { Snippet } from "svelte";
    import type { HTMLAttributes } from "svelte/elements";

    import FieldDescription from "$lib/registry/ui/field/field-description.svelte";
    import FieldError from "$lib/registry/ui/field/field-error.svelte";
    import FieldLabel from "$lib/registry/ui/field/field-label.svelte";
    import FieldRoot from "$lib/registry/ui/field/field.svelte";
    import { cn } from "$lib/utils.js";

    let {
        class: className,
        label,
        description,
        error,
        htmlFor,
        required = false,
        orientation = "vertical",
        children,
        ...restProps
    }: HTMLAttributes<HTMLDivElement> & {
        label?: string;
        description?: string;
        error?: string | string[] | null;
        htmlFor?: string;
        required?: boolean;
        orientation?: FieldOrientation;
        children?: Snippet;
    } = $props();

    const errors = $derived(
        (error == null ? [] : Array.isArray(error) ? error : [error])
            .filter((message) => message.length > 0)
            .map((message) => ({ message }))
    );

    const invalid = $derived(errors.length > 0);
</script>

<FieldRoot {orientation} data-invalid={invalid} class={cn(className)} {...restProps}>
    {#if label}
        <FieldLabel for={htmlFor}>
            {label}
            {#if required}<span aria-hidden="true" class="text-error">*</span>{/if}
        </FieldLabel>
    {/if}
    {@render children?.()}
    {#if description}
        <FieldDescription>{description}</FieldDescription>
    {/if}
    <FieldError {errors} />
</FieldRoot>
