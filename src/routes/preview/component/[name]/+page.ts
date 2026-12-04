import { allComponents } from "$lib/preview/index.js";
import type { EntryGenerator, PageLoad } from "./$types";

export const entries: EntryGenerator = () => allComponents.map((name) => ({ name }));

export const load: PageLoad = ({ params }) => {
	return { name: params.name };
};