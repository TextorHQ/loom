# Components

Every part Textor and its projects share. Each page has the same sections in the same order: Use it for, Don't use it for, Anatomy, Rules, Web, iOS, Android, Accessibility. The Web example on each page is drawn live on the docs site, with the real stylesheet.

**Status:** `stable` parts are in use and safe to build on. `draft` parts may change. `proposed` parts are written but not built in any product yet.

<!-- tokens:components -->
### Text

| Component | What it is for | Status | Used by |
| --- | --- | --- | --- |
| [Code](code.md) | Ids, keys, commands and code, in the reader's monospace. | stable | website, mordant |
| [Heading](heading.md) | Names a page or a part of it, in Fraunces 600. The class sets the size; the element sets the level. | stable | website, mordant |
| [Label](label.md) | Names what follows: a group of rows, a list, a value. Sentence case in products, upper case only as a site's section kicker. | stable | website, mordant |
| [Lead](lead.md) | The sentence or two under a title that says what the page is for. | stable | website, mordant |
| [Link](link.md) | Takes a person to another place. Told by its underline, never by colour alone. | stable | website, mordant |
| [Prose](prose.md) | Long reading such as a post, a docs page or a value, set at a comfortable width and size. | stable | website, mordant |

### Actions

| Component | What it is for | Status | Used by |
| --- | --- | --- | --- |
| [Button](button.md) | Starts an action. One main button per screen, quiet buttons for the rest, and word buttons inside text. | stable | website, mordant |
| [Disclosure](disclosure.md) | Holds a second step under its own name, such as a form to correct something, until a person opens it. | stable | mordant |

### Forms

| Component | What it is for | Status | Used by |
| --- | --- | --- | --- |
| [Choice](choice.md) | Checkboxes and radio buttons, the browser's own, tinted ink. | stable | mordant |
| [Field](field.md) | Lets a person type or pick a value. A label above, the box, then a hint or an error. | stable | website, mordant |

### Navigation

| Component | What it is for | Status | Used by |
| --- | --- | --- | --- |
| [Filters](filters.md) | Plain text links that narrow a list or switch its view. The current one is underlined in ink. | stable | mordant |
| [Footer](footer.md) | The foot of every web page. The small logo, a few links and the legal line. | stable | website, mordant |
| [Navigation bar](nav-bar.md) | The top of every web page. The logo on the leading edge, then a few places. | stable | website, mordant |
| [Skip link](skip-link.md) | The first thing a keyboard reaches on a page. It jumps past the navigation to the content. | stable | website |

### Layout

| Component | What it is for | Status | Used by |
| --- | --- | --- | --- |
| [Card](card.md) | One whole thing a person can open, raised one level with a hairline edge. Never a shadow. | stable | website |
| [Page](page.md) | The frame of a page. A centred container with a gutter, and a reading column no wider than 680 px. | stable | website, mordant |
| [Panel](panel.md) | An inverted block for the one thing a page most wants a person to see. Every component inside it turns over by itself. | stable | website, mordant |
| [Section with rail](section-rail.md) | A front-page section with a margin rail. Its number and label share a line, and a stitch runs down beside the body. | stable | website, mordant |

### Content

| Component | What it is for | Status | Used by |
| --- | --- | --- | --- |
| [Agent](agent.md) | A mind held in a hard glass shell. Its core glows and bounces inside, and its light shines through the glass. The only part of Loom that glows or moves. | proposed |  |
| [Entry list](entry-list.md) | A list of things to open, such as posts or releases. Under an ink rule, parted by hairlines, the whole row is the link. | stable | website |
| [Facts](facts.md) | Names and values in rows, such as a project's code, its latest post, or a memory's record. | stable | website, mordant |
| [Stat](stat.md) | A number that matters, large, with what it counts written under it. | stable | mordant |
| [Table](table.md) | Rows and columns of facts, under an ink rule, parted by hairlines. | stable | website, mordant |
| [Tag](tag.md) | One word about a thing's state, such as Planned or Active, in an outlined capsule. | stable | website |

### Feedback

| Component | What it is for | Status | Used by |
| --- | --- | --- | --- |
| [Empty state](empty.md) | What a place shows before it has anything. What will be here, and the one thing to do. | stable | website, mordant |
| [Message](message.md) | A sentence that says what just happened, right where it happened. Colour repeats the word and never replaces it. | stable | mordant |
| [Note](note.md) | Something a person should know before going on, on a raised ground with a stitch down its leading edge. | stable | website, mordant |

### Brand

| Component | What it is for | Status | Used by |
| --- | --- | --- | --- |
| [Logo](logo.md) | The Textor needle, or a project's own mark beside its name, from the logo files, at a set height. | stable | website, mordant |
| [Stitch](stitch.md) | The running stitch. A line of short and long stitches that spells a true sentence in Morse code. | stable | website, mordant |
<!-- /tokens:components -->

## Adding a component

1. Add `components/<name>.md` with front matter (`title`, `summary`, `group`, `status`, `used-by`) and every section.
2. Add `css/components/<name>.css`, built only from Loom's roles and steps.
3. Import it in `css/loom.css`.
4. Run `npm run build` and `npm test`.
