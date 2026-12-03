<script lang="ts">
	import { mode } from "mode-watcher";
	import { Toaster as Sonner, type ToasterProps as SonnerProps } from "svelte-sonner";
	import Loader2Icon from '@lucide/svelte/icons/loader-2';
	import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
	import OctagonXIcon from '@lucide/svelte/icons/octagon-x';
	import InfoIcon from '@lucide/svelte/icons/info';
	import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert';

	let { ...restProps }: SonnerProps = $props();

	const statusVars = (name: string) => [
		`--${name}-bg: color-mix(in oklch, var(--color-${name}) 12%, var(--color-popover))`,
		`--${name}-text: var(--color-${name})`,
		`--${name}-border: color-mix(in oklch, var(--color-${name}) 30%, var(--color-border))`
	];

	const toastVars = [
		"--normal-bg: var(--color-popover)",
		"--normal-text: var(--color-popover-foreground)",
		"--normal-border: var(--color-border)",
		...["success", "info", "warning", "error"].flatMap(statusVars)
	].join("; ");
</script>

<Sonner
	theme={mode.current}
	class="toaster group"
	style={toastVars}
	toastOptions={{
		classes: {
			toast: "cn-toast",
		},
	}}
	{...restProps}
>
	{#snippet loadingIcon()}
		<Loader2Icon class="size-4 animate-spin" />
	{/snippet}
	{#snippet successIcon()}
		<CircleCheckIcon class="size-4" />
	{/snippet}
	{#snippet errorIcon()}
		<OctagonXIcon class="size-4" />
	{/snippet}
	{#snippet infoIcon()}
		<InfoIcon class="size-4" />
	{/snippet}
	{#snippet warningIcon()}
		<TriangleAlertIcon class="size-4" />
	{/snippet}
</Sonner>
