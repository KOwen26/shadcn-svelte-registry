#!/usr/bin/env node
/**
 * Strips workspace-only directory segments out of the built registry.
 *
 * `src/lib/registry/ui/others/…` exists so niche primitives can be parked out of
 * the way, but the build rewrites `$lib/registry/ui` → `$UI$` by prefix, which
 * would leak that segment into consumer paths (`$UI$/others/kbd/kbd.svelte`).
 * Item targets are pinned to the real install paths, so the segment is removed
 * from every emitted file's content here instead.
 *
 * WORKSPACE_ONLY holds folder names, not paths: `$UI$/others/foo` → `$UI$/foo`.
 * Nested parking (`others/experimental/foo`) is stripped level by level, so each
 * level must be listed. A name only ever matches directly after a placeholder,
 * which is what keeps item folders safe from being eaten.
 *
 * Point it at the styles root (`static/r/styles`) and every style directory is
 * normalized in one run — luma, nova, and any future one.
 *
 * Usage: node scripts/normalize-import.mjs [stylesRoot]  (default: static/r/styles)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WORKSPACE_ONLY = new Set(["others"]);
const PLACEHOLDERS = ["UI", "COMPONENTS", "HOOKS", "LIB", "UTILS"];
const MAX_PASSES = 8;

const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const alternatives = [...WORKSPACE_ONLY].map(escape).join("|");
const pattern = alternatives
	? new RegExp(`(\\$(?:${PLACEHOLDERS.join("|")})\\$)\\/(?:${alternatives})\\/`, "g")
	: null;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const target = path.resolve(root, process.argv[2] ?? "static/r/styles");

if (!fs.existsSync(target)) {
	console.error(`missing build output: ${path.relative(root, target)}`);
	process.exit(1);
}

/** @param {string} dir */
function normalizeDir(dir) {
	let files = 0;
	let replacements = 0;

	for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
		const full = path.join(dir, file);
		const before = fs.readFileSync(full, "utf8");
		let after = before;

		for (let pass = 0; pass < MAX_PASSES; pass++) {
			let changed = false;
			after = after.replace(pattern, (_, placeholder) => {
				changed = true;
				replacements++;
				return `${placeholder}/`;
			});
			if (!changed) break;
		}

		if (after !== before) {
			fs.writeFileSync(full, after);
			files++;
		}
	}

	console.log(
		`  ${path.relative(root, dir).padEnd(24)} ${replacements} path(s) in ${files} file(s)`
	);
	return { files, replacements };
}

if (!pattern) {
	console.log("WORKSPACE_ONLY is empty — nothing to normalize");
	process.exit(0);
}

const isStyleDir = fs.existsSync(path.join(target, "index.json"));
const dirs = isStyleDir
	? [target]
	: fs
			.readdirSync(target, { withFileTypes: true })
			.filter((entry) => entry.isDirectory())
			.map((entry) => path.join(target, entry.name));

if (dirs.length === 0) {
	console.error(`no style directories under ${path.relative(root, target)}`);
	process.exit(1);
}

console.log(`normalizing ${dirs.length} style folder(s) under ${path.relative(root, target)}`);
let total = 0;
for (const dir of dirs) total += normalizeDir(dir).replacements;
console.log(`  total: ${total} path(s)`);