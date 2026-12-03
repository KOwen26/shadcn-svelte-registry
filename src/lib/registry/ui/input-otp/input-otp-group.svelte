<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
	bind:this={ref}
	data-slot="input-otp-group"
	aria-hidden="true"
	class={cn("has-aria-invalid:ring-error/20 dark:has-aria-invalid:ring-error/40 has-aria-invalid:border-error rounded-3xl has-aria-invalid:ring-3 flex items-center", className)}
	{...restProps}
>
	{@render children?.()}
</div>
