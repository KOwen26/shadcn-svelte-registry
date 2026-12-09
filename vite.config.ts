import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
    // Resolve the aliases declared under compilerOptions.paths in tsconfig.json.
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [
        tailwindcss(),
        sveltekit({
            // SvelteKit 3 dropped the built-in `$lib` alias in favour of `#lib` subpath imports.
            // The registry source and the shadcn CLI both rely on `$lib`, so re-add it here.
            // Keep in sync with `compilerOptions.paths` in tsconfig.json.
            alias: {
                $lib: "src/lib",
            },

            compilerOptions: {
                // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
                runes: ({ filename }) =>
                    filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
            },

            // Static output for GitHub Pages. `fallback` keeps unknown /preview/<name>
            // URLs working client-side; every other preview route is prerendered from
            // the `entries` exports in src/routes/preview/**/+page.ts.
            // No `paths.base`: SvelteKit 3 emits relative asset and link URLs, so the
            // build works from a project Pages path (/<repo>/) or a domain root alike.
            adapter: adapter({ fallback: "404.html" }),
        }),
    ],
});
