// The tools shown on the home and tools pages.
// Star counts and the repository total are a snapshot: update them by hand.
// Each featured project keeps one sticker from public/stickers as its emblem.

export const totalRepos = 58;

/** Accent token used for a language's dot. */
export const languageColor = {
  Rust: 'tomato',
  Python: 'blueberry',
  Nix: 'mint',
  TypeScript: 'blueberry',
  Shell: 'mint',
  Ruby: 'mustard',
  Dockerfile: 'mustard',
};

export const featured = [
  {
    name: 'mcp-nixos',
    sticker: 'pot',
    description:
      'Model Context Protocol server for NixOS resources. Because your AI assistant should not hallucinate about packages.',
    language: 'Python',
    stars: 900,
    flag: 'Most starred',
  },
  {
    name: 'comfyui-nix',
    sticker: 'pan',
    description:
      'A slightly opinionated Nix flake for ComfyUI with curated custom nodes. Supports macOS (Apple Silicon) and Linux with CUDA.',
    language: 'Nix',
    stars: 179,
  },
  {
    name: 'Envisaged',
    sticker: 'rolling-pin',
    description:
      'Nix-first Git history visualizations with Gource + FFmpeg (CLI + mobile web UI).',
    language: 'Python',
    stars: 161,
  },
  {
    name: 'nxv',
    sticker: 'timer',
    description:
      'Find any version of any Nix package, instantly. Fast CLI + HTTP API + web UI over 9+ years of indexed nixpkgs history.',
    language: 'Rust',
    stars: 143,
  },
  {
    name: 'claudette',
    sticker: 'whisk',
    description: "Claude's missing better half. A companion tool for Claude Code usage.",
    language: 'Rust',
    stars: 95,
  },
  {
    name: 'docker-opengl',
    sticker: 'mug',
    description:
      'Multi-arch Docker with Mesa 3D OpenGL software rendering (Gallium), LLVMpipe and OpenSWR drivers.',
    language: 'Dockerfile',
    stars: 89,
  },
];

export const more = [
  {
    name: 'mold',
    description:
      'CLI-native local AI image and video generation for people, scripts, and agents. CUDA on Linux, Metal on macOS, plus desktop, web, iPhone, REST/SSE, and MCP.',
    language: 'Rust',
    stars: 60,
  },
  {
    name: 'aethon',
    description: 'Pi with a face. Agent-driven desktop shell with A2UI.',
    language: 'TypeScript',
    stars: 14,
  },
  {
    name: 'claudex',
    description: 'Query, search, and analyze Claude Code sessions.',
    language: 'Rust',
    stars: 5,
  },
  {
    name: 'hexalith',
    description:
      'A Rust tool that generates modern geometric logos with hexagonal designs and minimal configuration.',
    language: 'Rust',
  },
  {
    name: 'pasta',
    description:
      "A cross-platform system tray app that turns clipboard contents into simulated keyboard input, for applications that don't accept direct pasting.",
  },
  {
    name: 'latentforge',
    description:
      'An interactive tool for collecting and curating image datasets for LoRA training, built on the Claude Agent SDK.',
  },
  {
    name: 'homebrew-tap',
    description: 'Homebrew tap for Utensils tools (Claudette and friends).',
    language: 'Ruby',
  },
];

export const repoUrl = (name) => `https://github.com/utensils/${name}`;
