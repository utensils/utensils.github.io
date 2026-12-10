# Utensils brand book

> **Utensils** /yo͞oˈtensəls/ *noun, plural.* 1. an implement, container, or other article, especially for household use. 2. a product or experienced individual that delivers results, especially for engineering and systems work.

Utensils is a group of engineers who build and scale products by day and ship open source developer tools the rest of the time. The tools are serious. The drawer they come out of is not. Every surface should feel like a well-made kitchen sticker stuck on a very good terminal: warm, chunky, hand-friendly, and exact where it counts.

## Voice

- Write like a capable friend handing you the right tool. Short sentences, verbs first, no hype.
- Address the reader as "you". Utensils is "we". Individual authors write articles as "I".
- Headlines are sentence case, or the repo name exactly as written: `mcp-nixos`, `claudette`, `nxv`, `Envisaged`. Never restyle a repo name.
- One kitchen joke per screen, and it goes in a headline, a callout title or a success line. Never in a command, an error message or an install step.
- Puns are welcome when they also carry information. Real examples from the site: "Copy Pasta: The ADHD Engineer's Guide to Massive Context Windows", "Staying Clean with Git Hygiene", "Stop asking AI for generic responses and start giving it persona-lity!", "A slightly opinionated Nix flake", "words and wisdom".
- Describe a tool by what it does in one line: "Find any version of any Nix package, instantly."
- No emoji in UI or headings. The stickers do that job.
- The dictionary entry is the signature device. Introduce the brand, a page or a project as a definition: the honest dictionary sense first, ours last. Use the `Definition` component.

## Color

Dark is the default. The dark theme is eggplant skin, a deep aubergine, and the light theme is a pale lilac. Neither is brown or cream: the warm neutrals belong to other brands. Build for dark first and check light before shipping.

- Ground everything on `surface`. Lift cards and bars onto `surface-raised`. Sink code and wells into `surface-sunken`.
- Set copy in `ink`, secondary copy in `ink-muted`, captions in `ink-subtle`.
- `tomato` is the hero. It marks the single most important action or object in view, and it is the color of the spork. Spend it once per screen.
- `mustard`, `mint` and `blueberry` are supporting accents. Use them for stickers, tags, callouts and status, never for large backgrounds.
- Each accent comes as a family. Fill with the bare name (`tomato`) and set text on it in `on-tomato`. Write colored text in the `-ink` variant (`tomato-ink` for links). Tint a panel with `-soft` and keep `ink` or the matching `-ink` on it.
- Never write text in a bare accent fill color on a surface, and never put `ink` on an accent fill. The `on-` and `-ink` tokens are what pass contrast in both themes.
- In the light theme `mustard` and `mint` fills are close to the ground. Always give them an `outline` border there.
- Status is tone plus sticker plus word, never color alone: mint with the chef hat for success and tips, mustard with the mitt for warnings, tomato with the knife for danger, blueberry with the ladle for info.
- `sticker-ink` and `sticker-cream` are constants baked into the artwork. They do not flip with the theme.

## Type

- `Bricolage Grotesque` at 700 to 800 for anything loud: `hero`, `display`, `h1` to `h4`, button labels, the name "Utensils". Track it tight, as the styles specify.
- `Instrument Sans` for everything you read: `lead`, `body`, `small`, `label`, and the `pronunciation` line.
- `JetBrains Mono` for anything you could type or grep: `code`, `code-inline`, `tag`.
- One `hero` per page. Headings step down without skipping more than one level.
- Body copy runs 60 to 75 characters wide. Left align. Never justify, never center a paragraph.
- The name is always "Utensils": capital U, set in the display face. Not "utensils.io", not "UTENSILS".

## Shape and depth

