# Project Map

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/map?ref=gh)

## What It Is

An interactive graph of the codebase — files as dots, with glowing trails showing live activity. The main way in is the **Code ↔ Map** slider at the top of the **Workspace** tab in the right panel. Drag it toward **Map** to bring the graph into view. When Live Preview is open, its header also has a **Map** shortcut.

## The Web of Connections

If the person asks what the lines on the map are, or why a big project looks different from a
small one, answer from this section.

Every real connection between files is drawn as a web of threads behind the dots. A small
project draws each connection as its own line with an arrowhead. A larger one (more than 2,048
connections) paints all of them as a single picture, so the web costs almost nothing while the
map moves; painted threads have the same colour and strength but no arrowheads. Nothing is
sampled or invented: every thread is a real relationship. Past a certain density (Valo's own
20,000 connections are still below it) the threads fade together a little more with every
connection added, so busy crossings glow instead of the web turning into a solid wall.
How boldly the whole web is drawn is the person's choice: **Map Settings → Web → Strength**
(below).
Selecting a file dims the web, highlights its connected files, and on a painted web draws that
file's own threads on top. On a machine that cannot paint the web (no WebGL2), a larger map shows
128 connections from its busiest files instead.
A blast radius — a clicked code file, or a Nerve Map query the assistant runs — draws the real
lines between the files it lights, coloured by hop, and removes them when the paint clears. A
very large blast radius keeps its nearest 600 lines.

## Live Map

While the assistant works, the map comes alive:

- **Nodes pulse** when the assistant reads or writes a file
- **Trail lines glow** showing the path the assistant takes through the codebase. Commands
  run in the visible terminal count too: a command that names a file lights that file, and
  any other command (a build, a dev server, git) pulses the project's root.
- **Whose trail it is** shows in its style, not its colour. The focused chat's own trail is gold.
  Its helper agents each take the next of four colours (teal, sky blue, rose, cyan), drawn dashed
  with a glow and a pulsing dot where the helper is now. Helpers that belong to another chat are
  dotted with no glow, and another chat's own trail is a dim grey-blue dashed line.
- **Trails stay readable on a huge map.** Zoomed far out, lines, pulses and glows stop shrinking
  with the map and hold a minimum on-screen size; zoomed in, they are their normal size.
- **Wiring and Pressure Points answers glow** — the files each answer named bloom on the map

The map changes shape only when a complete snapshot lands after indexing. A file the
assistant touches that is not on the map yet draws nothing until then.

The camera stays where the user puts it; live activity does not interrupt panning or zooming.

With **Filenames** set to **All**, every file shows its exact line count, with the filename kept
in the same label, drawn inside the dot (a file still being measured shows just its name, below
the dot). That rule is the same in every project;
crowding, zoom, and adaptive dot size do not change which counts appear. **Filenames: None**
intentionally hides the whole label — both the filename and its count.

## Ghost Map

On the Files map, clicking a file shows its connections. Right-click an existing file and choose **View page** to read its source, including Markdown, with the map visible at 30% opacity behind the source. The Code/Map slider pulses once. The viewed file has a ring in the map's theme color. Click the slider's Map end to return. The ring fades over 1.5 seconds, or clears immediately with reduced motion. View page is hidden while mini chats are in the foreground.

The map can be layered as a translucent background behind whatever's in the right panel — files, activity, code. Use the slider to control opacity. At full opacity with nothing in the foreground, the map is fully interactive.

## Project Info

Open **Project info** above the map, then unfold **Project shape** for three ways to
find structurally important code:

- **Largest files** ranks by line count.
- **Most connected** ranks by file-level connections. Press both to combine those two signals.
- **Nerve Map** is a separate function-level view. It verifies the current source, then ranks
  the symbols whose proven callers spread furthest through five hops of the call graph.

Nerve Map work starts only when you select that view. Each row shows the symbol, its file and
line, and how many symbols could be affected. Click a row to find its file on the map and paint
the whole file's blast radius. If a current answer cannot finish, **Try again** repeats it in place.

## Map Settings

The **cog** at the end of the slider row (named **Map settings**) opens a panel beside the map.
It appears only when the slider is all the way at **Map**, since the look is usually set once;
slide fully to Map to find it. Changes apply immediately; Esc closes the panel.

**File search** is the 🔍 right after the slider (named **Search files**). Clicking it opens a
field over the rest of the row; typing highlights matching files on the map with a count,
Enter / Shift+Enter fly to the next or previous match, and
Esc or **×** clears the search and puts the camera back. It is hidden when the slider is
all the way at **Code**, since no map is showing.

The **Index Project** button on the map has no Pro mark of its own. On Free, clicking it opens the
Valo Search Pro card; on Pro, its dropdown lists what indexing turns on, with **Pro** beside
Valo Search. Once a project is indexed the button goes away.

A **connection** is a relationship between files, used for sorting, colour and highlighting,
and drawn as a thread of the web. A **trail** is a line showing live activity. A **ring** is a
circle of dots all sitting the same distance from the middle.

**Arrangement** — what distance from the middle actually means:

- **By file type** — each kind of file gets its own ring. Components near the middle, config out at the edge.
- **Busiest in the middle** — the files with the most connections sit at the center.
- **Busiest at the edge** — the same connection counts push the busiest files out to the rim.
- **By folder** — walks the folder tree outward, so each area of the project owns a ring.
- **No order** — pure spread. Distance means nothing; file colours and live trails help you orient yourself.

