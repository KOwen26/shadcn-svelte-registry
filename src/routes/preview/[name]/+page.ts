import type { EntryGenerator, PageLoad } from "./$types";

import { allPrimitives } from "$lib/preview/index.js";

export const entries: EntryGenerator = () => allPrimitives.map((name) => ({ name }));

export const load: PageLoad = ({ params }) => {
    return { name: params.name };
};
