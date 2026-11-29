export function appendToBody(tag, content, count) {
    for (let index = 0; index < count; index++) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.append(element);
    }
}

export function generateTree(childrenCount, level) {
    if (level < 1) {
        return null;
    }

    function createNode(depth) {
        const node = document.createElement('div');
        node.className = `item_${depth}`;

        if (depth < level) {
            for (let index = 0; index < childrenCount; index++) {
                node.append(createNode(depth + 1));
            }
        }

        return node;
    }

    return createNode(1);
}

export function replaceNodes() {
    const tree = generateTree(2, 3);

    for (const node of tree.querySelectorAll('.item_2')) {
        const section = document.createElement('section');
        section.className = node.className;
        section.append(...node.childNodes);
        node.replaceWith(section);
    }

    return tree;
}
