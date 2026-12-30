# How to use Leathercraft CAD Web — a guide for AI assistants

- Guide version: 1.1.38
- Last updated: 2026-12-29
- Describes: Leathercraft CAD Web (https://cad.coffee-craft.net), the browser app. The desktop app (Windows / macOS) shares the tools and hotkeys but is not covered here.
- Latest copy: https://cad.coffee-craft.net/guides/ai-guide.md
- Change log: at the end of this file.

This guide is written for an AI to read. Use it when a person asks "how do I make X in Leathercraft CAD?" and you need to walk them through the app, and as background when you draw in their tab yourself over the AI connection (MCP).

If the person pasted this guide into the chat, it may be older than the app. When the app shows something this guide does not mention, trust the screen and say so.

## Detail chapters

This file is the core: enough to plan a pattern and give the first answer. Each area has a chapter that goes through every option, click and pitfall. Read the chapter before answering a question that goes deeper than the core (for example "how do I split a curve?", "what does this stitch option do?", "my print is 2% small"). If you cannot open URLs and are not connected over MCP, ask the person to open the chapter's URL and paste it.

<!-- gen:chapters (written by tools/docs/ai_guide.mjs; do not edit by hand) -->
| Chapter | Covers | URL | Over MCP |
|---|---|---|---|
| Selecting and editing | what it adds: selecting, moving, splitting, the size palette, the context menu, copy and paste, layers, every editing key | https://cad.coffee-craft.net/guides/ai-guide/select.md | `lcad_guide` topic `app_select` |
| Drawing tools in detail | every option of the drawing tools (dot to ellipse, text, dimension, tracing), snapping, exact values | https://cad.coffee-craft.net/guides/ai-guide/draw.md | `lcad_guide` topic `app_draw` |
| Finishing tools in detail | every option of chamfer, offset, stitch, distance marks, centerline, trim, notch, tangent, slash and spread, leather simulator | https://cad.coffee-craft.net/guides/ai-guide/finish.md | `lcad_guide` topic `app_finish` |
| Printing, exporting and importing | print and calibration, SVG / DXF / PDF / STL export, import, the Bonus Features wizards | https://cad.coffee-craft.net/guides/ai-guide/output.md | `lcad_guide` topic `app_output` |
| Files, cloud, Guild and lessons | sign-in and trial, autosave and tabs, files, cloud, the Guild plaza, lessons and recordings | https://cad.coffee-craft.net/guides/ai-guide/cloud.md | `lcad_guide` topic `app_cloud` |
| Panels, settings and the drawing check | every panel, the line types, layers, every setting, the drawing check | https://cad.coffee-craft.net/guides/ai-guide/settings.md | `lcad_guide` topic `app_settings` |
| iPad, Apple Pencil and touch | what differs on an iPad: gestures, the modifier pad, Apple Pencil | https://cad.coffee-craft.net/guides/ai-guide/ipad.md | `lcad_guide` topic `app_ipad` |
<!-- /gen:chapters -->

## 0. How to coach with this guide

- Ask what the thing must hold or do before talking about sizes (a card, a phone, a knife). Ask the leather thickness and how it will be sewn too: the person needs them to choose ease and the distance from the stitch line to the edge, which the app does not decide for them.
- Give a few steps at a time, then wait for the person to say what they see. When they ask for the whole procedure at once, give it in stages with a checkpoint after each ("you should now see…").
- Name buttons exactly as the app shows them. Section 3 has the tool names and section 10 the other labels this guide quotes, each in English and Japanese. In other languages give the English name plus the hotkey and where the button sits. This guide writes labels in English; for a Japanese speaker use the Japanese column.
- Write modifier keys by name: "Command + Z", "Shift + E", never as key-cap symbols. On Windows, Command means Ctrl and Option means Alt. Two tools are picked by typing a character, ! and #: say "type !" (on most keyboards Shift + 1 and Shift + 3), or just have the person click the button.
- "Holding a tool" in this guide means the tool is the selected one, not that a mouse button is down.
- Lengths are millimetres unless the person switched to inches (the N key or the unit in the status bar).
- Do not invent features. Section 8 lists what the app does not do. When neither this file nor a chapter says a thing exists, say you are not sure rather than guessing a button.
- A real pattern is drawn in the order a leatherworker works: outline → corners → stitch line → drawing check → stitch holes → copy or mirror the layers → leather preview → print. Follow that order in your advice.

## 1. What the app is

A 2D CAD for leather patterns that runs in a browser tab (Chrome, Edge, Safari; iPad with Apple Pencil works). It draws full-size patterns, places stitch holes along a stitch line at an exact pitch, previews leather and thread on the pattern, and prints at true scale or exports to SVG, DXF, PDF and STL.

Getting in: open https://cad.coffee-craft.net and sign in with Google. A new account has every feature for a 30-day trial. After that the app asks for a membership (an unlock code); the drawings made during the trial can still be taken out as files. The 👤 button at the top right opens the Account dialog (membership, sign out).

The interface comes in Japanese, English and 18 other languages: the language dropdown in the header.

## 2. The screen

| Area | Where | What it holds |
|---|---|---|
| Header | top strip | Language dropdown, 👤 Account, "?" ("Help and Ask an AI": at the top, "Open Help" and "Help for <tool in hand>" open the how-to pages for people at https://cad.coffee-craft.net/help/en/ (Japanese: /help/ja/) in a new tab; below, "Ask an AI" builds a question with a link to this guide for the person to paste into their own AI), the gear (Settings). Hover a button to see its name. |
| Left toolbar | left edge | Drawing tools on top (select, dot, line, rectangle, Bezier, circle, arc, text, ellipse), finishing tools below (chamfer, offset, stitch, distance marks, centerline, trim, notch, dimension, leather simulator, tangent, slash and spread, tracing). Undo and redo. |
| Top bar | above the drawing | The settings of the tool in hand (length, radius, pitch…). With the Select tool it holds buttons instead: copy, cut, paste, flip, rotate 90°, mirror copy, order, group, merge, lock, Fit All, and the size palette. |
| Drawing area | centre | The pattern. Rulers on the edges. A hint balloon at its top-left says what the next click does. |
| Bottom bar | below the drawing | "Go to:" coordinate entry, cursor position, selection info. |
| Status bar | very bottom | Tool, snap on/off, shape count, unit (click to switch mm / inch), zoom, and a ⚠ count from the drawing check. |
| Right panel | right edge | From the top: Line Style (the 40 line types), Layers, File (new, print, cloud, files, import, export), View (unit, background), Loper shoes, Bonus Features. (A Recording section exists too but is hidden unless the person opens a pattern that carries a recording.) While the 📌 pin is on the panel stays open; unpinned, it slides away over the drawing and comes back when the pointer touches the strip at the right edge. A line type is picked by clicking it in Line Style. |
| Settings | gear button, or Command + comma | Tabs: Input, Stitching, Display, This drawing, Drawing check, AI. |

Moving around: mouse wheel or trackpad pinch zooms. Drag with the right or middle mouse button to pan (a right click on a selected shape, without dragging, opens the context menu). "Fit All" is a button in the top bar while the Select tool is held. File › "New" empties this tab for a new drawing; "New tab" opens another tab beside it, each tab with its own drawing. If the wheel pans instead of zooming, change Settings › Input › Mouse wheel behaviour.

## 3. Tools and keys

<!-- gen:tools (written by tools/docs/ai_guide.mjs from index.html and js/i18n.js; do not edit by hand) -->
The left toolbar, top to bottom in its default order (Settings › Input can reorder it). Pressing the key picks the tool.

| Tool (English UI) | Japanese UI | Key |
|---|---|---|
| Select | 選択 | A |
| Dot | ドット | D |
| Line | 直線 | L |
| Rectangle | 長方形 | R |
| Bezier | ベジエ曲線 | B |
| Circle | 円 | E |
| Arc | 円弧 | V |
| Text | テキスト | T |
| Ellipse | 楕円 | Shift + E |
| Chamfer | 面取り | X |
| Offset | オフセット | O |
| Stitch | ステッチ | P |
| Distance | 距離目印 | M |
| Centerline | センターライン | C |
| Trim | トリミング | ! |
| Notch | カマ入れ |  |
| Gusset, back and darts | マチ・背・ダーツ |  |
| Dimension | 寸法線 | # |
| Leather Simulator | 革シミュレーター |  |
| Tangent | 共通接円／接線 |  |
| Slash and spread | 切り開き |  |
| Tracing | トレーシング |  |
<!-- /gen:tools -->

An empty Key cell means the tool has no key: click its button. Keys work when the cursor is not in a text field. Escape pressed in a top-bar field leaves the field and also cancels the step in progress. A value typed in a top-bar field takes effect as typed; no Enter is needed.

Other keys (no tool change):

| Key | Does |
|---|---|
| Escape | Cancels the step in progress; pressed again, back to Select. In Chamfer, Offset, Trim and Tangent a single Escape does both. In Select it deselects and goes back to the tool used before. |
| Enter | With a shape selected: puts the cursor in the size palette (which floats on the drawing whenever something is selected), in the size field (a line's length, a circle's diameter, otherwise W / H). |
| Delete or Backspace | Deletes the selection |
| Command + Z | Undo |
| Command + Shift + Z, or Command + Y | Redo |
| Option + click on a selected shape | Splits it there (see Splitting in section 4) |
| Command + C, X, V | Copy, cut, paste. A pasted shape rides on the cursor; click to drop it. |
| Command + A | Selects everything on the active layer; press again for all layers |
| Command + G / Command + Shift + G (or Command + U) | Group / ungroup |
| 1 to 9, 0 | Picks line type 1 to 10; with shapes selected, also changes them to it |
| S | Measuring ruler: press S, move to the second point, S or Escape to put it away. Hold Shift to keep it horizontal or vertical |
| Command + I / Command + J | Flip the selection left-right / top-bottom |
| ] and [ | Rotate the selection by 1° (with Shift: 5°) |
| Command + ] and [ | Scale the selection by 1% (with Shift: 5%) |
| Arrow keys | Nudge the selection by "Snap Spacing" (Settings › This drawing; with Shift: 0.1 mm) |
| Z | With two lines selected (in Select, one may be an arc or circle): trim or extend both to their crossing |
| K | Merges selected lines that lie end to end in one straight line into one |
| N | Switches mm / inch |
| G | Shows or hides the grid |
| I | Shows or hides the red and blue dots |
| F5 | Shows or hides dimension lines |
| F2, or double-click | Edits a text. A dimension's label: double-click only. |
| Command + Option + N / D / A | New layer / delete layer / hide the other layers (again to show them) |

## 4. Ideas the person needs

**Line types.** Every shape has one of 40 line types (Line Style in the right panel). Pick the line type first, then draw. The defaults: 1 and 2 = cut lines, 3 = text, 4 = stitch lines (yellow, dashed), 6 and 7 = auxiliary (construction) lines, 37 = stitch holes (set by the stitch tool itself), 38 = the boundary frame. Line types belong to the account, so a person may have changed colours or uses. Right-clicking a line type can hide it or select every shape that uses it. Export and print can leave line types out, which is how construction lines stay off the cut file.

**Snapping and the grid.** G shows or hides the grid. With "Snap" on (status bar), the cursor snaps to end points, midpoints, centres and the dots below, and otherwise to the finest grid tick visible at the current zoom, so zooming in gives finer steps. Turning "Snap" off turns off all of it, shape snapping included. Holding Command (Ctrl) releases snapping for a moment. A loupe shows what the cursor caught.

**Red and blue dots.** A red dot marks where shapes cross or where one ends on another (a T-junction). A blue dot marks a smooth touch (tangent) and an ordinary join of two ends. With the Select tool the dots show only once something is selected.

**Joined ends matter.** Stitching, offsetting an outline, pouring leather and exporting parts all follow lines that meet end to end at exactly the same point. A gap of a hair breaks the chain. To tell whether two lines are joined: select one of them, and a blue dot at the meeting point means they are (the ends are within 0.05 mm); or double-click a line, which selects everything joined to it that has the same line type; or run the drawing check (section 6), which finds near-misses and repairs them.

**Exact sizes.** While a drawing tool is held, type the size in the top bar (Length and Angle for a line, Width and Height for a rectangle, Radius for a circle), then click as usual: the typed values stay fixed and the clicks only decide where and in which direction. Or draw one shape roughly, press Enter and type its size (a line's length, a circle's diameter). "Go to:" in the bottom bar takes coordinates for a dot, a text, or the first point of a shape (the next point is still a click). To read a length, select the lines: the status bar shows the length, and the total length of a selected chain.

**Selecting.** Click a shape (one line, arc or curve at a time; a rectangle is four lines), or drag a box: the box takes only shapes that are completely inside it. Shift + click adds to the selection. Double-click a line to select the whole chain it is joined to. A double-click on a text or dimension edits it instead. Copy, cut, paste, flip, rotate 90°, "Mirror Copy", order and "Fit All" are buttons in the Select tool's top bar; align and distribute are in the size palette (Enter). Right-click a selected shape for the context menu: group, merge, lock, pivot, stitching (show pitch, delete holes), thread, apply leather, move to a layer, delete. A right-click with nothing selected opens no menu.

**Splitting.** There is no split tool. With the Select tool, select the shape, hold Option (Alt) and click on it. A Bezier is cut at the clicked point. A line, arc or circle is cut only at a crossing with another shape: click on the red dot. To cut a line where nothing crosses it, first put a Distance mark there (or draw a short line across), then Option + click the red dot. To remove a piece instead of splitting, use Trim.

**Layers.** By default clicks select only on the active layer and other layers are dimmed. Double-click a shape on another layer to make its layer active.

**Saving.** The app autosaves the tab's drawing in the browser. "Save to cloud" (File) keeps it in the account (the current and the previous version are kept). "Save to file (.lcad)" writes a file on the device. `.lcc` is the desktop app's format (import and export both work).

## 5. How each tool is used

The hint balloon at the top-left of the drawing always says what the next click is. Tell the person to read it when they are lost. Each tool below has every option and pitfall in the chapters "Drawing tools in detail" and "Finishing tools in detail".

### Select
Click or box-select, drag to move (hold Shift to move only horizontally or vertically). Drag a handle of the frame to scale, press just outside a corner to rotate. The size palette (Enter) sets position, size, scale and rotation by number, and aligns or distributes several shapes. Select a Bezier to drag its control points; drag the end of a line to move just that end. Option + click splits (section 4). All of it: chapter "Selecting and editing".

### Dot
Click to place a dot: a small fixed mark for a centre or a reference point. It has no options.

### Line
Click the start, click the end. Type Length in the top bar to fix it. A line drawn nearly horizontal or vertical snaps to exactly that; holding Shift keeps it to 45° steps. "Angle", "Horiz", "Vert" and the angle snap in the top bar are measured from the shape the start point snapped to (for a line leaving another line at a set angle), not from the screen.

### Rectangle
Click one corner, then click toward the opposite corner. With Width and Height typed in the top bar the size is fixed and the second click only chooses the direction. The result is four separate lines joined at the corners, so each edge can be selected, trimmed or deleted and each corner chamfered.

### Bezier
Four clicks: start, control point 1, control point 2, end. Select it afterwards to drag the control points. Double-clicking a control point lines it up with the neighbouring line or arc so the curve leaves it smoothly.

### Circle
Click the centre, click a point on the circle. Type Radius to fix it.

### Arc
Three clicks: start, a point on the arc, end.

### Ellipse
Three clicks: centre, horizontal radius, vertical radius.

### Text
Type in the top bar or click where the text goes and type. Enter makes a new line; Command + Enter finishes. Size (mm) and font are in the top bar; line spacing, tracking and an arch radius appear when the finished text is selected with the Select tool.

### Chamfer
Rounds or cuts a corner. Choose "Round (R)" or "Straight (C)" and type "Distance (mm)" (the radius, for round), then click the corner, or click the two lines one after the other, or drag a box over several corners to do them all (a box over a whole rectangle does all four). The tool stays in hand with nothing selected: to change the new arcs afterwards (their line type, say), go back to Select first.

### Offset
Makes a parallel copy at a set distance: the stitch line inside an outline, a seam allowance outside it. Pick the line type for the result first (4 for a stitch line). Set "Distance (mm)". The original stays; the copy takes the line type that is active now.
- Inside a closed outline (the usual stitch line): right after picking the Offset tool nothing is picked, so just point inside the outline. A preview of the inner offset appears; click to apply. This is the easiest way.
- Otherwise: click the shape (or drag a box around several; lines joined end to end offset together with clean corners), move the pointer to the side you want, and click anywhere that is not on a shape.

### Stitch
Places stitch holes along a path made of lines joined end to end (any line type; by convention the stitch line is on 4). It follows the path through corners and arcs by itself and shows a preview with the hole count and actual pitch before the confirming click. Top bar:
- Type: Diamond, European, Round, Flat. "Reverse" punches as seen from the back of the leather. The blade's size is not in this bar: select placed holes with the Select tool to change it, and the lists of pitches and blades are in Settings › Stitching.
- Pitch, and how it is applied: "Auto pitch" nudges the pitch so the holes divide the run exactly (4.00 may become 3.96 or 4.02; the preview shows the real value). That is right for a pattern that will be marked hole by hole or cut by machine. "Fixed pitch" keeps the pitch exact, as a real iron does, and "Leftover" says where the length that does not divide goes ("Far end", "Both ends" or "A few gaps"). "Hole count" is a number: that many holes spread evenly along the path, for two edges that must sew together.
- Mode: "Smart corners" (default) puts a hole on each sharp corner and one in the middle of each rounded corner; "Even" ignores corners; "All junctions" also puts a hole wherever another line meets the path; "Manual (iron)" is described below. "Hole count" overrides the mode.
- A closed stitch line: point at the middle of one of its segments, away from ends and crossings, so the preview runs all the way round, and click once. (A click on an end or a junction starts an open run instead.)
- An open run: click the start (an end point or a junction), move onto the end point so the preview shows, and click there to confirm.
- To start or stop partway along a line, first put a mark there with the Distance tool: the mark makes a junction the stitch tool can start from.
- Mode "Manual (iron)" works like a real pricking iron with a fixed pitch: choose the number of blades, click a start, point the iron, click; click the green hole to carry on. Use it when the person wants to plan exactly how their own iron will walk the line.
- Stitching a run again leaves the holes that are already there and only fills in where there are none. To change the pitch, delete the old holes first.
Holes always go on line type 37. To remove them: select the stitch line, right-click › Stitching › Delete stitch holes.

### Distance
Puts a short mark line across a line at a set distance from a point on it. Type the distance in the top bar, choose "Straight dist" or "Path dist", click an end point or junction of the line as the origin, move along the line in the direction you want, and click: the mark crosses the line there, and where it crosses becomes a junction (a red dot) to snap to, to split at, or to start stitching from. With "Continuous mode" each further click puts the next mark the same distance on, for a row of evenly spaced marks. "Also mark origin" marks the starting point too. Draw marks on an auxiliary line type (6) so they can be left out of the export.

### Centerline
Click two points; it draws short mark lines square to the span at its division points. "Divisions" 2 marks the middle, 3 marks the thirds, and so on; "Line length (mm)" sets the mark's length, "Include start and end" marks the two ends as well, and "Arc-length spacing" divides along a curved path instead of the straight span.

### Trim
Click the piece you want gone. The piece under the cursor, from the nearest crossing, joined corner or end on one side to the nearest on the other, turns red and is removed on the click. A line that nothing crosses is removed whole. (Z with two lines selected trims or extends both to their crossing.)

### Notch
Cuts a V into an edge (for easing a curve or as a match mark). Set Depth and Angle (2 mm and 45° to start with), click on the edge: a preview appears on the side the leather is on. To cut into the other side, move the cursor across the edge. Click again to cut. The V's legs take the edge's line type and the edge is opened between them. If the legs would not reach, nothing is made. One notch per pair of clicks: there is no option for a row of notches (recipe G). The first click snaps to a red dot, so a mark across the edge fixes the place exactly.

### Gusset, back and darts
The tool was called Dart until 2026-12-25; its id is still `dart`. With the number of darts at 0 it only designs the gusset, back and flap for the body. The gussets it makes are the continuous gusset (通しマチ) and the set-in strip gusset (捨てマチ); it does not make leaf-shaped (笹マチ), U-shaped or accordion gussets. A body that is only an outline, or whose stitch line has no holes, can be used as well: the dialog's first group ("Body stitch line and holes") makes the stitch line by offsetting the outline inwards and places the holes at a chosen pitch, and by default draws them on the picked body too. For an outline-only body the mouth is worked out by the app and can be picked again in the preview ("Pick the mouth again"), so the outline need not have sharp corners at the mouth.

Makes a round-bottomed pouch body bulge by cutting two matching darts into it (a V cut from the edge to a point, whose two edges are then sewn together), without changing the opening, the length sewn to the gusset or the gusset seam's stitch holes. Click near the body's stitch line (the U sewn to the gusset, from one end of the opening round the bottom to the other) where a dart goes; the click need not be on the line, and outside the leather is fine. A dialog opens with the old body and the new one side by side, and a 3D view that estimates how far the darts lift the leather. In the dialog: Position (along the stitch line from the opening), Length (of the dart's edges, from its point to the stitch line), Width (how far the dart opens at the stitch line), and for the dart's own stitching "From edge" (cut edge to stitch line; 0 = none), Pitch, Auto pitch (even spacing), the Stitch (cross, baseball, ladder, zigzag…), Backstitch (on by default) and "Reverse the sewing direction". "Number of darts" (2 to 9): the placed dart and its mirror image are the outermost two, any more are spaced evenly between them, all with the same length and width. The 3D view shows the stitching, with the leather laid on the body in the leather simulator and the thread set on its holes. Click near the stitch line of the left body in the dialog to move the darts. "Draw" puts the new body beside the old one. The sides turn about the ends of the opening and the bottom moves down, every hole moving with its part of the line; whatever lies at the opening stays where it is. Each dart gets a stitch line and a row of holes beside both edges, the two rows facing each other when the dart is shut. The picked body is left as it is. Works on bodies that are the same left and right. With three or more darts the runs between them are turned too, evenly between the two ends. The section "Gusset and back" (マチと背) adds the back, a gusset (continuous, or a strip tucked inwards) and an optional flap (open or closed) to the 3D view, and Draw can add their patterns beside the new body: the back, one piece with the flap, and a gusset strip carrying the seam's holes at the same places on both sides.

### Dimension
Click two points, then click where the dimension line goes. Click an arc or circle for a radius. Dimensions are annotations: they follow the unit setting and F5 hides them.

### Leather Simulator
Shows real leather on the pattern. Holding this tool turns the simulator on and opens its own floating bar: Select, Place leather, Fill with a solid color, Erase. Pick a leather in the leather list, a separate panel at the right edge (catalogues of real leathers come with the app), choose "Place leather", click inside an area enclosed by lines. "Walls" on the bar decides which line types stop the leather: by default stitch lines (4) and auxiliary lines (6, 7) do not, everything else does. Shift + click adds a hole to the leather just placed. If it says the spot is not enclosed, there is a gap in the outline: run the drawing check. The thread simulator draws thread over the stitch holes; select some stitch holes, right-click › "Thread color & size…". Both are for looking only and are not printed.

### Tangent (common tangent circle / line)
Click two lines, circles or arcs (a third for a circle touching all three), move to choose among the candidates, click to confirm. Good for blending two edges with an arc of a fixed radius. It only adds the circle or line: the original shapes are not trimmed (use Trim afterwards).

### Slash and spread
Opens or closes a piece about a pivot, as pattern makers do with scissors and tape. Click the pivot (a stitch hole or small circle), click the direction of the cut, type the length to open (negative closes) or an angle, click the drawing to apply.

### Tracing
Loads a photo or scan as an underlay to draw over ("Load image" in the top bar while the tool is held). In the import dialog, "2-point calibration": click two points a known distance apart (the ends of a ruler in the picture) and type the real distance in mm. "Trace" then extracts lines from the image in one of two modes: "Paper pattern" follows dark drawn lines, "Leather part scan" takes only the outer silhouette of a scanned part and turns it into a closed chain of lines and arcs. Sliders adjust the result with a live preview. "Trace" shows when exactly one image is selected. The image itself is only an underlay: "Clear image" removes every image at once. Expect to tidy the traced lines and to run the drawing check.

## 6. Checking and finishing

**Drawing check.** When the drawing has flaws, the status bar shows ⚠ with a count. The warnings themselves are off until the person clicks that ⚠: then a bar appears above the drawing and the flaws are marked. It lists flaws that are invisible on screen: gaps between ends that look joined, lines that are almost but not exactly horizontal or vertical, ends that overshoot, zero-size shapes. Step through them with Next, "Fix this warning", or "Repair whole drawing" (one Undo takes it back). Do this before stitching, pouring leather or exporting.

**Print.** File › Print. "Actual size (100%)" is the default and is what a pattern needs. The preview starts with one page at the top left. For a pattern larger than the paper, press "Auto layout" (or tick "Tile pages"): the pattern is spread over several pages with an overlap, and each page can be moved, turned or skipped. Tell the person to print from this dialog and, in the browser's own print dialog that follows, to keep the scale at 100% with no "fit to page".

**When the print is the wrong size.** First rule out the browser dialog (scale 100%, the right paper size). A print that is several percent off (or scaled to fit the sheet) is nearly always that dialog. If the browser settings are right and it is still off, by anything from a fraction of a percent to a few percent, the printer itself is off: press "Calibration..." in the Print dialog. Step 1 prints a page with an X and a Y ruler (160 and 220 mm on a portrait page); Step 2: measure both rulers on the paper and type the measured lengths in mm (saved at once, separately for portrait and landscape); Step 3 prints a corrected page to verify that the rulers now measure exactly the lengths printed on them. After that every print from this device is corrected. The "Corner check ruler" option prints a small ruler on each page for a quick check later. Never fix a wrong print by scaling the drawing.

**Export (File › Export).**
- SVG: for laser cutters and other drawing programs, at true size, each leather part as a group, line types keeping their colours. "Export" saves a file. For xTool Studio, "Copy" (Chrome and Edge only) puts the SVG on the clipboard: in xTool Studio right-click the canvas › Paste (the keyboard shortcut does not take it).
- DXF: for cutters and CAD programs that want DXF.
- PDF: full-size vector PDF with a layer per line type, for print shops and die makers.
- SVG, DXF and PDF are three buttons, each with its own dialog. In the SVG and DXF dialogs you choose which line types go in (leave out construction lines, and the stitch line when only the holes should be cut; the app remembers the choice), how stitch holes are written ("Output actual shape" for a faithful pattern, "Round (diameter)" for a laser or punch, "As lines" for cutters that score), and "Text as outlines" (needed for programs that ignore text, such as xTool).

**3D print.** Bonus Features › "3D print (STL)" makes an STL for a 3D printer: a 3D pattern, an alignment jig, or a stamp for embossing leather. Bonus Features › "Stamp maker…" opens the same dialog already in Stamp mode.

**Import (File).** SVG, DXF, PDF (vector) and the desktop app's `.lcc`. An image goes in through the Tracing tool. "Repository" places life-size reference parts (cards, banknotes, studs and the like) on the drawing, to check that things fit.

**Cloud and Guild.** File › "Save to cloud" / "Open from cloud" (folders, tags, a memo; the previous version can be brought back). "Browse the Guild…" opens the plaza where members publish patterns; "Publish to plaza…" shares one. Patterns marked "Official" in the plaza include tutorials. A pattern that carries a recording can be replayed step by step. On patterns marked as lessons a "Start the lesson" card appears: the app shows each step and waits for the person to do it themselves. For a beginner that is a good first hour; the screen tour shown on first sign-in ends by offering one (Settings › Display › "Show the screen tour" brings the tour back).

**Recording.** A published pattern can carry a recording of how it was drawn; the Recording panel appears with it and plays it back at an adjustable speed. Everyone can replay; making recordings is limited to some accounts.

## 7. Recipes

Sizes below are examples. Ask for the real ones.

### A. A flat sleeve or simple case (two layers sewn round three sides, open at the top)
The app gives no rule for ease: the person decides it from the leather and the fit they want. A common start is the item's size plus 2 to 4 mm of room, plus the distance from the stitch line to the edge (often 3 mm) on each sewn side. An open side needs no stitch allowance. "Repository" (File) has life-size cards and other items to lay on the drawing and check the fit.
1. Pick line type 1. Rectangle: type Width and Height, click a corner, click toward the opposite corner.
2. Chamfer › "Round (R)", for example 5 mm: click the two bottom corners (leave the mouth corners square).
3. Pick line type 4. Offset, 3 mm: point inside the outline, check the preview, click. This is the stitch line, all the way round.
4. The mouth is not sewn: Trim, and click the stitch line along the top. That whole segment goes, leaving a U that ends 3 mm below the mouth edge on each side.
5. If the status bar shows ⚠ with a count, click it, then press "Repair whole drawing" in the bar that appears.
6. Stitch: Diamond, pitch 4 mm, "Smart corners". Click one end of the U, move to the other end, read the hole count and actual pitch in the preview, click. Use "Auto pitch" for a pattern that will be marked hole by hole or cut by machine; "Fixed pitch" when the person will walk a real iron of that pitch and wants the plan to match it.
7. Select everything (drag a box around it, or Command + A), copy and paste, and click beside the first piece to drop the second layer. Both layers then carry the same holes.
8. Leather Simulator to see it, File › "Save to cloud", then File › Print at 100%.

To start or stop the sewing somewhere other than the end of the stitch line (for example 10 mm below the mouth), place a Distance mark on the stitch line there and click the mark's crossing as the start.

### B. A piece with a curved edge
Draw the straight parts with Line, then join them with a Bezier from end point to end point. Double-click each control point so the curve leaves the straight lines smoothly. Offset the whole chain for the stitch line; the offset follows the curve.

### C. Two edges that sew together but differ in shape (a gusset to a body)
Both edges need the same number of holes. First compare the two stitch-line lengths (select each chain and read the total length in the status bar): if they differ by more than a few percent, fix the pattern, not the holes. Then stitch one edge and read its hole count in the preview, and stitch the other with "Hole count" set to the same number. Where particular points must meet (a corner of the body and a corner of the gusset), stitch each stretch between those points separately, with the same count on both.

### D. A symmetric piece
Draw half, draw the axis as an auxiliary line (line type 6), select the half, press "Mirror Copy" in the Select tool's top bar, click the axis line. Then delete the axis, or leave it on line type 6 and leave that line type out when exporting.

### E. Copying an existing paper pattern or a leather part
Scan or photograph it flat with a ruler in view. Tracing › Load image, "2-point calibration" on the ruler, then either draw over it or use "Trace". Run the drawing check on the result.

### F. A strap or belt
Rectangle for the strap, Chamfer or the tangent tool for the tip, Circle for holes. To space them: draw the strap's centre line on line type 6, use Distance with the pitch (say 25 mm) and "Continuous mode" along it (one click per mark), and place each circle on the red dot where a mark crosses the centre line. Or Centerline: for 5 holes 25 mm apart, click the two ends of a 100 mm span with "Divisions" 4 and "Include start and end" on, Offset for the stitch line, Stitch.

Mirror and scale before stitching where you can: a hole lying exactly on the mirror axis is doubled, and scaling a stitched pattern changes its pitch (delete the holes and stitch again).

### G. Evenly spaced notches along a curved edge
Notch makes one V at a time, so first mark the places. Pick line type 6. Centerline with "Arc-length spacing" on and "Include start and end" off; "Divisions" is the number of notches plus one (6 for five notches). Click one end of the edge, then the other: the marks cross the edge at even distances along it. Then Notch: for each mark, click the edge on the red dot where the mark crosses it, check the side, click again. Delete the marks afterwards. The marks must be on a different line type from the edge, or a notch's legs may stop at a mark.

### Bonus Features (right panel)
Wizards that draw a whole pattern from measurements: "Watch band…", "Barrel case…", "Glove pattern…", "Dice cup…". Also "Stamp maker…" (the STL dialog in Stamp mode), "Leather Dye Color Simulator", "3D print (STL)" and "AI connection (MCP)…". Send the person there when what they want matches one of these.

## 8. What the app does not do

- No 3D modelling of the finished item and no automatic unfolding of a 3D shape into a flat pattern (the wizards in Bonus Features are the exceptions, each for one kind of item; the barrel case has a 3D view).
- No automatic nesting of parts on a hide and no leather yield calculation. Nearest: arrange the parts by hand (drag, rotate with ] and [, flip); "Draw Boundary" (File) frames them with a rectangle to read the overall size.
- No drawing constraints or parametric dimensions: changing a dimension's label does not move the shape.
- No free-hand brush drawing and no photo editing.
- No direct connection to a cutting machine: it exports files (SVG, DXF, PDF) that the machine's own software reads. No kerf compensation of its own (Offset can draw a compensated outline by hand).
- No library of ready-made product templates inside the app. Nearest: patterns other members published in the Guild plaza, and the wizards in Bonus Features.
- Not a general illustration program: no gradients, effects or image fills other than the leather simulator.

If the person needs one of these, say so plainly and suggest the nearest thing the app does.

## 9. When an AI is connected to the tab (MCP)

The person can let an AI draw in their open tab: Settings › AI (or Bonus Features › "AI connection (MCP)…"), turn on "Let an AI drive this tab", and add the connector URL shown there to the AI app. Instructions for people: https://cad.coffee-craft.net/ai.html

If you are that AI: call `lcad_guide` first; it holds the rules for drawing. When the person asks how to do something rather than asking you to do it, explain the steps from this guide and let them click. Offer to demonstrate in their tab, and do so only when they say yes. Everything you draw should use the same operations in the same order as section 7, so the person can repeat it by hand.

## 10. Labels in English and Japanese

<!-- gen:labels (written by tools/docs/ai_guide.mjs from js/i18n.js; do not edit by hand) -->
Labels this guide quotes, outside the tool names of section 3. The line types are called 線種 in Japanese.

| Where | English UI | Japanese UI |
|---|---|---|
| Right panel | Line Style | 線種パレット |
| Right panel | Layers | レイヤー |
| Right panel | Recording | 操作記録 |
| Right panel | File | ファイル |
| Right panel | View | 表示 |
| Right panel | Bonus Features | おまけ機能 |
| File | New | 新規 |
| File | Print | 印刷 |
| File | Open from cloud | クラウドから開く |
| File | Save to cloud | クラウドに保存 |
| File | Save to cloud as… | クラウドに名前付き保存 |
| File | Browse the Guild… | ギルドで探す… |
| File | Publish to plaza… | 広場に公開… |
| File | Open file (.lcad) | ファイルを開く (.lcad) |
| File | Save to file (.lcad) | ファイルに保存 (.lcad) |
| File | Repository | リポジトリ |
| File | Draw Boundary | 外枠を作成 |
| Drawing tools | Length | 長さ |
| Drawing tools | Angle | 角度 |
| Drawing tools | Horiz | 水平 |
| Drawing tools | Vert | 垂直 |
| Drawing tools | Width | 幅 |
| Drawing tools | Height | 高さ |
| Drawing tools | Radius | 半径 |
| Chamfer | Round (R) | R面取り |
| Chamfer | Straight (C) | C面取り |
| Chamfer | Distance (mm) | 距離(mm) |
| Offset | Distance (mm) | 距離(mm) |
| Stitch | Type | タイプ |
| Stitch | Diamond | 菱目 |
| Stitch | European | ヨーロッパ目 |
| Stitch | Round | 丸目 |
| Stitch | Flat | 平目 |
| Stitch | Reverse | 逆目 |
| Stitch | Pitch | ピッチ |
| Stitch | Auto pitch | 自動ピッチ |
| Stitch | Fixed pitch | 固定ピッチ |
| Stitch | Hole count | 穴の数 |
| Stitch | Leftover | 余り |
| Stitch | Far end | 終端へ |
| Stitch | Both ends | 両端へ均等 |
| Stitch | A few gaps | 数箇所で調整 |
| Stitch | Mode | モード |
| Stitch | Smart corners | スマートコーナー |
| Stitch | Even | 均等 |
| Stitch | Manual (iron) | 手動（目打ち） |
| Stitch | Stitching | ステッチ |
| Stitch | Delete stitch holes | 縫い穴を削除 |
| Stitch | Thread color & size… | 糸の色・太さ… |
| Distance | Mark at N mm from click | クリック位置から N mmの場所をマーク |
| Distance | Straight dist | 直線距離 |
| Distance | Path dist | 道のり距離 |
| Distance | Continuous mode | 連続してマークする |
| Distance | Also mark origin | 起点もマークする |
| Centerline | Divisions | 分割数 |
| Centerline | Line length (mm) | ライン長(mm) |
| Centerline | Include start and end | 開始点と終了点も線を作成 |
| Centerline | Arc-length spacing | 道のり距離で分割 |
| Centerline | Spacing | ピッチの測り方 |
| Centerline | Straight-line | 直線距離 |
| Centerline | Along the path | 道のり |
| Notch | Depth | 深さ |
| Notch | Angle | 角度 |
| Notch | Opening | 口の幅 |
| Notch | Square to the edge | 線に直角 |
| Notch | Cut the opening | 口を切り開く |
| Select: top bar | Copy | コピー |
| Select: top bar | Paste | 貼り付け |
| Select: top bar | Mirror Copy | 線対称コピーを作成 |
| Select: top bar | Flip H | 左右反転 |
| Select: top bar | Flip V | 上下反転 |
| Select: top bar | Group | グループ化 |
| Select: top bar | Lock | ロック |
| Select: top bar | Fit All | 全体を表示 |
| Select: right-click menu | Apply leather… | 革を貼る… |
| Drawing check | Drawing check | 検図 |
| Drawing check | Next warning | 次の警告へ |
| Drawing check | Fix this warning | この警告を直す |
| Drawing check | Repair whole drawing | 図面全体を直す |
| Leather Simulator | Select leather / filled shapes | 革・塗り図形を選択 |
| Leather Simulator | Place leather | 革を置く |
| Leather Simulator | Fill with a solid color | 単色で塗る |
| Leather Simulator | Erase leather / filled shapes | 革・塗り図形を消す |
| Leather Simulator | Walls | 壁にする線種 |
| Tracing | Load image | 画像を読み込む |
| Tracing | Clear image | 画像を消去 |
| Tracing | 2-point calibration | 2点校正 |
| Tracing | Trace | 線分抽出 |
| Tracing | Paper pattern | 型紙トレース |
| Tracing | Leather part scan | 革パーツスキャン |
| Print | Actual size (100%) | 等倍 (100%) |
| Print | Tile pages | タイル配置 |
| Print | Auto layout | 自動配置 |
| Print | Corner check ruler | コーナーの検証定規 |
| Print | Calibration... | キャリブレーション... |
| Export | Export | エクスポート |
| Export | Copy | コピー |
| Export | Output actual shape | そのままの形状で出力 |
| Export | Round (diameter) | 丸 (径指定) |
| Export | As lines | 線として出力 |
| Export | Text as outlines | 文字を輪郭線にする |
| Bonus Features | Watch band… | 時計バンド… |
| Bonus Features | Barrel case… | 筒型ケース… |
| Bonus Features | Glove pattern… | 手袋型紙… |
| Bonus Features | Dice cup… | ダイスカップ… |
| Bonus Features | Stamp maker… | 刻印作成… |
| Bonus Features | Leather Dye Color Simulator | 革染料カラーシミュレータ |
| Bonus Features | 3D print (STL) | 3Dプリント (STL) |
| Bonus Features | AI connection (MCP)… | AI連携（MCP）… |
| Settings | Settings | 設定 |
| Settings | Input | 操作 |
| Settings | Stitching | ステッチ |
| Settings | Display | 表示 |
| Settings | This drawing | この図面 |
| Settings | Drawing check | 検図 |
| Settings | AI | AI |
| Settings | Let an AI drive this tab | AI からの操作を受け付ける |
| Settings | Copy the guide for AI | AI 向けガイドをコピー |
| Settings | Show the screen tour | 画面ツアーを見る |
| Settings | Show Grid | グリッド表示 |
| Settings | Snap | スナップ |
| Settings | Snap Spacing | スナップ間隔 |
| Lessons | Official | 公式 |
| Lessons | Start the lesson ▶ | 講習を開始 ▶ |
<!-- /gen:labels -->

## 11. Change log

Version numbers: the first number changes when the guide is reorganised, the second when a feature or section is added, the third for corrections.

- 1.1.38 (2026-12-29): a connected AI can read the drawing's memo (`lcad_read_memo`); until now it could only add notes to it.
- 1.1.37 (2026-12-27): the Japanese label of "Back to front side" is now 順目に戻す (was 表目に戻す).
- 1.1.36 (2026-12-27): "Reverse blade" and "Back to front side" moved into the "Stitching" submenu of the right-click menu.
- 1.1.35 (2026-12-26): the measuring ruler (S) stays horizontal or vertical while Shift is held.
- 1.1.34 (2026-12-25): Gusset, back and darts: the mouth of an outline-only body can be picked in the preview.
- 1.1.33 (2026-12-25): Gusset, back and darts works on a body with no stitch line or no stitch holes.
- 1.1.32 (2026-12-25): the tool is named "Gusset, back and darts" (マチ・背・ダーツ), not Pouch builder; which gussets it makes.
- 1.1.31 (2026-12-25): the Dart tool is renamed; the id `dart` is unchanged.
- 1.1.30 (2026-12-24): Dart dialog: the group is now "Gusset and back".
- 1.1.29 (2026-12-24): Ellipse tool: two clicks (centre, then a corner of the bounding box) instead of three; Shift for a circle.
- 1.1.28 (2026-12-24): Dart: runs between darts are turned; gusset, back and flap in 3D and as patterns.
- 1.1.27 (2026-12-24): Dart dialog: number of darts, moving the darts sideways, the other view as a corner thumbnail.
- 1.1.26 (2026-12-24): Dart dialog: Backstitch and sewing direction; the 3D view shows stitching, leather and thread.
- 1.1.25 (2026-12-24): Dart opens a dialog (pattern preview, 3D estimate of the rise); a click near the stitch line is enough.
- 1.1.24 (2026-12-24): the Tuck tool is now Dart: a V cut to a point with stitch lines and facing holes beside both edges.
- 1.1.23 (2026-12-24): new Tuck tool: two matching tucks in a pouch body, drawn as a new piece beside the picked one.
- 1.1.22 (2026-12-23): the header "?" now opens Help as well: "Open Help" and "Help for <tool in hand>" above "Ask an AI". Public how-to pages for people live at /help/en/ and /help/ja/.
- 1.1.21 (2026-12-22): Dimension: clicking a circle now measures its diameter (the opposite point is taken automatically); an arc still gives a radius dimension.
- 1.1.20 (2026-12-21): Settings › Input › "Reverse the pan direction", for a two-finger scroll that moves the drawing the wrong way.
- 1.1.19 (2026-12-21): a connected AI can update the drawing it saved itself in "AI output" instead of adding a copy; the notch tool is available over the AI connection (`lcad_notch`).
- 1.1.18 (2026-12-19): Stitch shift lengths are remembered per direction (3 mm inward, 1 mm outward by default); the direction comes before the length.
- 1.1.17 (2026-12-19): Settings › Stitching › Line type of stitch lines decides the route when two picked points are joined by more than one.
- 1.1.16 (2026-12-19): stitch holes go on the layer of the line they are placed on, not the active layer.
- 1.1.15 (2026-12-17): double-clicking a line follows the chain on the active layer only.
- 1.1.14 (2026-12-17): clicking a shared end selects only shapes of the active layer; Command + Option + click adds a shape of another layer and never splits.
- 1.1.13 (2026-12-16): "Shift start" / "Shift end" can also go outward, past the clicked point.
- 1.1.12 (2026-12-16): Stitch has "Shift start" and "Shift end": the first or last hole moves in from the clicked point (1 mm to begin with), for pocket edges and other overlaps.
- 1.1.11 (2026-12-14): the butt seam stitch panel can switch a seam to zigzag and back after the holes are placed, delete both rows, and opens with the ordinary Select tool too.
- 1.1.10 (2026-12-14): the butt seam stitch picker opens from the Leather Simulator's Select tool; staggered rows show a note.
- 1.1.9 (2026-12-14): the stitch simulator shows butt-joint rows sewn across the seam (cross, alternating cross, baseball, ladder, tunnel, zigzag); clicking the seam with Select while the simulator is on opens a picker.
- 1.1.8 (2026-12-14): Stitch has a "Butt joint (both sides)" option: two facing rows of holes on either side of a seam line, spaced on the seam itself, with an optional half-pitch stagger for zigzag stitches.
- 1.1.7 (2026-12-09): Stamp mode cuts the design into the back of the block too (on by default); "STL Export" has a file name field; a note after a stamp download suggests print settings.
- 1.1.6 (2026-12-08): Bonus Features has a new entry, "Stamp maker…": it opens "3D print (STL)" in Stamp mode.
- 1.1.5 (2026-12-07): "Dice cup…" can also draw a lid.
- 1.1.4 (2026-12-07): Bonus Features has a new wizard, "Dice cup…".
- 1.1.3 (2026-12-06): the header has a "?" button, "Ask an AI".
- 1.1.2 (2026-12-06): locked shapes are now left alone by every selection command (delete button, cut, arrow keys, flip, rotate 90°, line-type change, Z).
- 1.1.1 (2026-12-06): Dimension tool: Shift + S / I / W / R toggle its four checkboxes (the bare S and R were taken by the ruler and the Rectangle tool).
- 1.1.0 (2026-12-06): split in two tiers: this core plus seven detail chapters (selecting and editing, drawing tools, finishing tools, printing and exporting, files / cloud / Guild, panels and settings, iPad). Core corrected against the source: where the Select tool's commands are (top bar, not the right-click menu), splitting with Option + click, snapping and the dots, Escape, the Line tool's angle options, Stitch (modes, blade size, stitching again), Leather Simulator walls, the drawing check being off until its ⚠ is clicked, calibration rulers, cloud versions, lessons. The Dot tool lost its Size field and redo gained Command + Y in the app the same day.
- 1.0.0 (2026-12-06): first version. Covers the app as of the 2026-12-06 release (AI connection opened to every account).
