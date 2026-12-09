<script lang="ts" module>
    export type AlertVariant = "info" | "success" | "warning" | "error";
</script>

<script lang="ts">
    import type { Snippet } from "svelte";
    import type { HTMLAttributes } from "svelte/elements";

    import {
        IconCircleCheck,
        IconCircleX,
        IconInfo,
        IconTriangleAlert,
    } from "$lib/registry/lib/icons.js";
    import AlertAction from "$lib/registry/ui/alert/alert-action.svelte";
    import AlertDescription from "$lib/registry/ui/alert/alert-description.svelte";
    import AlertTitle from "$lib/registry/ui/alert/alert-title.svelte";
    import Alert from "$lib/registry/ui/alert/alert.svelte";
    import { cn } from "$lib/utils.js";

    const variants = {
        info: { icon: IconInfo, class: "text-info" },
        success: { icon: IconCircleCheck, class: "text-success" },
        warning: { icon: IconTriangleAlert, class: "text-warning" },
        error: { icon: IconCircleX, class: "text-error" },
    };

    let {
        class: className,
        variant = "info",
        title,
        children,
        action,
        ...restProps
    }: HTMLAttributes<HTMLDivElement> & {
        variant?: AlertVariant;
        title?: string;
        children?: Snippet;
        action?: Snippet;
    } = $props();

    const config = $derived(variants[variant]);
</script>

<Alert variant={variant === "error" ? "error" : "default"} class={cn(className)} {...restProps}>
    {@const Icon = config.icon}
    <Icon class={cn("size-4", config.class)} />
    {#if title}
        <AlertTitle>{title}</AlertTitle>
    {/if}
    {#if children}
        <AlertDescription>{@render children()}</AlertDescription>
    {/if}
    {#if action}
        <AlertAction>{@render action()}</AlertAction>
    {/if}
</Alert>