**Colour** — by file type (every kind its own colour, the most information and the loudest),
Quiet (one calm blue-grey family, with live activity trails easy to see), One colour
(pure shape), or By busyness (brighter means more connections). Your entry points and folders
keep their own colours in every mode — they're the landmarks you find your way by.

**Filenames** — All or None, controlling both filenames and line counts as described above.

**Your colours ·&#x20;**&#x20;— two small round swatches. **Map colours belong to the theme on
screen**, and the group title names it (Dark, Black, Light, Coffee or Custom). Switching theme
switches the pair: a colour picked on Light stays with Light and never shows up on Black.
Light starts on clay dots (`#dfaf8b`) and soft blue code connections (`#84a9dc`); Coffee on rust
dots (`#be6d35`), the theme's own tan code connections and deep indigo document connections
(`#40346f`) — the owner's own picks. Dark, Black and a custom look keep the map's built-in
colours. On every theme's default, threads between documents keep a colour apart from the code
web (violet on Dark, Black and Light), so a project's docs stand out. Picking your own
**Connections** colour paints every thread that colour, documents included. Clicking a swatch opens the system colour picker,
and the map changes while the colour is being picked.

- **File dots** — every file dot in the chosen colour. It is the colour of the **One colour**
  mode, so picking it also switches **Colour** to One colour. Choosing another Colour mode shows
  that mode's own colours; going back to One colour brings the picked colour back. Entry points
  and folders keep their own colours, as in every mode.
- **Connections** — the whole web in the chosen colour, on every size of map. Two kinds of line
  keep their own: the thick gold line from the global instruction file to the project's
  VALO.md, and the lines between folders (they join the folder landmarks). Live trails and
  blast-radius lines are not part of the web and keep theirs too. **Strength** still sets how
  boldly the recoloured web is drawn.
- While a colour is chosen, a small **Default** appears beside it; clicking it returns that
  one colour to this theme's default. A dashed swatch rim means the default colour is in use.
  Dragging inside the colour picker recolours the map live, at most once per frame.
  **Reset to default** clears every theme's picks along with the rest of the look.
- Saved with the project like the rest of the look.

The blue VALO.md dot and the amber global-instructions dot draw their labels in white with a
dark outline of their own hue, so the line count and name read on Light and Dark alike.

**Spacing** — four sliders: **Breathing room** (space between neighbours — low packs it tight,
high opens it into lace), **Ring spread** (how much the gaps widen toward the edge), **Ring
drift** (slight unevenness, so the spacing looks grown rather than machined), and **Group
lanes** (extra space where one kind of file gives way to the next). Group lanes goes quiet
under "No order" — with nothing grouped, there are no boundaries for it to widen.

**Web** — one slider, **Strength**: how boldly the connections are drawn. Low is a faint haze,
high is bold, and the map responds while the slider is dragged. Things to get right when someone
asks about it:

- **It never hides a connection.** Every real connection is drawn at every position, only
  fainter or bolder; the slider cannot reach zero. If someone wants the web gone entirely,
  that is not what this control does.
- **It is a look control, not a speed control.** A faint web costs the same to draw as a bold
  one, so turning it down will not make a slow map faster.
- **It works on every size of map**: small projects (individual lines with arrowheads), large
  ones (the painted web), and the 128-connection fallback.
- **The selected file's own threads ignore it.** Selecting a file still draws that file's
  threads at full strength over the dimmed web, so a faint web stays easy to explore. Live
  trails and blast-radius lines are not part of the web and do not change either.
- It is saved with the project like the rest of the look, and **Reset to default** returns it
  to the strength Valo ships with.

A few things worth knowing:

- **It's not random.** The same project with the same settings draws the same map every time. A look you find is a look you can come back to.
- **Each project remembers its own appearance** between sessions. Changing one project's look does not change another's.
- **Reset to default** is always there, for everyone. You can never get stuck in a look you don't like.
- **Map Settings is free for everyone.** It was Pro until December 2026; no plan or trial is needed to change the look.

## Valo

The creature in the bar below the input. It reacts to what the assistant is doing — he can tell searching in the terminal from reading a file, and a failed tool or reply briefly startles him. He follows the running tool unless you select an activity yourself. When a response finishes it also glances at how that response ended: a question mark makes it curious, an exclamation excited, a trailing "…" leaves it hanging. It's alive in there.

**Clicking Valo moves him — that is how the user chooses where he lives.** Each click makes him hop to the next spot, in a loop: sitting on top of the input box (where he starts) → far right of the status bar, next to the settings gear → far left of the status bar → back onto the input box. The bar's other buttons slide aside as he lands. Wherever the user stops clicking is where he stays, across restarts and in every project. There is no setting for this anywhere else; it is a small hidden feature, so let people discover it, but answer plainly when someone asks how to move Valo or where he went. The input-box spot only exists while a chat is open — otherwise he waits at the far left, and the loop skips that spot. Only the main chat has Valo; mini chats do not.

Other touches: **resting the pointer on him** for a moment pets him (his ears fold flat and he squishes into your hand, holds a moment, then lets go; hover again for another), and so do **double-click** and **press and hold**; right-click gets a curious look; clicking him very fast several times makes him hide and peek back.

**Seasonal outfits.** From 14 December to 31 January Valo dresses up for Christmas, a different look each day: a Santa hat, a tiny Santa cap on each ear, or odd Christmas socks (one green, one red) pulled over his ears. It is automatic, by the user's date, everywhere he appears; there is no setting to turn it off. The hat slides sideways and the ear pieces droop when he falls asleep.
