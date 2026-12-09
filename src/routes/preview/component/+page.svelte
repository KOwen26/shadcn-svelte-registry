<script lang="ts">
    import { resolve } from "$app/paths";

    import { allComponents, componentSlugs, primitiveLabel } from "$lib/preview/index.js";

    const available = new Set(componentSlugs);

    const components = allComponents.map((slug) => ({
        slug,
        label: primitiveLabel(slug),
        hasDemo: available.has(slug),
    }));
</script>

<svelte:head>
    <title>Component preview</title>
</svelte:head>

<main class="mx-auto max-w-5xl px-6 py-10">
    <nav class="mb-8">
        <a href={resolve("/preview")} class="text-sm text-muted-foreground hover:text-foreground">
            ← Primitives
        </a>
    </nav>

    <header class="mb-8">
        <h1 class="text-2xl font-semibold tracking-tight">Component preview</h1>
        <p class="mt-1 text-sm text-muted-foreground">
            {componentSlugs.length} of {allComponents.length} components have a demo route.
        </p>
    </header>

    <ul class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {#each components as component (component.slug)}
            <li>
                {#if component.hasDemo}
                    <a
                        href={resolve("/preview/component/[name]", { name: component.slug })}
                        class="flex items-center justify-between rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                        <span>{component.label}</span>
                        <span class="text-xs text-muted-foreground">preview →</span>
                    </a>
                {:else}
                    <span
                        class="flex items-center justify-between rounded-lg border border-dashed px-3 py-2 text-sm text-muted-foreground opacity-70"
                    >
                        <span>{component.label}</span>
                        <span class="text-xs">no demo</span>
                    </span>
                {/if}
            </li>
        {/each}
    </ul>
</main>
