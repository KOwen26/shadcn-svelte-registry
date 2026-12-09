<script lang="ts">
    import type { HTMLAttributes } from "svelte/elements";

    import { cn } from "$lib/utils.js";

    let { class: className, children, ...restProps }: HTMLAttributes<HTMLHeadingElement> = $props();
</script>

<div
    data-slot="card-title"
    class={cn("cn-font-heading leading-none font-semibold", className)}
    {...restProps}
>
    {@render children?.()}
</div>