- Chunky and rounded. Corners come from `radius-md` (controls), `radius-lg` (cards, terminals) and `radius-xl` (hero panels). Tags are `radius-pill`.
- Borders are `stroke-chunky`. Resting containers take `line`. Anything pressable or featured takes `outline`.
- Depth is a hard offset shadow, like a sticker lifting off the page: `shadow-pop-sm` at rest, `shadow-pop` on hover, `shadow-pop-lg` for one hero block. No blur, no glow, no gradient.
- `shadow-float` is the one soft shadow. Menus, popovers and dialogs only.
- Flat fills only. No gradients, no glassmorphism, no photos, no textures.
- Space on the scale: `space-5` inside cards and between grid items, `space-7` under a heading block, `space-8` to `space-9` between sections.
- Pages are a single column up to 1120px, left aligned like the original site. The hero word starts at the left margin, never centered.

## Motion

- Hover: a pressable element moves up and left 2px onto a bigger pop shadow, 120ms ease-out.
- Press: it moves down and right 2px and the shadow disappears, as if stuck flat.
- Stickers wiggle: rotate about 10 degrees with a slight overshoot, 200ms. Only on hover of their parent, never on a loop.
- Honor `prefers-reduced-motion`: drop the movement, keep the color and shadow change.
- Focus is a 3px solid `focus` ring at 2px offset on every interactive element.

## Stickers and illustration

- All imagery is cartoon sticker art from the Icons group: a thick `sticker-ink` outline, flat fills from the palette, and a `sticker-cream` die-cut halo so it sits on any ground. Never realistic, never photographic, never 3D.
- Cutlery is cream metal with one colored grip. Only the spork is solid `tomato`.
- Stickers are pictures, not UI icons. Show them at 40px or larger (the 30px sticker inside a `Button` is the one exception), load them with `<img>`, and give them room. For 16 to 24px interface glyphs (arrows, close, copy, external link) use Lucide at 2px stroke in the current text color.
- Tilt is built into each file. Do not rotate a sticker further at rest, flip it, recolor it or stack two.
- Each project keeps one utensil as its emblem. Assigned so far in mockups: pot for `mcp-nixos`, whisk for `claudette`, timer for `nxv`. Pick an unused one for a new project.
- Drawing a new sticker: 96px artboard, `stroke-sticker` outline in `sticker-ink`, round joins, at most three palette fills, one small highlight stroke, then the cream halo.

## Logo

- The primary mark is `mark-drawer`: the cutlery drawer with a spoon, fork and knife up top and the tomato spork in the bottom tray, redrawn from the original logo. Use it everywhere a logo is needed.
- The secondary mark is `mark-spork`, the spork badge: the tomato spork on a mustard tile. It never replaces the drawer as the logo. Use it where the drawer is too detailed or already present: favicons under 24px, the "A Utensils tool" badge on project sites and READMEs, footer sign-offs, 404 and empty states, stickers and swag.
- Never show the drawer and the spork badge side by side, and never pair the spork badge with the name. `lockup-spork-*` and everything named `u-tensil` are retired explorations. Do not use them.
- For a horizontal logo use `lockup-drawer-on-dark` or `lockup-drawer-on-light`, matched to the ground. In web UI, prefer the `Nav` pattern: the mark as an image with "Utensils" set live in the display face.
- Minimum size 24px for the drawer, 16px for the spork badge. Clear space on every side equals one drawer compartment (a quarter of the mark's width).
- Do not recolor the mark, remove the spork, outline the wordmark or set the name in another face. `legacy-drawer-2021` is reference only.

## Components

Plain CSS classes from `components/bundle.css`, prefixed `ut-`. No JavaScript. Read each component's guidelines before using it.

- `Button`: one tomato button per view.
- `Tag`: mono pills for languages, stars, topics.
- `Card`: a project or article from the drawer.
- `Callout`: note, tip, warning, danger, each with its fixed sticker.
- `Terminal`: commands a reader will copy.
- `Nav`: mark, name, a few links, GitHub button last.
- `Definition`: the dictionary hero.

