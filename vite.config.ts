import tailwindcss from "@tailwindcss/vite";
import adapter from "@sveltejs/adapter-auto";
import { sveltekit } from "@sveltejs/kit/vite";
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
                runes: ({ filename }) => (filename.split(/[/\\]/).includes("node_modules") ? undefined : true),
            },

            // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
            // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
            // See https://svelte.dev/docs/kit/adapters for more information about adapters.
            adapter: adapter(),
        }),
    ],
});
