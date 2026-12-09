<script lang="ts">
    import registryJson from "../../../registry.json";

    // oxlint-disable svelte/prefer-svelte-reactivity -- these are plain build-time lookups over registry.json, never rendered state, so SvelteMap/SvelteSet would add tracking for nothing
    import { resolve } from "$app/paths";

    import { componentSlugs, demoSlugs } from "$lib/preview/index.js";

    type RegistryItem = {
        name: string;
        type: string;
        description?: string;
        registryDependencies?: string[];
        devDependencies?: string[];
        files: { path: string; type: string; target?: string }[];
    };

    const REGISTRY_BASE = "https://kowen26.github.io/shadcn-svelte-registry/r";

    const items = (registryJson.items as RegistryItem[]).filter(
        (item) => item.type !== "registry:style"
    );

    const bundleItems = (registryJson.items as RegistryItem[]).filter((item) =>
        item.name.startsWith("bundle-")
    );

    const groupOf: Record<string, string[]> = {
        "Inputs & forms": [
            "input",
            "textarea",
            "label",
            "field-primitive",
            "input-group",
            "input-otp",
            "checkbox",
            "radio-group",
            "switch",
            "select",
            "native-select",
            "slider",
            "button",
            "button-group",
            "toggle",
            "toggle-group",
            "calendar",
            "range-calendar",
        ],
        "Layout & structure": [
            "card-primitive",
            "separator",
            "aspect-ratio",
            "scroll-area-primitive",
            "resizable",
            "sidebar",
            "item",
            "empty-primitive",
            "accordion",
            "collapsible",
        ],
        Overlays: [
            "dialog-primitive",
            "alert-dialog-primitive",
            "drawer-primitive",
            "sheet",
            "popover",
            "tooltip-primitive",
            "hover-card",
            "dropdown-menu",
            "context-menu",
            "menubar",
            "command",
        ],
        Navigation: ["tabs", "breadcrumb", "navigation-menu", "pagination"],
        "Feedback & status": [
            "alert-primitive",
            "badge",
            "progress",
            "spinner",
            "sonner",
            "skeleton",
        ],
        "Display & content": ["table", "chart", "code-block", "avatar-primitive", "kbd"],
        Media: ["carousel"],
    };

    const group = new Map<string, string>();
    for (const [name, members] of Object.entries(groupOf)) {
        for (const member of members) group.set(member, name);
    }

    const notes: Record<string, string> = {
        "aspect-ratio": "solvable by CSS; niche",
        "native-select": "depends on browser",
        "code-block": "rarely used, niche — not bundled",
        kbd: "rarely used, niche — not bundled",
        "context-menu": "niche — right-click only",
        menubar: "niche — desktop pattern",
        command: "niche — command palette",
        resizable: "niche — paned workspaces",
    };

    const norm = (dep: string) => dep.replace(/^local:/, "");
    const label = (name: string) => name.replace(/-primitive$/, "");

    // membership: direct + transitive per bundle
    const membership = new Map<string, { direct: string[]; reached: string[] }>();
    for (const bundle of bundleItems) {
        const id = bundle.name.replace(/^bundle-/, "").replace(/^\d+-/, "");
        const direct = new Set((bundle.registryDependencies ?? []).map(norm));
        const seen = new Set<string>();
        const stack = [...direct];
        while (stack.length) {
            const current = stack.pop()!;
            if (seen.has(current)) continue;
            seen.add(current);
            const next = items.find((item) => item.name === current);
            for (const dep of next?.registryDependencies ?? []) stack.push(norm(dep));
        }
        for (const name of seen) {
            if (!membership.has(name)) membership.set(name, { direct: [], reached: [] });
            membership.get(name)![direct.has(name) ? "direct" : "reached"].push(id);
        }
    }

    const bundleRows = bundleItems.map((bundle) => {
        const id = bundle.name.replace(/^bundle-/, "").replace(/^\d+-/, "");
        const direct = new Set((bundle.registryDependencies ?? []).map(norm));
        const seen = new Set<string>();
        const stack = [...direct];
        while (stack.length) {
            const current = stack.pop()!;
            if (seen.has(current)) continue;
            seen.add(current);
            const next = items.find((item) => item.name === current);
            for (const dep of next?.registryDependencies ?? []) stack.push(norm(dep));
        }
        const files = [...seen].reduce(
            (total, name) => total + (items.find((item) => item.name === name)?.files.length ?? 0),
            0
        );

        return {
            name: bundle.name,
            id,
            direct: direct.size,
            items: seen.size,
            files,
            command: `npx shadcn-svelte add ${REGISTRY_BASE}/styles/luma/${bundle.name}.json`,
        };
    });

    type Kind = "primitive" | "composed" | "hook" | "lib";

    const kindOf = (item: RegistryItem): Kind => {
        if (item.type === "registry:ui") return "primitive";
        if (item.type === "registry:component") return "composed";
        if (item.type === "registry:hook") return "hook";
        return "lib";
    };

    const rows = items
        .map((item) => {
            const kind = kindOf(item);
            const m = membership.get(item.name);
            const bundles = [...(m?.direct ?? []).map((id) => `${id}*`), ...(m?.reached ?? [])];
            const previewable =
                kind === "primitive"
                    ? demoSlugs.includes(label(item.name))
                    : kind === "composed"
                      ? componentSlugs.includes(item.name)
                      : false;

            return {
                name: item.name,
                label: label(item.name),
                kind,
                group: kind === "primitive" ? (group.get(item.name) ?? "—") : "—",
                bundles: bundles.length ? bundles.join(", ") : "—",
                deps: (item.registryDependencies ?? []).map(norm),
                files: item.files.length,
                npm: (item.devDependencies ?? []).map((dep) => dep.replace(/@[^@/]*$/, "")),
                note: notes[item.name] ?? item.description ?? "",
                href: previewable
                    ? kind === "composed"
                        ? resolve("/preview/component/[name]", { name: item.name })
                        : resolve("/preview/[name]", { name: label(item.name) })
                    : null,
            };
        })
        .sort((a, b) => a.label.localeCompare(b.label));

    const groups = ["all", ...Object.keys(groupOf)];
    const kinds = ["all", "primitive", "composed", "hook", "lib"];
    const bundleIds = [
        "all",
        "unbundled",
        ...bundleItems.map((b) => b.name.replace(/^bundle-/, "").replace(/^\d+-/, "")),
    ];

    let query = $state("");
    let kind = $state("all");
    let groupFilter = $state("all");
    let bundleFilter = $state("all");

    const filtered = $derived.by(() => {
        const q = query.trim().toLowerCase();
        return rows.filter((row) => {
            if (q && !row.label.toLowerCase().includes(q) && !row.name.toLowerCase().includes(q))
                return false;
            if (kind !== "all" && row.kind !== kind) return false;
            if (groupFilter !== "all" && row.group !== groupFilter) return false;
            if (bundleFilter === "unbundled" && row.bundles !== "—") return false;
            if (
                bundleFilter !== "all" &&
                bundleFilter !== "unbundled" &&
                !row.bundles.includes(bundleFilter)
            )
                return false;
            return true;
        });
    });

    const counts = $derived({
        primitive: rows.filter((r) => r.kind === "primitive").length,
        composed: rows.filter((r) => r.kind === "composed").length,
        hook: rows.filter((r) => r.kind === "hook").length,
        lib: rows.filter((r) => r.kind === "lib").length,
    });
