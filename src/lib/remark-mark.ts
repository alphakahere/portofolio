import type { Root } from "mdast";

type Node = { type: string; value?: string; children?: Node[]; data?: { hName: string } };

/** `==text==` → <mark> */
export default function remarkMark() {
	return (tree: Root) => visit(tree as Node);
}

function visit(node: Node) {
	node.children = node.children?.flatMap((child) => {
		if (child.type !== "text") {
			visit(child);
			return [child];
		}
		// Odd parts are the ones between two "=="
		return (child.value ?? "").split(/==(?=\S)(.+?)(?<=\S)==/s).flatMap((value, i): Node[] => {
			if (!value) return [];
			const text: Node = { type: "text", value };
			return i % 2 ? [{ type: "mark", data: { hName: "mark" }, children: [text] }] : [text];
		});
	});
}
