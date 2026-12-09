import { defineConfig, type AllowWarnDeny, type OxlintConfig } from "oxlint";

// Rules from `eslint-plugin-svelte`'s recommended config. rsvelte reads these
// under the `svelte/` prefix; `svelte/system` and `svelte/comment-directive`
// are internal and are left out.
const svelteRecommended = {
    "svelte/infinite-reactive-loop": "error",
    "svelte/no-at-debug-tags": "warn",
    "svelte/no-at-html-tags": "error",
    "svelte/no-dom-manipulating": "error",
    "svelte/no-dupe-else-if-blocks": "error",
    "svelte/no-dupe-on-directives": "error",
    "svelte/no-dupe-style-properties": "error",
    "svelte/no-dupe-use-directives": "error",
    "svelte/no-export-load-in-svelte-module-in-kit-pages": "error",
    "svelte/no-immutable-reactive-statements": "error",
    "svelte/no-inner-declarations": "error",
    "svelte/no-inspect": "warn",
    "svelte/no-navigation-without-resolve": "warn", // falsy can't determine which one is raw string vs props
    "svelte/no-not-function-handler": "error",
    "svelte/no-object-in-text-mustaches": "error",
    "svelte/no-raw-special-elements": "error",
    "svelte/no-reactive-functions": "error",
    "svelte/no-reactive-literals": "error",
    "svelte/no-reactive-reassign": "error",
    "svelte/no-shorthand-style-property-overrides": "error",
    "svelte/no-store-async": "error",
    "svelte/no-svelte-internal": "error",
    "svelte/no-unknown-style-directive-property": "error",
    "svelte/no-unnecessary-state-wrap": "error",
    "svelte/no-unused-svelte-ignore": "error",
    "svelte/no-useless-children-snippet": "error",
    "svelte/no-useless-mustaches": "error",
    "svelte/prefer-svelte-reactivity": "error",
    "svelte/prefer-writable-derived": "error",
    "svelte/require-each-key": "error",
    "svelte/require-store-reactive-access": "error",
    "svelte/valid-each-key": "error",
    "svelte/valid-prop-names-in-kit-pages": "error",
} satisfies Record<string, AllowWarnDeny>;

// `@typescript-eslint/recommended-type-checked` (v8.74) under oxlint's
// `typescript/` namespace. The type-aware subset runs on tsrs; see
// `options.typeAware` below.
const typeCheckedRecommended = {
    "typescript/await-thenable": "error",
    "typescript/ban-ts-comment": "error",
    "typescript/no-array-constructor": "error",
    "typescript/no-array-delete": "error",
    "typescript/no-base-to-string": "error",
    "typescript/no-duplicate-enum-values": "error",
    "typescript/no-duplicate-type-constituents": "error",
    "typescript/no-empty-object-type": "error",
    "typescript/no-explicit-any": "warn",
    "typescript/no-extra-non-null-assertion": "error",
    "typescript/no-floating-promises": "error",
    "typescript/no-for-in-array": "error",
    "typescript/no-implied-eval": "error",
    "typescript/no-misused-new": "error",
    "typescript/no-misused-promises": "error",
    "typescript/no-namespace": "error",
    "typescript/no-non-null-asserted-optional-chain": "error",
    "typescript/no-redundant-type-constituents": "error",
    "typescript/no-require-imports": "error",
    "typescript/no-this-alias": "error",
    "typescript/no-unnecessary-type-assertion": "error",
    "typescript/no-unnecessary-type-constraint": "error",
    "typescript/no-unsafe-argument": "error",
    "typescript/no-unsafe-assignment": "error",
    "typescript/no-unsafe-call": "error",
    "typescript/no-unsafe-declaration-merging": "error",
    "typescript/no-unsafe-enum-comparison": "error",
    "typescript/no-unsafe-function-type": "error",
    "typescript/no-unsafe-member-access": "error",
    "typescript/no-unsafe-return": "error",
    "typescript/no-unsafe-unary-minus": "error",
    "typescript/no-unused-expressions": "error",
    "typescript/no-unused-vars": "error",
    "typescript/no-wrapper-object-types": "error",
    "typescript/only-throw-error": "error",
    "typescript/prefer-as-const": "error",
    "typescript/prefer-namespace-keyword": "error",
    "typescript/prefer-promise-reject-errors": "error",
    "typescript/require-await": "error",
    "typescript/restrict-plus-operands": "error",
    "typescript/restrict-template-expressions": "error",
    "typescript/triple-slash-reference": "error",
    "typescript/unbound-method": "error",
} satisfies Record<string, AllowWarnDeny>;

// The intersection with an index signature lets rsvelte's `svelte/*` rules in
// without an unsafe cast: oxlint's own rule map does not know them.
const rules: NonNullable<OxlintConfig["rules"]> & Record<string, AllowWarnDeny> = {
    // Conventional in SvelteKit: an empty `src/lib/index.ts` and empty
    // `export {}` statements in ambient/generated type files.
    "unicorn/no-empty-file": "off",
    "unicorn/require-module-specifiers": "off",
    ...svelteRecommended,
    ...typeCheckedRecommended,
    // Unused bindings are reported, never fatal, in both JS and TS files.
    "eslint/no-unused-vars": "warn",
    "typescript/no-unused-vars": "warn",
};

export default defineConfig({
    ignorePatterns: ["scripts/normalize-import.mjs"],
    options: {
        typeAware: true,
    },
    env: {
        browser: true,
        node: true,
    },
    categories: {
        correctness: "error",
        suspicious: "warn",
    },
    rules,
});
