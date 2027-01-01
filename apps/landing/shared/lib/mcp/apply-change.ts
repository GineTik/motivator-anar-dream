export interface Change {
	op: "add" | "replace" | "remove";
	path: string;
	value?: unknown;
}

/** Applies one JSON Patch style change in place. Array rows are addressed by index or by row id. */
export function applyChange(document: object, { op, path, value }: Change): void {
	const keys = path.split("/").slice(1);
	const lastKey = keys.pop();
	const parent = keys.reduce<unknown>(readChild, document);

	if (!lastKey || typeof parent !== "object" || parent === null) {
		throw new Error(`Path not found: ${path}`);
	}

	if (!Array.isArray(parent)) {
		if (op === "replace" && !Object.hasOwn(parent, lastKey)) {
			throw new Error(`Path not found: ${path}. Use "add" to set an empty field.`);
		}
		Object.assign(parent, { [lastKey]: op === "remove" ? null : value });
		return;
	}

	const index = lastKey === "-" ? parent.length : findRowIndex(parent, lastKey);
	if (!(index in parent) && !(op === "add" && index === parent.length)) {
		throw new Error(`Path not found: ${path}`);
	}

	parent.splice(index, op === "add" ? 0 : 1, ...(op === "remove" ? [] : [value]));
}

function readChild(node: unknown, key: string): unknown {
	if (Array.isArray(node)) {
		return node[findRowIndex(node, key)];
	}
	if (typeof node !== "object" || node === null || !Object.hasOwn(node, key)) {
		return undefined;
	}
	return (node as Record<string, unknown>)[key];
}

function findRowIndex(rows: { id?: unknown }[], key: string): number {
	const indexById = rows.findIndex((row) => row?.id === key);
	return indexById === -1 ? Number(key) : indexById;
}
