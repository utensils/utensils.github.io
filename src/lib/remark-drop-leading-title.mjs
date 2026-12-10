// The layouts render the title from frontmatter, so a markdown file that
// opens with its own `# Title` would show it twice. Drop that leading h1,
// and a following h2 only when it repeats part of the frontmatter title
// (the "Forking Around" articles carry their subtitle that way).
const text = (node) =>
  node.value ?? (node.children ? node.children.map(text).join('') : '');

// Smart-quote conversion runs before this plugin, so compare on plain quotes.
const plain = (value) =>
  String(value).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').trim().toLowerCase();

export default function dropLeadingTitle() {
  return (tree, file) => {
    const first = tree.children[0];
    if (first?.type !== 'heading' || first.depth !== 1) return;
    tree.children.shift();

    const title = plain(file.data.astro?.frontmatter?.title ?? '');
    const next = tree.children[0];
    if (next?.type === 'heading' && next.depth === 2) {
      const subtitle = plain(text(next));
      if (subtitle && title.includes(subtitle)) tree.children.shift();
    }
  };
}
