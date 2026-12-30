# Leathercraft CAD Web — Selecting and editing

- Part of: How to use Leathercraft CAD Web — a guide for AI assistants (core: https://cad.coffee-craft.net/guides/ai-guide.md)
- Guide version: 1.1.38
- Last updated: 2026-12-29
- This chapter over MCP: `lcad_guide` topic `app_select`

Everything a person does with the "Select" (選択) tool (key A) and with a selection: picking shapes, moving, dragging ends and Bezier handles, splitting, scaling and rotating, the size palette, the top-bar buttons, the right-click menu, copy and paste, mirror, groups, locks, layers and the keys. Read it when a person asks "how do I change / move / cut / copy this". Keys use Mac names: on Windows Command = Ctrl and Option = Alt.

## 1. Selecting

| Action | Result |
|---|---|
| Click a shape | Selects it alone. A rectangle is four lines; each is picked separately. |
| Click where two or more shapes share an end | Selects all shapes of the active layer ending there (Option + click: of every layer). |
| Shift + click, or Command + click | Adds the shape. On an already selected shape: Command + click removes it at once; Shift + click removes it when the button is released without dragging. |
| Drag from empty space | Box selection. Only shapes that lie completely inside the box are taken, whichever way the box is dragged. With Shift or Command held the box adds to the selection. |
| Double-click a line, arc or Bezier | Selects the whole chain joined to it end to end (through blue dots only, and only shapes with the same colour, width and dash), plus the stitch holes sitting on that chain. Lines and holes of other layers are left out, unless layer ignore mode is on. It does not continue through a crossing or a T-junction. With Shift or Command held the chain is added. |
| Double-click a circle or other shape | Selects just that shape and the holes on it. |
| Double-click a text / a dimension | Edits the text in place / asks for the dimension's label (empty = measured value again). |
| Option + click | Prefers a stitch hole over the line it sits on (a plain click prefers the line). Not on a selected shape: there it splits, see section 4. |
| Click empty space, or Escape | Deselects. |
| Command + A | Everything on the active layer; pressed again, all layers. Hidden or locked layers and hidden line types are left out. |

Things to know:

- The first click only selects. To drag a shape, press on it a second time.
- A press on empty space inside the bounding box of the current selection starts a move, not a box and not a deselect. Press Escape first to start over there.
- Selecting any member of a group selects the whole group.
- Not selectable: shapes on a hidden or locked layer, shapes of a hidden line type, the tracing image (double-click it to switch to the Tracing tool).
- Escape in Select deselects. If Select was reached by pressing Escape in another tool, that press also goes back to that tool.
- The hint line shows the count and, for one shape, its type; the status bar shows the line type and the length (the total length for several lines).
- On iPad the top-bar button "Multi-Select OFF" (複数選択 OFF) switches to "Multi-Select ON" (複数選択 ON): every tap then adds, and a "MENU" chip (fixed text) beside the selection opens the right-click menu.

### Red and blue dots

A red dot marks a crossing or a T-junction; a blue dot marks ends joined end to end, or a tangent touch. In Select they are hidden until something is selected, and I shows or hides them. While a shape or an end is dragged they are always drawn, and the red dots that existed when the button went down stay as snap targets until release.

## 2. Moving

Press on a selected shape and drag (nothing moves for the first 5 screen pixels). The ends of the grabbed line, arc or Bezier snap to points of other shapes (end points, crossings and the like); blue rings mark the ends being tried.

- Shift held: the move is only horizontal or only vertical, whichever is larger, and snapping is off.
- Command held: snapping is off.
- Arrow keys (Select tool only): nudge by the snap spacing; with Shift, 0.1 mm. Each press is one Undo step.
- Dragging does not stretch neighbours: lines joined to the moved shape stay behind unless they are selected too.

## 3. Dragging ends and control points

Select the shape first, then press on its end (within 8 screen pixels).

**Line end.** The end follows the cursor and snaps as when drawing; a green guide appears at horizontal, vertical and at angles relative to a joined shape. Shift keeps the line's original angle (only the length changes). Command turns guides and snapping off. Near its starting place the end snaps back to it. Ends of other shapes at the same point move along only if those shapes are selected too; otherwise the joint opens.

**Arc end.** The end slides round its own circle: centre and radius stay, only the sweep changes. The angle settles on whole degrees and multiples of 5° when close; Shift or Command stops that. Selected lines and Beziers ending there follow.

**Bezier.** A selected Bezier shows its two end points and two control points.

| Drag | Result |
|---|---|
| End point | The end and its control point move together. Shift leaves the control point where it was. |
| Control point | Only that point. With no key it snaps onto the extension of the line, arc or Bezier joined at that end. |
| Control point + Shift | Keeps the handle's direction, changes its length. |
| Control point + Command + Shift | Symmetric: the neighbouring Bezier's handle at the shared end mirrors this one. If the neighbour is a line or arc, the handle is held on its tangent. |
| Control point + Command + Shift + Option | Parallel: the neighbour's handle turns into line with this one and keeps its length. |
| Double-click a control point | Turns it onto the tangent of the neighbouring line or arc, keeping its length. |
| Right-click a control point | "Put the neighbouring handle in line (keep its length)" (隣の制御点を対角線上へ（長さは保持）), "Give the neighbouring handle the same length (keep its direction)" (隣の制御線を同じ長さに（向きは保持）), "Mirror the neighbouring handle" (隣の制御点を対称位置へ); or "No neighbouring Bézier" (隣接するベジエがありません). |

Each drag is one Undo step, including shapes that moved along. The ends of a locked shape cannot be dragged.

## 4. Splitting a shape (Option + click)

There is no separate split tool. Select the shape, then hold Option and click on it.

- **Bezier:** it is cut exactly at the clicked point into two Beziers that keep the same curve. Nothing happens within 2% of either end.
- **Line or arc:** it is cut only at a crossing with another shape, the one nearest the click and within 10 screen pixels. Click on the red dot. With no crossing there, nothing is cut.
- **Circle:** at a crossing it becomes one full-turn arc that starts and ends there; a second Option + click at another crossing then makes two arcs.
- Rectangles drawn by the Rectangle tool are already four lines. An ellipse cannot be split.

Afterwards both pieces are selected, on the same line type and layer. One Undo joins them again. To cut a line where nothing crosses it, first put a mark there with the Distance tool, or draw a short line across; then Option + click on the red dot. To remove a piece rather than split, use the Trim tool.

## 5. Scale handles, rotation ring, pivot

A selection gets a frame with 8 handles (4 corners, 4 edge midpoints).

- Corner: scales both ways. Edge handle: one direction only. Shift keeps the proportion. The opposite handle stays fixed; Command scales about the centre instead.
- If the selection contains a circle, ellipse or arc, there are no edge handles and scaling is always proportional. Edge handles also vanish on a very short side.
- Scale steps by 1%; a readout shows percent and resulting size. End points of the selection near the cursor snap onto other shapes' points.
- Rotation: press just outside a corner, where the cursor becomes a curved arrow, and drag. Steps of 1°, sticking at every 15°.
- Pivot: right-click a point › "Set as the rotate / scale pivot" (回転・拡大縮小の軸に設定). Handles, the size palette and the [ ] keys then use it until the selection changes or "Reset the pivot" (軸をリセット) is chosen. Flip and the 90° buttons always use the centre of the selection.
- Escape during a drag puts the shapes back.
- A single text: its edge handles change tracking (left, right) and line spacing (top, bottom); corners scale.

## 6. The size palette

"Shape position & size" (図形の位置・サイズ) floats at the top right of the drawing whenever something is selected, also right after drawing a shape. Its × closes it until the next selection; the top-bar button "Show the numeric size palette" (数値でサイズ変更パレットを表示) toggles it. Enter on the drawing puts the cursor in its size field.

| Field | Meaning |
|---|---|
| X, Y | Left and top of the selection's bounding box. |
| W, H | Its width and height. With "Keep aspect" (縦横比を保つ) on (default) the other one follows. |
| "Scale" (倍率) | Percent, applied once; the field returns to 100 and "Total" (累計) shows the running factor. Scaling moves stitch holes apart but does not resize them, so the pitch changes (4 mm becomes 4.2 mm at 105%): scale before stitching, or delete the holes and stitch again. |
| "Rotation" (回転) | Degrees, positive = clockwise on screen; returns to 0, with a total. |
| One line / several lines | "Length" (長さ). The end with fewer joins moves. |
| Two lines sharing an end | "Angle" (角度) between them. |
| Circle | "Diameter" (直径). |
| Arc | R and "Angle". |
| Text, dimension, stitch holes | Their own settings (font and size; dimension text options; hole type, width, length, blade angle). |

A value applies on Enter or Tab; the type-specific fields redraw the shape while typing and Escape puts the old value back. Fields accept sums such as 10+5 or 40/3. One Undo per applied value.

With two or more shapes selected the palette adds six align buttons ("Align left" (左揃え), "Align horizontal centers" (左右中央揃え), "Align right" (右揃え), "Align top" (上揃え), "Align vertical centers" (上下中央揃え), "Align bottom" (下揃え)), a base-shape button ("Click the base shape" (基準にする図形をクリック): click it, then a selected shape; the others move to it), and with three or more four distribute buttons, by centers or by gaps, horizontal and vertical. Hovering a button previews the result. While the palette is closed these buttons sit in the top bar.

With a leather or colour fill selected there is an "Order" (重なり順) row: "Bring to front" (最前面へ), forward one, backward one, "Send to back" (最背面へ).

## 7. Top-bar buttons of the Select tool

Icons only; hover for the name. Left to right: "Copy" (コピー), "Cut" (カット), "Paste" (貼り付け) | "Flip H" (左右反転), "Flip V" (上下反転), "Rotate 90° CW" (時計回りに90°回転), "Rotate 90° CCW" (反時計回りに90°回転), "Mirror Copy" (線対称コピーを作成) | "Bring to front", "Send to back" | "Group" (グループ化), "Ungroup" (グループ解除), "Merge into one line" (線を1本に結合) | "Delete" (削除), "Deselect" (選択解除), "Lock" (ロック), "Unlock" (ロック解除) | "Fit All" (全体を表示), grid on/off, loupe on/off, size palette | Multi-Select.

None of copy, paste, flip, rotate, Mirror Copy, order or Fit All is in the right-click menu.

- **Mirror Copy:** select the shapes, click the button, point at a straight line (a preview appears), click it. Copies appear on the other side; the originals stay and stay selected. Any plain line works as the axis; a selected line lying on the axis is not copied, but a stitch hole lying exactly on the axis is, leaving two holes in one place (delete one, or mirror before stitching). The mode ends by itself after the click. Escape or "ESC to cancel" (ESCでキャンセル) leaves the mode. One Undo removes the copies.
- **Flip H / Flip V** (Command + I / Command + J) flip in place.
- **Merge into one line** (K): selected lines that touch end to end in one straight line become one; arcs on the same circle too. They must share line type, layer and group, and no third line may end at the joint. A message says why when nothing merges.
- **Lock:** a locked shape stays selectable but cannot be dragged, nudged with the arrow keys, reshaped, scaled, flipped, rotated, aligned, deleted, cut, given another line type or changed by Z (trim / extend). With a mixed selection the command acts on the unlocked shapes only; "Cut" copies only what it removes. "Copy" still copies locked shapes.
- **Paste** is greyed until something was copied in this tab; Command + V works regardless.

## 8. Right-click menu

Select first, then right-click: the menu acts on the selection, not on what is under the cursor. A right-drag pans instead. With nothing selected and no drawing-check warning, no menu appears.

| Item | Appears when | Does |
|---|---|---|
| Two drawing-check items (they begin with the words Drawing check) | on a warning mark / any warning exists | Fix that warning / repair the whole drawing. |
| "Group", "Ungroup" | 2+ units / a group selected | See section 10. |
| "Merge into one line" | 2+ lines or arcs | As K. |
| "Lock", "Unlock" | any selection | The one with nothing to change is greyed. |
| "Select everything inside (current layer only)" (内包される図形をすべて選択（現レイヤーのみ）), "Select everything inside (all layers)" (内包される図形をすべて選択（全てのレイヤー）) | selection forms a closed outline | Adds every shape inside it. |
| "Set as the rotate / scale pivot", "Reset the pivot" | any selection / a pivot is set | Section 5. |
| "Rotate so this line is horizontal" (この直線が水平になるように回転), "Rotate so this line is vertical" (この直線が垂直になるように回転) | right-click was on a selected line, or exactly one line is selected | Turns the whole selection. |
| "Simplify path…" (パスを簡略化…) | 2+ joined Beziers | Panel with a "Tolerance" (許容差) slider and preview; "Apply" (適用) replaces them with fewer curves. |
| "Apply leather…" (革を貼る…) | shapes selected | Needs a closed outline; opens the leather dialog. |
| "Convert to template part (keep shapes) F10" (テンプレート部品に変換（図形を残す） F10), "Convert to template part (delete shapes) F9" (テンプレート部品に変換（図形を削除） F9) | shapes selected | Makes one object of the selection. |
| "Leather settings… (rotation/scale)" (革の設定…（回転・倍率）), "Explode template part into shapes F8" (テンプレート部品を図形に分解 F8) | a template part selected | |
| "Leather Simulator" (革シミュレーター) ▶ | leather or holes selected | Always-show options; remove, rotate, flip the leather image. |
| "Thread color & size…" (糸の色・太さ…) | stitch holes selected | Thread dialog. |
| "Box-stitch helper" (駒合わせ縫いヘルパー) ▶ | a line with holes selected | "Project the stitch holes onto the selected line" (選択した線に縫い穴を投影する) (needs a second line without holes), "Unroll the stitch holes onto a straight line" (縫い穴を直線に展開する). |
| "Convert arcs to Bézier curves" (円弧をベジエ曲線に変換) | arcs selected | |
| "Stitching" (ステッチ) ▶ | lines with holes, or holes | "Show the pitch of the selected stitch lines" (選択したステッチラインのピッチを表示); "Reverse blade" (逆目にする) and "Back to front side" (順目に戻す), for selected diamond or European holes: draw them as seen from the back / front; "Delete stitch holes" (縫い穴を削除). |
| "Show the offset support lines" (オフセットサポート線を表示) | Beziers selected | Toggle. |
| "Select this shape's line type in the palette" (選択された図形の線種をパレットで選択) | one line type in the selection | Makes it the active line type; shapes unchanged. |
| "Delete" with a count | any selection | |
| "Layer" (レイヤー) ▶, followed by the active layer's name | any selection | Section 9. |

## 9. Layers and selection

- Clicks and boxes pick only shapes on the active layer; other layers are drawn dimmed. Both are checkboxes in Settings › Display.
- A click on a shape of another layer shows a hint; double-click it to make its layer active.
- Holding Option lifts the restriction for one click or box: Option + click selects a shape of another layer, Command + Option + click adds it to the selection (and never splits a line). Command + Option + I turns layer ignore mode on and off: every layer selectable and undimmed, with a warning banner.
- Right-click › "Layer": "Move selection to the layer below" (選択図形をひとつ下のレイヤーに移動), "Duplicate selection on the layer below" (選択図形をひとつ下のレイヤーに複製), "Move selection to another layer" (選択図形を別のレイヤーに移動) ▶, "Duplicate selection to another layer" (選択図形を別のレイヤーに複製) ▶, "Move selection to a new layer" (選択図形を新しいレイヤーに移動), "Duplicate selection to a new layer" (選択図形を新しいレイヤーに複製). The two duplicate items that create a layer make it an independent layer: its shapes do not join or cross shapes of other layers.

## 10. Copy, paste, groups, line types

- **Copy / cut / paste** (Command + C, X, V) use the system clipboard, so they work between tabs and with the desktop app. The pasted shapes ride on the cursor, snapping their end points; click to drop, Escape to cancel. While they ride, the flip and 90° buttons, Command + I / J, [ ] and Command + [ ] act on them. They land on the active layer, keep their line-type numbers (holes stay on 37), get groups of their own and end up selected. One Undo removes a paste.
- **Group** (Command + G) ties the selection together; groups nest. **Ungroup** (Command + Shift + G or Command + U) removes the outer level only.
- **Line type:** keys 1 to 9 and 0 pick line types 1 to 10, and clicking a swatch in Line Style picks any; with a selection, the selected shapes change to that line type (stitch holes excepted). One Undo.
- **Z** with two selected lines trims or extends both to their crossing; in the Select tool an arc or circle may be one of the two.
- **S** starts a measuring ruler at the cursor that stretches to the pointer; started on an end point and pointed at another, it also shows the distance along the joined path. S again removes it.

## 11. Keys

| Key | Does |
|---|---|
| A | Select tool |
| Escape | Cancels a drag, Mirror Copy or paste; otherwise deselects |
| Enter | Cursor into the size palette |
| Delete, Backspace | Deletes the selection |
| Arrows / Shift + arrows | Nudge by snap spacing / 0.1 mm |
| ] [ / Shift + ] [ | Rotate 1° / 5° |
| Command + ] [ / with Shift | Scale 1% / 5% |
| Command + I / J | Flip left-right / top-bottom |
| Command + C / X / V | Copy / cut / paste |
| Command + A | Select all (active layer, then all layers) |
| Command + G / Command + Shift + G, Command + U | Group / ungroup |
| K / Z | Merge lines / trim-extend two lines |
| 1 to 9, 0 | Line type 1 to 10, also for the selection |
| S / I | Measuring ruler / red and blue dots |
| F2 | Edit the selected text |
| F8 / F9 / F10 | Explode / make template part |
| Command + Option + I | Layer ignore mode |
| Command + Z | Undo |
| Command + Shift + Z, Command + Y | Redo |

Keys do nothing while the cursor is in a text field (Escape leaves the field).

## 12. Undo and redo

Each completed action is one step: a drag, a nudge, a typed value, a split, a merge, a paste, a Mirror Copy, an align, a line-type change, a delete. The last 100 steps are kept. Selecting is not a step, and Undo does not bring the old selection back. Undo pressed during a drag or in Mirror Copy mode cancels that instead of undoing. The Undo and Redo buttons are at the top of the left toolbar.
