<script lang="ts">
    import { resolve } from "$app/paths";

    import { allPrimitives, demoSlugs, primitiveLabel } from "$lib/preview/index.js";

    const available = new Set(demoSlugs);

    const primitives = allPrimitives.map((slug) => ({
        slug,
        label: primitiveLabel(slug),
        hasDemo: available.has(slug),
    }));
</script>

<svelte:head>
    <title>Primitive preview</title>
</svelte:head>

<main class="mx-auto max-w-5xl px-6 py-10">
    <header class="mb-8">
        <div class="flex flex-wrap items-center justify-between gap-2">
            <h1 class="text-2xl font-semibold tracking-tight">Primitive preview</h1>
            <div class="flex flex-wrap items-center gap-4">
                <a
                    href={resolve("/inventory")}
                    class="text-sm text-muted-foreground hover:text-foreground"
                >
                    Inventory →
                </a>
                <a
                    href={resolve("/preview/component")}
                    class="text-sm text-muted-foreground hover:text-foreground"
                >
                    Composed components →
                </a>
            </div>
        </div>
        <p class="mt-1 text-sm text-muted-foreground">
            {demoSlugs.length} of {allPrimitives.length} primitives have a demo route.
        </p>
    </header>

    <ul class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {#each primitives as primitive (primitive.slug)}
            <li>
                {#if primitive.hasDemo}
                    <a
                        href={resolve("/preview/[name]", { name: primitive.slug })}
                        class="flex items-center justify-between rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                        <span>{primitive.label}</span>
                        <span class="text-xs text-muted-foreground">preview →</span>
                    </a>
                {:else}
                    <span
                        class="flex items-center justify-between rounded-lg border border-dashed px-3 py-2 text-sm text-muted-foreground opacity-70"
                    >
                        <span>{primitive.label}</span>
                        <span class="text-xs">no demo</span>
                    </span>
                {/if}
            </li>
        {/each}
    </ul>
</main>
