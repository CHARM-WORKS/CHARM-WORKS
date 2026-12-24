# Project Map

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/map?ref=gh)

## What It Is

An interactive graph of the codebase — files as dots, with glowing trails showing live activity. The main way in is the **Code ↔ Map** slider at the top of the **Workspace** tab in the right panel. Drag it toward **Map** to bring the graph into view. When Live Preview is open, its header also has a **Map** shortcut.

The Files Map leaves out files Git ignores, paths excluded by .valoignore and names the index treats as secret. Root VALO.md, AGENTS.md and CLAUDE.md can still appear when Git ignores them. The other exclusions apply to them too.

**Three ways to look at it**, in the top row of [Map Settings](#map-settings):

- **Web** (the default) shows files as a living web. Eight **Shapes** rearrange it, from **Islands** to **Little Planet**, a globe the person can spin by hand.
- **Rings** keeps files still in circles.
- **Architecture** shows the project's main areas as rooms, for understanding how it fits together. It needs an index. See [Architecture](#architecture).

**Helping someone with the look:** open the Map with `set_panel_view` and `"view":"map"`. That slides it fully to Map, where the cog appears. No tool changes Map Settings directly, so let the person pick. If they ask you to do it on Windows, you can click there with [Screen Control](screen-control.md#valos-own-window). Most choices preview on hover and the panel explains each one, so suggest something to try instead of listing every control. For a first wow, suggest **Web**, then the **Little Planet** or **Pinwheel** shape, then a drag to spin it.

## The Web of Connections

If the person asks what the lines on the map are, or why a big project looks different from a
small one, answer from this section.

This section describes Rings. Web draws connections as plain lines without arrowheads. Selecting a file in Web highlights its connections in orange. Clicking a code file can also colour connections by distance. If Web cannot run, the Map shows Rings.

Every real connection between files is drawn as a web of threads behind the dots. A small
project draws each connection as its own line with an arrowhead. A larger one (more than 2,048
connections) paints all of them as a single picture, so the web costs almost nothing while the
map moves; painted threads have the same colour and strength but no arrowheads. Nothing is
sampled or invented: every thread is a real relationship. Past a certain density (Valo's own
20,000 connections are still below it) the threads fade together a little more with every
connection added, so busy crossings glow instead of the web turning into a solid wall.
How boldly the whole web is drawn is the person's choice: **Map Settings → Connections → Strength**
(below).
Selecting a file dims the web, highlights its connected files, and on a painted web draws that
file's own threads on top. On a machine that cannot paint the web (no WebGL2), a larger map shows
128 connections from its busiest files instead.
A blast radius — a clicked code file, or a Nerve Map query the assistant runs — draws the real
lines between the files it lights, coloured by hop, and removes them when the paint clears. A
very large blast radius keeps its nearest 600 lines.

## Live Map

Both **Rings** and **Web** show the assistant’s work as it happens.

- **Nodes pulse** when the assistant reads or writes a file
- **Trail lines glow** showing the path the assistant takes through the codebase. Shell
  commands count too. Each file a command opens lights up, to a limit of eight per command.
  A search lights the file or folder it looked in, not its results. A command that names no
  file (a build, a dev server) lights nothing, except in the visible terminal, where it pulses
  the project's root. Work in a separate copy of the project, such as a Git worktree, does not
  light this project's Map.
- **Whose trail it is** shows in its style, not its colour. The focused chat's own trail is gold.
  Its helper agents each take the next of four colours (teal, sky blue, rose, cyan), drawn dashed
  with a glow and a pulsing dot where the helper is now. Helpers that belong to another chat are
  dotted with no glow, and another chat's own trail is a grey-blue dashed line with a small ring on each file. It is quieter than this chat's gold trail but clear at a glance.
- **On Little Planet, trails follow the connections.** A trail stays on its files as the globe turns, and
  the part behind the globe is hidden until it comes round.
- **Trails stay readable on a huge map.** Zoomed far out, lines, pulses and glows stop shrinking
  with the map and hold a minimum on-screen size; zoomed in, they are their normal size.
- **Wiring and Pressure Points answers glow** — the files each answer named bloom on the map

In the **Rings** layout the map changes shape only when a complete snapshot lands after indexing.
A file the assistant touches that is not on the map yet draws nothing until then. On Pro, **Web**
grows while Index runs (see **Layout** below).

The camera stays where the user puts it; live activity does not interrupt panning or zooming.

In Rings, with **Filenames** set to **All**, every file shows its exact line count, with the filename kept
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

In Web, hover over a colour, sizing choice, switch or movement option to preview it. Move away to revert, click to keep. **Shape** and **Stray files** change only when clicked. The footer explains the option. Size previews change the drawing without moving files. **Calm** and **Lively** differ when dots grow, not necessarily at rest. Sliders and swatches apply live. **Undo** steps back through appearance changes while the panel is open, not view switches. Clicking the Map closes the panel; dragging it does not.

**File search** is the 🔍 right after the slider (named **Search files**). Clicking it opens a
field over the rest of the row; typing highlights matching files on the map with a count,
Enter / Shift+Enter fly to the next or previous match, and
Esc or **×** clears the search and puts the camera back. It is hidden when the slider is
all the way at **Code**, since no map is showing, and in Architecture.

The **Index Project** button on the map has no Pro mark of its own. On Free, clicking it opens the
Valo Search Pro card; on Pro, its dropdown lists what indexing turns on, with **Pro** beside
Valo Search. The button goes away while the index is current. It returns when files are waiting, an index is unfinished, or Valo cannot check the index.

A **connection** is a relationship between files, used for sorting, colour and highlighting,
and drawn as a thread of the web. A **trail** is a line showing live activity. A **ring** is a
circle of dots all sitting the same distance from the middle.

**Layout**: the top row has **Web**, **Rings** and **Architecture**. **Web** is the default. Valo remembers Web or Rings for each project, but not Architecture. Click Web or Rings to return to files from Architecture.

- **Rings** — files sit still in rings. The general behaviour above applies to Rings.
- **Web** — connected files pull together into clusters and unconnected files drift to an outer
  halo. A project opened for the first time pulls itself into shape on screen: a second or two for
  a small one, about 5 seconds near 9,000 files, about 20 near 16,000. While Valo stays open the
  shape is remembered, so coming back is instant; after a restart it forms again, into the same shape.
  - **Drag a file** and it stays under the pointer while its neighbours make room. In projects up to
    3,000 files its connected files follow. In bigger ones only the files around it move and its
    connections stretch, and on release it eases back to its place.
  - **Point at a file** to light its connections and see its name. **Click** selects it and opens its
    file info; clicking empty space clears that. The selection stays when the layout changes. Filenames appear once the person zooms in.
  - **Right-click a file** for **View page**, or **Pin here** to hold it in place on a flat shape. **Reset Layout** appears on the Map once something is pinned and clears every pin at once, without changing the look. There is no way to unpin just one. **Double-click** fits the web in view again.
  - File search, the ring around the open page and Strength work as in Rings.
    In Web, connected files find their own places. **Arrangement** and **Spacing** are available in Rings.
  - **On Free**, Web shows solid dots with every connection the Map already knows. Those
    connections pull files into clusters from the first picture, even before the project is indexed.
  - **On Pro**, files waiting for their first index appear as faint dots without connections.
    Choose **Index Project** to watch them light up. The folder and global VALO.md can already
    be solid. Later, edited files keep their earlier connections
    while waiting. If Valo cannot check the index, a solid dot alone does not prove a file is indexed.
  - While Valo checks the licence, Web uses the Pro waiting appearance. When the check resolves
    to Free, the web fills in on the open Map. Gaining or losing Pro updates the open Map as well.
  - **During a Pro index run**, a file glows as Valo reads it and lights up with its name when it is done.
    New files join, connections appear as they are found, and the rest makes room. A re-index of a
    few files shows just those files. During a big project's first index the whole web pulls itself
    together several times. When the run ends the finished map takes over in place. After a stopped
    or failed run, what was read stays and the rest goes back to faint. Reopening can show fewer
    connections until indexing resumes. If you stop early in a large project and reopen it,
    some waiting files may also be missing. Valo can list up to 20,000 files for recovery.
    **Index unfinished** means work remains. Choose **Index** to continue. A new file can be clicked,
    opened and found with **Show on Map** as soon as it appears.
  - **Live Map** trails follow the files as they move, including new arrivals. The active chat
    draws a solid gold line. Wiring lights cyan rings and Pressure Points lights fuchsia diamonds.
    A code-file click or a Nerve Map answer can colour connections by hop, as described above.
    Selecting a file takes priority over search glows. Reduced motion skips trail travel and pulses.
  - If the computer cannot run it, or it stops working, the Map shows Rings instead. Map Settings still shows Web as chosen and explains the fallback. Restarting Valo tries Web again.

**Arrangement** — what distance from the middle actually means:

- **By file type** — each kind of file gets its own ring. Components near the middle, config out at the edge.
- **Busiest in the middle** — the files with the most connections sit in the middle.
- **Busiest at the edge** — the same connection counts push the busiest files out to the rim.
- **By folder** — walks the folder tree outward, so each area of the project owns a ring.
- **No order** — pure spread. Distance means nothing; file colours and live trails help you orient yourself.

**Colour** sets file dot colours in both layouts. **One colour** uses the swatch, **Quiet** mutes colours, **File type** (**By file type** in Rings) colours by type, and **Busyness** (**By busyness** in Rings) highlights files with more connections. In Web, **Groups** usually colours the largest connected groups. Some share a colour. Smaller groups and unconnected files use the usual dot colour. In **Roots**, Groups goes from warm to cool along each branch. In **Pinwheel** and **Ripples**, it goes from warm at the centre to cool at the edge. In **Little Planet**, countries are softly tinted city lights, and busier files stand out. Folders and instruction files keep their own colours.

**Connections → Colour** is available in Web. **Single** uses the Connections swatch for the whole web.
**From files** blends the colours of the two file dots along each connection. The **Colour** setting
chooses those dot colours. Picking a Connections colour saves the swatch for this theme and switches the project to **Single**.

On Web, the starting choices are **File dots → Colour → File type** and **Connections → Colour → From files**.
Saved colour choices still apply. Old records that stored the former plain defaults without any
swatches adopt the new Web colours. Rings starts with **One colour**.

**Size by** appears in Web. **Connections** is the default. Files with more connections are bigger,
and grow as connections are found during indexing. **File length** sizes the dots by line count.
**Dot size** scales every dot. **Size difference** ranges from equal dots to a stronger
size difference between files. The Map responds as you move either slider. When dots overlap, the
smaller dot sits on top and can be pointed at or selected.

**Glow** starts off and works with every Web shape. Move it right to make the busiest files glow more. In Dark and Black the busiest files light up first and others join as you move it further. On Pinwheel in those themes every file also gets a faint light, and the galaxy’s mist brightens. Glow follows dot size, so it shows little when dots are nearly alike, as they can be with File length or a low Size difference. Pinwheel in Dark and Black still brightens then.

**Shape** in Web moves files and can change how connections are drawn. **Original** is the default and pulls connected files together. **Balanced** spreads files into a loose circle. **Soft rings** puts busier files in inner rings. **Roots** branches from the centre. **Islands** spreads connected groups apart. **Little Planet** puts groups on a globe as countries, with connections that arc between them. **Pinwheel** is a spiral galaxy with the busiest files at its core. **Ripples** puts rings around the busiest file. Files fly into each new shape, or move straight into place with system reduced motion on. Pins hold files in place on flat shapes. Little Planet and Pinwheel suspend pins and hide **Pin here** until you return to a flat shape. The shape may take a moment to appear while Index finds connections. With no connections, the flat shapes look like Original. Little Planet still wraps the files into a globe and Pinwheel tilts them back.

**How much** appears on flat shapes other than Original. The left end gives you Original and the right end gives you the full shape. Little Planet and Pinwheel always use the full shape.

**Room** appears on every shape other than Original. Move it right to give crowded files more space. The left end adds no extra space. On flat shapes, Room has no visible effect when How much is all the way left. Little Planet has its own Room setting, which gives each country more space. Pinwheel shares Room with the flat shapes.

**Spinning** starts by hand on Little Planet and Pinwheel. Drag to turn the shape and let go while moving to send it spinning. Click to stop it. If you can see it turning, click again to open a file. If it looks still, clicking a file opens it and stops any drift. To move Little Planet, drag the space around it. Right-drag or Shift-drag moves the view on both shapes, even when the globe fills the Map, and zooming leaves the spin alone. Double-click empty space to bring the whole shape back to the middle. While the shape is away from the middle, a line in the lower left says so. Individual files stay in place on the shape when you drag. With system reduced motion on, the shape turns only while you drag.

**Weight** appears on Little Planet and Pinwheel except with system reduced motion on. At the lightest setting, the shape follows your hand at once. Heavier shapes take more effort to turn and keep spinning longer. At full weight, a fast enough throw slows to one turn in 24 hours and keeps turning at that pace until you stop it.

**Score** shows the points for your latest throw on Little Planet or Pinwheel. Drag and let go while moving to throw. The points follow the speed of your hand and have no upper limit. On heavier settings, pushes in the same direction can build on a spin. Window size and zoom do not change what a throw on Little Planet scores. On Pinwheel, only movement around its centre scores, so a drag straight through the middle earns little. The lower left shows **Score**, **Best score** and how long one turn takes at the current speed. If the latest throw is the best, it shows that number once. Your first best or a new best briefly lights up a ring around the shape and shows the record above it. After the spin, **Best score** stays in the lower left if you have a best for the current weight. The score shrinks to one line, or hides, wherever it would cover files. Valo saves the highest eligible score for each shape at light, medium and heavy weight on this computer, shared across projects. Speed left over from a throw at another weight does not count towards the next score. A throw can show points without setting a best if you dragged too short a distance. The readout then shows a tip if it would have been a best.

**Movement** appears in Web. **Lively** is the default. In **Calm**, size sliders repaint in place, and a growing
dot on a large web keeps its neighbours steady. Choose **Lively** to let nearby files make room
as dots grow or you change their sizes. Changing Movement keeps the current layout.

In Web, **Filenames** shows names as you zoom in. **Line counts** is on by default. Counts fade in inside dots with room, and pointing at a file can show its count beside its name. Zoom in further with **Filenames** on to see a quieter second line where there is room. It shows the file type when known and can include the count if Line counts is on and the count is not already shown. In Rings, **Filenames** uses **All** or **None** for names and counts together.

**Stray files** is on by default in Web. Turn it off to hide files with no connections and bring the connected files into view. Zoom out if some are beyond the edge. Files still being indexed stay visible, as do files that are selected, dragged, pinned, open in a page, matched by Map search, on a live trail or marked by an assistant's search. If the project has no connections, every file stays visible.

**File dots** and **Connections** each have a round swatch in Web. In Rings both sit under **Your colours**. Picks belong to the current theme. Switching theme
switches the pair: a colour picked on Light stays with Light and never shows up on Black.
In Rings, Light starts on clay dots (`#dfaf8b`) and soft blue code connections (`#84a9dc`); Coffee on rust
dots (`#be6d35`), the theme's own tan code connections and deep indigo document connections
(`#40346f`) — the owner's own picks. Dark, Black and a custom look keep the map's built-in
colours. In Rings, on every theme's default, threads between documents keep a colour apart from the code
web (violet on Dark, Black and Light), so a project's docs stand out. Picking your own
**Connections** colour includes document connections. On Light, the default swatches are warm for
**One colour** dots and blue for **Single** connections.
Clicking a swatch opens the system colour picker, and the map changes while the colour is being picked.

- **File dots** — every file dot in the chosen colour. It is the colour of the **One colour**
  mode, so picking it also switches **Colour** to One colour. Choosing another Colour mode shows
  that mode's own colours; going back to One colour brings the picked colour back. Entry points
  and folders keep their own colours, as in every mode.
- **Connections** — the whole web in the chosen colour, on every size of map. In Rings, two kinds of line
  keep their own: the thick gold line from the global instruction file to the project's
  VALO.md, and the lines between folders (they join the folder landmarks). In Web the chosen colour applies to the whole web. Live trails and
  blast-radius lines are not part of the web and keep theirs too. **Strength** still sets how
  boldly the recoloured web is drawn.
- While a colour is chosen, a small **Default** appears beside it; clicking it returns that
  one colour to this theme's default. A dashed swatch rim means the default colour is in use.
  Dragging inside the colour picker recolours the map live, at most once per frame.
  **Reset to default** clears every theme's picks along with the rest of the look. It keeps your chosen Layout.
- Saved with the project like the rest of the look.

The blue VALO.md dot and the amber global-instructions dot draw their labels in white with a
dark outline of their own hue, so the line count and name read on Light and Dark alike.

**Spacing** — four sliders: **Breathing room** (space between neighbours — low packs it tight,
high opens it into lace), **Ring spread** (how much the gaps widen toward the edge), **Ring
drift** (slight unevenness, so the spacing looks grown rather than machined), and **Group
lanes** (extra space where one kind of file gives way to the next). Group lanes goes quiet
under "No order" — with nothing grouped, there are no boundaries for it to widen.

**Connections** — one slider, **Strength**: how boldly the connections are drawn. Low is a faint haze,
high is bold, and the map responds while the slider is dragged. Things to get right when someone
asks about it:

- **It never hides a connection that the Map draws.** Moving the slider makes those connections
  fainter or bolder. The slider cannot reach zero. If someone wants the web gone entirely,
  that is not what this control does.
- **It is a look control, not a speed control.** A faint web costs the same to draw as a bold
  one, so turning it down will not make a slow map faster.
- **It works in both layouts and on every size of map.**
- **The selected file's own threads ignore it.** Selecting a file still draws that file's
  connections brightly, so a faint web stays easy to explore. Live
  trails and blast-radius lines are not part of the web and do not change either.
- It is saved with the project like the rest of the look, and **Reset to default** returns it
  to the strength Valo ships with.

A few things worth knowing:

- **It's not random.** The same project with the same settings draws the same map every time. A look you find is a look you can come back to.
- **Each project remembers its own appearance** between sessions. Changing one project's look does not change another's.
- **Reset to default** is available to everyone and keeps your chosen Layout.
- **Map Settings is free for everyone.** It was Pro until December 2026; no plan or trial is needed to change the look.

### Architecture

Rooms are areas of the code, sized by code volume. Select one to reveal its direct connections.

Architecture is a saved picture from the last completed index run, so recent edits appear after the next one. Indexing needs Pro. Room names written by a connected Claude or Codex are optional; the map works without them. A project with several folders gets a **Folder** picker.

**"Architecture view not built yet"** means no index run has finished for that folder. The **Index Project** button isn't shown in this view: choose **Switch to Files**, then index from there. On Free, that button opens the Pro card instead. When indexing finishes, come back to Architecture. If the button is missing, the `index` tool can start a run.

## Valo

The creature in the bar below the input. It reacts to what the assistant is doing — he can tell searching in the terminal from reading a file, and a failed tool or reply briefly startles him. He follows the running tool unless you select an activity yourself. When a response finishes it also glances at how that response ended: a question mark makes it curious, an exclamation excited, a trailing "…" leaves it hanging. It's alive in there.

**Clicking Valo moves him — that is how the user chooses where he lives.** Each click makes him hop to the next spot, in a loop: sitting on top of the input box (where he starts) → far right of the status bar, next to the settings gear → far left of the status bar → back onto the input box. The bar's other buttons slide aside as he lands. Wherever the user stops clicking is where he stays, across restarts and in every project. There is no setting for this anywhere else; it is a small hidden feature, so let people discover it, but answer plainly when someone asks how to move Valo or where he went. The input-box spot only exists while a chat is open — otherwise he waits at the far left, and the loop skips that spot. Only the main chat has Valo; mini chats do not.

Other touches: **resting the pointer on him** for a moment pets him. Most often his ears fold flat and he squishes into your hand; sometimes he sends up hearts, giggles, flops belly up or stretches tall. Hover again for another. He learns: the pets the user lingers over come up more often, and petting slowly teaches him new tricks, some of them rare. Five hover pets in a row while he rests can make him perform on the spot. Nothing is counted on screen and staying away never sets him back. These are meant to be discovered: if someone asks, say that petting him is worth it, and only list the tricks if they ask to be told. Staying with him for a while, coming back after days away, the hour and the season all matter too. His memory stays on this computer. **Double-click** and **press and hold** pet him too; right-click gets a curious look; clicking him very fast several times makes him hide and peek back.

**He reminds people about usage resets.** When a Claude or ChatGPT usage reset expires within 24 hours and can be used now, Valo says so once in a small speech bubble: "Claude reset expires in 5 hours". He waits until Valo is in front, the mouse has moved lately and nobody is typing or dictating. **Use at last minute** makes him use it one minute before it expires, with **Undo** right after and **Cancel** later beside that reset in Settings. The same **Use at last minute** button sits beside every usable reset with an expiry date in Settings, so it is still there after the bubble is closed. **Show me** opens Settings on Usage resets with the row glowing. × or **Show me** ends the reminder for that reset for good. Afterwards he reports what he did, such as "Used your Claude reset. You got 33% back". He never uses a reset unless the person clicked **Use at last minute**. Valo must be open and the computer awake at that moment; otherwise the reset expires and he says he couldn't use it in time. About ten minutes ahead he checks the connection and warns if he can't reach the account. Mini chats and setup screens have no Valo, so no bubble.

**Seasonal outfits.** From 14 December to 6 January Valo dresses up for Christmas, a different look each day: a Santa hat, a tiny Santa cap on each ear, a cap with a jingle bell on his tail, odd Christmas socks (one green, one red) pulled over his ears, tangled fairy lights that switch on now and then and on hover, with a new mode each time (soft glow, one after another, swapping, filling up, twinkling), a striped scarf, or a blue winter beanie. From 7 to 31 January he winds down to just the scarf and the beanie, and from 21 January only every other day. It is automatic, by the user's date, everywhere he appears; there is no setting to turn it off. Hats slide sideways and the ear pieces droop when he falls asleep. While he rests in that season, he now and then plays a little scene: a sled ride, a snowflake that makes him sneeze, a present he pops out of (until 6 January), snow he shakes off, or a mug of cocoa. On New Year's Eve and New Year's Day he may also wave a sparkler. A scene lasts about five seconds, they stay at least eight minutes apart, and one stops if the assistant starts working. They do not play when the system asks for reduced motion.
