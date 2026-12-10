// Wraps every fenced code block in the design system's Terminal markup
// (ut-terminal) and every table in a horizontally scrolling box.
const SHELLS = new Set(['bash', 'sh', 'shell', 'zsh', 'console', 'shellscript']);

const el = (tagName, className, children = []) => ({
  type: 'element',
  tagName,
  properties: { className: [className] },
  children,
});

function terminal(pre) {
  const lang = pre.properties?.dataLanguage;
  const bar = [
    el('span', 'ut-terminal__dot'),
    el('span', 'ut-terminal__dot'),
    el('span', 'ut-terminal__dot'),
  ];
  if (lang && lang !== 'plaintext') {
    const title = SHELLS.has(lang) ? '~/kitchen' : lang;
    bar.push(el('span', 'ut-terminal__title', [{ type: 'text', value: title }]));
  }
  const className = [].concat(pre.properties.className ?? [], 'ut-terminal__body');
  pre.properties = { ...pre.properties, className };
  return el('div', 'ut-terminal', [el('div', 'ut-terminal__bar', bar), pre]);
}

function walk(node) {
  if (!node.children) return;
  node.children = node.children.map((child) => {
    if (child.type !== 'element') return child;
    if (child.tagName === 'pre') return terminal(child);
    if (child.tagName === 'table') return el('div', 'table-wrap', [child]);
    walk(child);
    return child;
  });
}

export default function terminalCodeBlocks() {
  return (tree) => walk(tree);
}
