<script lang="ts">
    import { Toaster as Sonner, type ToasterProps as SonnerProps } from "svelte-sonner";

    import {
        IconCircleCheck,
        IconInfo,
        IconLoader2,
        IconOctagonX,
        IconTriangleAlert,
    } from "$lib/registry/lib/icons.js";

    let { ...restProps }: SonnerProps = $props();

    const statusVars = (name: string) => [
        `--${name}-bg: color-mix(in oklch, var(--color-${name}) 12%, var(--color-popover))`,
        `--${name}-text: var(--color-${name})`,
        `--${name}-border: color-mix(in oklch, var(--color-${name}) 30%, var(--color-border))`,
    ];

    const toastVars = [
        "--normal-bg: var(--color-popover)",
        "--normal-text: var(--color-popover-foreground)",
        "--normal-border: var(--color-border)",
        ...["success", "info", "warning", "error"].flatMap(statusVars),
    ].join("; ");
</script>

<Sonner class="toaster group" style={toastVars} {...restProps}>
    {#snippet loadingIcon()}
        <IconLoader2 class="size-4 animate-spin" />
    {/snippet}
    {#snippet successIcon()}
        <IconCircleCheck class="size-4" />
    {/snippet}
    {#snippet errorIcon()}
        <IconOctagonX class="size-4" />
    {/snippet}
    {#snippet infoIcon()}
        <IconInfo class="size-4" />
    {/snippet}
    {#snippet warningIcon()}
        <IconTriangleAlert class="size-4" />
    {/snippet}
</Sonner>
