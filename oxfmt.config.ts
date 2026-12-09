import { defineConfig } from "oxfmt";

export default defineConfig({
    useTabs: false,
    tabWidth: 4,
    singleQuote: false,
    trailingComma: "es5",
    printWidth: 100,
    sortPackageJson: true,
    // Kept in its own (tab-indented) style so it stays diffable against upstream copies.
    ignorePatterns: ["scripts/normalize-import.mjs"],
    sortTailwindcss: {
        stylesheet: "./src/routes/layout.css",
    },
    sortImports: {
        // Custom groups are matched first and take precedence over predefined groups, so the catch-all type selector goes first: every type import lands in the top block. Only aliases that exist in this project.
        customGroups: [
            { selector: "type", groupName: "allTypes" },
            { elementNamePattern: ["$app", "$app/**"], groupName: "app" },
            { elementNamePattern: ["$env", "$env/**"], groupName: "env" },
            {
                elementNamePattern: ["#lib", "#lib/**", "$lib", "$lib/**"],
                groupName: "lib",
            },
        ],
        groups: [
            "allTypes",
            { newlinesBetween: true },
            ["value-builtin", "value-parent", "value-sibling", "value-index"],
            { newlinesBetween: true },
            "app",
            "env",
            "value-external",
            { newlinesBetween: true },
            "lib",
            { newlinesBetween: true },
            "value-internal",
            { newlinesBetween: true },
            "unknown",
        ],
        internalPattern: ["$app", "$env", "$lib", "#lib"],
        newlinesBetween: false,
    },
});
