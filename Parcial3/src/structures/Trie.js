class TrieNode {
  constructor() {
    this.children = new Map();
    this.isEnd = false;
    this.title = "";
  }
}

export default class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(title) {
    let node = this.root;

    for (const char of title.toLowerCase()) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }
      node = node.children.get(char);
    }

    node.isEnd = true;
    node.title = title;
  }

  findNode(text) {
    let node = this.root;

    for (const char of text.toLowerCase()) {
      if (!node.children.has(char)) return null;
      node = node.children.get(char);
    }

    return node;
  }

  search(title) {
    const node = this.findNode(title);
    return node !== null && node.isEnd;
  }

  suggest(prefix) {
    const node = this.findNode(prefix);
    const results = [];

    if (!node) return results;

    const traverse = (current) => {
      if (current.isEnd) results.push(current.title);

      for (const child of current.children.values()) {
        traverse(child);
      }
    };

    traverse(node);
    return results;
  }
}