</script>

<svelte:head>
    <title>Inventory</title>
</svelte:head>

<main class="mx-auto max-w-6xl px-6 py-10">
    <nav class="mb-8 flex flex-wrap items-center justify-between gap-2">
        <a href={resolve("/preview")} class="text-sm text-muted-foreground hover:text-foreground">
            ← Primitive preview
        </a>
        <a
            href={resolve("/preview/component")}
            class="text-sm text-muted-foreground hover:text-foreground"
        >
            Composed components →
        </a>
    </nav>

    <header class="mb-6">
        <h1 class="text-2xl font-semibold tracking-tight">Inventory</h1>
        <p class="mt-1 text-sm text-muted-foreground">
            {counts.primitive} primitives · {counts.composed} composed · {counts.hook} hooks · {counts.lib}
            libs · {rows.length} installable items · {bundleItems.length} bundles
        </p>
    </header>

    <section class="mb-8">
        <h2 class="mb-3 text-sm font-medium">Bundles</h2>
        <ul class="grid gap-2">
            {#each bundleRows as bundle (bundle.name)}
                <li class="rounded-xl border p-3">
                    <div class="flex flex-wrap items-baseline justify-between gap-2">
                        <span class="font-mono text-xs">{bundle.name}</span>
                        <span class="text-xs text-muted-foreground">
                            {bundle.direct} direct · {bundle.items} items · {bundle.files} files
                        </span>
                    </div>
                    <code
                        class="mt-2 block overflow-x-auto text-xs whitespace-nowrap text-muted-foreground"
                    >
                        {bundle.command}
                    </code>
                </li>
            {/each}
        </ul>
    </section>

    <div class="mb-4 flex flex-wrap items-end gap-3">
        <label class="grid gap-1 text-xs">
            <span class="text-muted-foreground">Search</span>
            <input
                bind:value={query}
                placeholder="button, dialog…"
                class="h-9 w-56 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
        </label>
        <label class="grid gap-1 text-xs">
            <span class="text-muted-foreground">Type</span>
            <select
                bind:value={kind}
                class="h-9 rounded-lg border border-input bg-background px-2 text-sm"
            >
                {#each kinds as option (option)}
                    <option value={option}>{option}</option>
                {/each}
            </select>
        </label>
        <label class="grid gap-1 text-xs">
            <span class="text-muted-foreground">Group</span>
            <select
                bind:value={groupFilter}
                class="h-9 rounded-lg border border-input bg-background px-2 text-sm"
            >
                {#each groups as option (option)}
                    <option value={option}>{option}</option>
                {/each}
            </select>
        </label>
        <label class="grid gap-1 text-xs">
            <span class="text-muted-foreground">Bundle</span>
            <select
                bind:value={bundleFilter}
                class="h-9 rounded-lg border border-input bg-background px-2 text-sm"
            >
                {#each bundleIds as option (option)}
                    <option value={option}>{option}</option>
                {/each}
            </select>
        </label>
        <span class="pb-2 text-xs text-muted-foreground">{filtered.length} shown</span>
    </div>

    <div class="overflow-x-auto rounded-xl border">
        <table class="w-full text-left text-sm">
            <thead class="bg-muted/50 text-xs text-muted-foreground uppercase">
                <tr>
                    <th class="px-3 py-2 font-medium">item</th>
                    <th class="px-3 py-2 font-medium">type</th>
                    <th class="px-3 py-2 font-medium">group</th>
                    <th class="px-3 py-2 font-medium">bundles</th>
                    <th class="px-3 py-2 text-right font-medium">files</th>
                    <th class="px-3 py-2 font-medium">note</th>
                </tr>
            </thead>
            <tbody>
                {#each filtered as row (row.name)}
                    <tr class="border-t">
                        <td class="px-3 py-2 font-mono text-xs whitespace-nowrap">
                            {#if row.href}
                                <a class="hover:underline" href={row.href}>{row.label}</a>
                            {:else}
                                {row.label}
                            {/if}
                        </td>
                        <td class="px-3 py-2 text-xs whitespace-nowrap text-muted-foreground">
                            {row.kind}
                        </td>
                        <td class="px-3 py-2 text-xs whitespace-nowrap">{row.group}</td>
                        <td class="px-3 py-2 text-xs">{row.bundles}</td>
                        <td class="px-3 py-2 text-right text-xs tabular-nums">{row.files}</td>
                        <td class="px-3 py-2 text-xs text-muted-foreground">
                            {row.note}
                            {#if row.deps.length}
                                <span class="opacity-70"> · needs {row.deps.join(", ")}</span>
                            {/if}
                        </td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>

    <p class="mt-3 text-xs text-muted-foreground">
        <code>*</code> marks a direct bundle member; unstarred names arrive transitively.
    </p>
</main>
