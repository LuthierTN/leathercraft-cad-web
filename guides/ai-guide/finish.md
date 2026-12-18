# Leathercraft CAD Web — Finishing tools in detail

- Part of: How to use Leathercraft CAD Web — a guide for AI assistants (core: https://cad.coffee-craft.net/guides/ai-guide.md)
- Guide version: 1.1.18
- Last updated: 2026-12-19
- This chapter over MCP: `lcad_guide` topic `app_finish`

This chapter covers the tools that work on shapes already drawn: Chamfer, Offset, Stitch, Distance, Centerline, Trim, Notch, Tangent, Slash and spread, and the Leather Simulator with its thread preview. Read it when you coach a person through one of them click by click, or when a click that did nothing needs explaining. Key names are the Mac ones; on Windows Command = Ctrl and Option = Alt. In this chapter the balloon is the hint at the top-left of the drawing, and the top bar holds the options of the tool in hand.

## Rules shared by these tools

- Escape: Stitch, Distance, Centerline, Notch and Slash and spread first step back (the tool stays), and only an Escape with nothing in progress goes to Select. Chamfer, Offset, Trim and Tangent have no such step: one Escape drops whatever is picked and goes to Select at once. Escape pressed inside a top-bar field leaves the field and does the same in that one press.
- Command + Z while a step is in progress (a Stitch start, a Distance origin, a Notch spot, a Slash pivot) or while Offset or Tangent holds a pick only cancels that; the next one undoes the last real change.
- Apart from the Leather Simulator, none of these tools has a right-click action.
- Lengths in top-bar fields are millimetres (inches when the drawing is in inches).

## Chamfer (key X)

"Chamfer" (面取り) rounds or cuts corners. Top bar: the radio buttons "Round (R)" (R面取り) and "Straight (C)" (C面取り), and "Distance (mm)" (距離(mm)), default 5. For Round it is the radius; for Straight it is how far each side is cut back from the corner. The values are not kept after a reload; an empty or zero field counts as 5.

Four gestures, each one Undo:

| Gesture | Result |
|---|---|
| Click a corner (within 8 px of a point where two ends meet) | That corner is done at once. |
| Click one line, then a second | The two are joined by the corner piece even if they cross or do not touch; each keeps the end on the side where it was clicked and is trimmed or extended to the cut. Parallel lines: nothing, no message. |
| Drag a box from empty space | Every corner whose point is inside the box. |
| Double-click a line | Every corner of the chain it belongs to. |

- The box and the double-click accept ends up to 0.15 mm apart as a corner; a corner click needs ends that truly coincide. If clicking a corner only highlights one line, the ends are slightly apart: click the second line, or use a box.
- Works on lines, arcs, open Beziers and rectangle edges, in any mix. Circles, ellipses and closed Beziers cannot be picked.
- A radius that does not fit is reduced without a message: a single corner may use the whole side, several corners done together at most half of each side. A side used up completely disappears (an 18 × 3 slot rounded at 1.5 loses its short sides).
- The new arc or line takes the two sides' line type when they match, otherwise the active line type; it goes on the first side's layer.
- Afterwards nothing is selected and the tool stays. With the first line picked, clicking empty space drops the pick. There is no un-chamfer other than Undo.

## Offset (key O)

"Offset" (オフセット) draws a parallel copy at a set distance. The only option is "Distance (mm)", default 3, remembered. The original always stays. The result takes the **active line type** (pick it first, for example line type 4 for a stitch line) and the source shape's layer. One Undo removes the whole result. There are no both-sides, copies or delete-original options.

### Offsetting picked shapes

1. Click a shape to pick it; click it again to un-pick (no Shift). Double-click adds the whole chain joined end to end with the same line style. Dragging a box from empty space adds every shape lying entirely inside it; a box never removes.
2. Move the pointer to the side you want. A dashed magenta preview follows: for a closed outline, pointer inside shrinks and outside grows; for an open run it is the pointer's side.
3. Click **empty space** to confirm (a click on a shape would toggle that shape instead). The pick is then cleared and the tool stays.

Lines, arcs, Beziers, circles, ellipses, rectangles and repository parts can be offset; stitch holes, text, images, dimensions and leather fills cannot. A part follows its outer outline; holding Shift during the preview or the confirming click uses its bounding box. An inward offset larger than the shape gives no preview and no result, without a message.

### Inside a closed outline (no checkbox)

With **nothing picked**, rest the pointer in empty space inside an area enclosed by lines. After a moment the area is washed pale blue and its inward offset is previewed; a click applies it. There is no checkbox for this in the web app: whether anything is picked decides.

- The area is found the way the Leather Simulator finds it, so line types that are not walls there (4, 6 and 7 by default) and centerlines are ignored.
- Shapes floating inside the area (windows, holes) are left alone; only the outer outline is offset. Point inside such a window to offset the window itself.
- Inward only. No preview means: the spot is not enclosed, the distance does not fit, a narrow neck would close, or the pointer is too close to a line (a click there picks the line). No message is shown.

### Offset support lines

Select a Bezier with Select, right-click, "Show the offset support lines" (オフセットサポート線を表示). Orange ticks square to the curve show the Offset tool's distance on both sides, as a guide for drawing an offset outline by hand; "Hide the offset support lines" (オフセットサポート線を隠す) removes them. They are display only.

## Stitch (key P)

"Stitch" (ステッチ) places stitch holes along existing lines. Holes always go on line type 37, whatever line type is active, and on the layer of the line they are placed on (not the active layer), so double-clicking that line selects it together with its holes. If the same line also lies on the active layer, or the line's layer is locked, the holes go on the active layer. They are separate shapes, not attached to the line: moving the line later does not move them. All holes from one confirming click form one seam and are removed by one Undo. The selection is not used. When two picked points are joined by more than one route, the route made only of the line type set in Settings › "Stitching" (ステッチ) › "Line type of stitch lines" (ステッチラインの線種) (4 by default) is taken; otherwise the route through the fewest shapes.

### Top bar

| Control | Choices | Notes |
|---|---|---|
| "Mode" (モード) | "Even" (均等), "Smart corners" (スマートコーナー) — the default, "All junctions" (全ジャンクション), "Manual (iron)" (手動（目打ち）) | see below |
| "Type" (タイプ) | "Diamond" (菱目), "European" (ヨーロッパ目), "Round" (丸目), "Flat" (平目) | hole shape |
| "Reverse" (逆目) | checkbox | holes as seen from the back; greyed for Round and Flat |
| "Pitch" (ピッチ) | dropdown | no free typing; hidden with Hole count |
| "Auto pitch" (自動ピッチ) / "Fixed pitch" (固定ピッチ) / "Hole count" (穴の数) | radio; Auto is the default | Hole count shows a number field, 2–999, default 20 |
| "Spacing" (ピッチの測り方) | "Straight-line" (直線距離) — the default / "Along the path" (道のり) | Straight-line keeps the hole-to-hole distance equal, as a two-prong iron measures; Along the path crowds holes on curves |
| "Leftover" (余り) | "Far end" (終端へ), "Both ends" (両端へ均等), "A few gaps" (数箇所で調整) | only with Fixed pitch |
| "Up to" (調整上限) | 1–20, default 2: the largest number of places (not mm) where the spacing may be adjusted | only with Both ends / A few gaps |
| "Corner angle°" (コーナー角°) | 90–179, default 150 | only in Smart corners without Hole count |
| "Shift start" (開始位置をずらす) / "Shift end" (終了位置をずらす) | two checkboxes, off by default; ticking one shows a direction — "Inward" (内側へ), the default, or "Outward" (外側へ) — and then a length. The length is remembered per direction and per end: 3 mm inward and 1 mm outward by default, so switching the direction also switches the length | moves the first / last hole that far along the line from the first / second point clicked: into the stretch, or past the point (the line is carried on if it ends there). For a pocket edge or any step where leather overlaps, so that no hole lands on it. No effect on a closed loop. Not in Manual (iron) |
| "Butt joint (both sides)" (突き合わせ（両側に）) | checkbox, off by default | for two edges that meet without overlapping; see below. Not in Manual (iron) |
| "From the seam" (合わせ目から) | length, default 3 mm | only with Butt joint: how far each row sits from the seam |
| "Stagger one side" (片側を半ピッチずらす) | checkbox | only with Butt joint: for a zigzag stitch |

**Blade size is not here.** New holes take the type's built-in size (Diamond 0.6 × 2.2 mm leaning 32°, European 0.25 × 2.0 mm leaning 45°, Flat 0.3 × 2.0 mm, Round 1.2 mm across). To change it, select holes with Select: the top bar then shows "Iron" (目打ち), "Width" (幅) and "Length" (長さ) (or "Diameter" (直径) for round holes), "Blade angle" (刃の角度) and Reverse, and they apply to all selected holes.

The pitch list comes from Settings › "Stitching" (ステッチ) › "Stitch pitch choices" (縫い穴のピッチの候補). By default it holds 2, 2.5, 3, 1/8in, 3.38, 3.5, 3.85, 5/32in, 4, 4.5, 5, 5.5, 6, 8 and 10. Inch irons keep their label and exact size in a millimetre drawing; entries can be added (0.5–20 mm) or removed there. Mode, type, pitch and the other bar settings go back to their defaults on reload.

### Pitch rules

- Auto pitch: each section is divided into a whole number of stitches, so 4.00 may come out as 3.96 or 4.02. Nothing is left over.
- Fixed pitch: the pitch is exact, and Leftover says where the remainder goes. Far end: holes march from the first click and the last stitch is short (in Smart corners every corner along the run still gets its hole, so the stitch before each corner can be short too, not only the last one) (the end still gets a hole unless the last hole is within half a pitch of it; in Even mode with Straight-line spacing the far end gets no hole). Both ends: the row is inset by the same margin at each end, so no hole sits on the end points. A few gaps: both ends get a hole and the difference is hidden in at most "Up to" gaps, chosen on bends. A closed loop, or a section between two corners, has no free end, so Both ends behaves like A few gaps there.
- Hole count: exactly that many holes spread evenly over the whole path (an open run counts both ends). **It bypasses the Mode**: corners get no special treatment. Use it to give two edges that are sewn together the same number of holes.

### Modes

- Smart corners: a joint sharper than Corner angle gets a hole exactly on it, and each stretch between corners is spaced on its own. A rounded corner between two straight lines gets one hole at its middle.
- All junctions: every joint between two shapes on the path gets a hole, and each shape is divided on its own.
- Even: the path is spaced as one length; corners are ignored.

### Placing holes

Open run: click the start, move to the end, click.

1. The start must be a point the tool offers (within 14 px): a free end, a joint between two shapes, a crossing, or an existing stitch hole that lies on a line. It is ringed and named in the balloon. A Distance mark crossing the line makes such a point where there is none.
2. Hover the end point. Only then does the preview appear (orange holes, yellow on a dark background; the hole count and real pitch in the balloon). Click while it shows. The run starts from the first click.
3. If two routes join the points, the one with fewer shapes is taken; there is no way to choose the other except stitching in two stretches. No preview means no route: check for gaps.

Closed loop: hover the **middle of a segment** of a closed outline (a closed chain, circle, ellipse, rectangle or closed Bezier), away from any end or crossing. The full preview shows; one click places it. Near a snap point the click starts an open run instead. A loop with a gap or a branch gives no preview.

Escape after the first click cancels the start; clicking empty space with no preview does the same.

### Butt joint (two facing rows)

For a seam where two edges meet without overlapping (the seam of a tube, inlaid panels; sewn with a cross, baseball or zigzag stitch), tick "Butt joint (both sides)" (突き合わせ（両側に）). The line picked is then the middle of the seam, not a stitch line: no hole goes on it. The pitch is laid out along it as usual (every pitch option applies), and each point is carried square to the seam onto both sides, "From the seam" (合わせ目から) away. The two rows therefore always have the same number of holes and face each other; on a curve the outer row comes out wider spaced than the inner one, which is what looks right when sewn. Spacing the two stitch lines separately would let the rows drift apart on a curve.

- "Stagger one side" (片側を半ピッチずらす) moves one row half a pitch on, between the holes facing it, for a zigzag stitch. On an open seam that row has one hole fewer.
- The seam line can be any line type; draw it where the two edges meet. Offsetting it by the same distance on both sides gives the stitch lines if they are wanted on paper.
- One Undo removes both rows.
- With the stitch simulator on, these two rows are shown sewn across the seam, as a cross stitch to begin with, with the thread doubled on the first and last row (the backstitch). To change it, open the Leather Simulator, take its "Select" tool (the first button of the simulator's toolbar) and click the seam: a small panel "Butt seam stitch" (突き合わせの縫い方) appears by the pointer with a picture of each choice: "Cross" (クロス), "Cross (alternating)" (クロス（1 つ飛び）), "Baseball" (ベースボール), "Ladder" (平行), "Tunnel (nothing on the inside)" (すくい縫い（裏に出ない）), and a checkbox "Reverse the sewing direction" (縫う向きを逆にする). The panel also has "Zigzag" (ジグザグ), which moves one row half a pitch on (and choosing another stitch moves it back to face the other row), and a button "Delete the stitches" (ステッチを削除), which removes both rows at once. The same panel opens outside the simulator: with the ordinary Select tool, click between the two rows (on the seam line is fine, not on a hole). Only the front is shown.

### Stitching again, editing, deleting

- Stitching a run again does not double holes: any position with a hole already within half the pitch (same layer) is skipped, and the balloon reports the count placed and skipped. So repeating with the same settings places nothing, and a different pitch gives a mixed row. To redo a run, delete its holes first.
- Delete: select the line (or the holes) with Select, right-click, "Stitching" › "Delete stitch holes ({n})" (縫い穴を削除 ({n}穴)). It removes the selected holes and the holes sitting on the selected shapes.
- Check the result: same submenu, "Show the pitch of the selected stitch lines" (選択したステッチラインのピッチを表示); "Hide the pitch labels" (ピッチ表示を消す) clears it.
- There is no command in the interface to link separate hole groups into one seam; holes placed in one go are one seam.

### Manual (iron)

This mode punches like a real pricking iron: a straight row of a set number of teeth at an exact pitch. The bar shows Mode, Type, Reverse, "Blades" (刃の本数), 1–20 and 4 at first, with a ▾ button listing the counts kept for that iron type (its last line "Edit…" (編集…) opens Settings › Stitching › "Iron blade counts" (目打ちの刃の本数)), and Pitch.

1. Click the start: an existing hole, an end or crossing, a point on a line, or empty space.
2. Move the pointer to aim. On a line the first tooth sits on the start and the second on the line one pitch on; the row is straight, so on a curve the later teeth leave the line and are drawn red.
3. Click to punch. With teeth off the line the app asks for confirmation first.

Started on an existing hole, the first tooth goes into it, so blades − 1 new holes are made. Positions that already have a hole are left out. After a strike the last hole is ringed green: click it (or any existing hole) to carry on.

## Distance (key M)

"Distance" (距離目印) puts a short mark line across a path at a set distance from a point. Top bar: "Straight dist" (直線距離), the default, or "Path dist" (道のり距離); the field inside the sentence "Mark at {v} mm from click" (クリック位置から {v} mmの場所をマーク), where {v} is the field, default 3; "Mark length" (目印線長), default 3; "Also mark origin" (起点もマークする); "Continuous mode" (連続してマークする).

1. Click the origin: an end point or a red or blue dot, within 6 px. A click anywhere else does nothing.
2. Move the pointer along the path in the direction wanted. A dashed magenta mark shows where it will land. The path continues through shapes joined end to end (lines, arcs, Beziers).
3. Click. One line is added, square to the path, in the active line type and layer. The host line is not cut.

Straight dist measures the straight-line distance from the origin; Path dist measures along the path. No preview (the path is shorter than the distance) means the click does nothing. With Continuous mode the mark just made becomes the new origin, and **each further mark still needs its own click**; Escape ends it. Escape after the origin click cancels the origin. Marks are what give Stitch a start point in the middle of a line.

## Centerline (key C)

"Centerline" (センターライン) draws short lines square to the span between two clicked points, at its division points. Top bar: "Line length (mm)" (ライン長(mm)), default 10; "Divisions" (分割数), default 2 (one line at the middle); "Include start and end" (開始点と終了点も線を作成); "Arc-length spacing" (道のり距離で分割); and a dropdown "Spacing" (ピッチの測り方) with "Straight-line" (直線距離), the default, and "Along the path" (道のり), which matters only with Arc-length spacing.

Click the first point, click the second (or press, drag, release). The lines take the active line type and layer, are one Undo, and nothing is selected. With Arc-length spacing both clicks must be on the same line, arc or Bezier, or on shapes joined end to end; the divisions then follow the path. If they are not, the tool quietly falls back to the straight span. Divisions 1 without the end option makes nothing.

## Trim (type !) and the Z key

"Trim" (トリミング) has no options. Hover a shape: the stretch that will go turns red, from the nearest cut point on each side of the pointer. Cut points are the red and blue dots on the shape and its own ends. Click to remove it; each click is one Undo.

- A line with no crossings is removed whole. What remains on each side stays one piece.
- A circle with crossings becomes an arc; a rectangle becomes separate lines; a Bezier made of several segments, an ellipse, text and stitch holes cannot be trimmed. The topmost shape under the pointer is taken, so a stitch hole sitting on the line blocks a click at that exact spot: click beside it.

Z is a separate shortcut, not part of the Trim tool: select exactly two shapes (lines, arcs, a circle) and press Z. Each is extended to, or cut at, their intersection. Z is off inside the Leather Simulator.

## Notch (no key)

"Notch" (カマ入れ) cuts a V into an edge. It is its own button in the left toolbar, next to Trim.

| Option | Default | Meaning |
|---|---|---|
| "Depth" (深さ) | 2 mm | from the edge to the tip of the V |
| "Angle" (角度) | 45° | opening of the V, 5°–150° |
| "Square to the edge" (線に直角) | on | off: the tip points at the pointer |
| "Cut the opening" (口を切り開く) | on | off: the edge between the two legs is kept |

All four are remembered.

1. Click on the edge where the notch goes (the click snaps to ends, midpoints and red dots, so a mark drawn across the edge on another line type fixes the place exactly). Lines, arcs, circles, Beziers, rectangles and ellipses can be notched; hidden line types and locked shapes cannot. A click off any line shows "Click on a line" (線の上をクリックしてください).
2. The preview appears at once: the V in light blue, the stretch of edge that will go in red. The side is chosen automatically, into the leather: inside an outer outline, outside a window. The balloon shows depth, angle and "Opening" (口の幅), the width between the legs.
3. To cut into the other side, move the pointer clearly off the edge onto that side; the V follows it. Then click to cut. The tool stays for the next notch.

- The legs stop at the first shape of the **same line type as the edge**, so a stitch line just inside does not stop them. The V is drawn in the edge's line type and layer.
- If a leg cannot reach the edge, nothing is made and the balloon says "With this depth and angle the V does not reach the edge" (この深さ・角度では、V 字の線が元の線に届きません): reduce the depth or widen the angle.
- Escape after the first click lets you pick the spot again; one Undo removes one notch.
- One notch per pair of clicks. There is no option for a row of evenly spaced notches: mark the places first (Centerline with "Arc-length spacing", "Divisions" = notches + 1, on an auxiliary line type), then notch at each red dot.
- Limits: on an ellipse or a multi-segment Bezier the opening is not cut (only the two legs are added); stitch holes and marks inside the V stay; a notched circle becomes an arc and a rectangle becomes lines.

## Tangent (no key)

"Tangent" (共通接円／接線) adds a circle or line tangent to shapes you pick. It **never trims or joins the picked shapes**; for a rounded corner use Chamfer. It can also be reached from the Circle tool's checkbox "Common tangent circle / line mode" (共通接円／共通接線モード); unticking that box in the Tangent bar returns to Circle.

Options (remembered): "Tangent circle" (共通接円) or "Common tangent line" (共通接線); and for a tangent circle "Both" (両方) / "Inscribed" (内接円) / "Circumscribed" (外接円), "Arc mode" (円弧モード), which keeps only the arc between the touch points, and "Line symmetry" (線対称), which adds the mirror image. Those are greyed unless both picks are circles or arcs. Last comes "Fixed radius" (半径固定) with a length field.

1. Click two shapes: only lines, circles and arcs can be picked. Clicking a picked shape again un-picks it.
2. Move the pointer: candidates are shown and the nearest is highlighted. Without Fixed radius the circle passes through the pointer, so the pointer sets its size.
3. Click to confirm. A plain click on a third, un-picked line, circle or arc adds it instead, giving the circle tangent to all three. Command + click or Shift + click always changes the pick.

Common tangent line needs two circles or arcs. The result takes the active line type and layer, is one Undo, and is left selected. Two straight edges give a full circle, to be trimmed by hand.

## Slash and spread (no key)

"Slash and spread" (切り開き) opens or closes a piece about a pivot, as when a paper pattern is cut and spread.

1. Click the pivot: a stitch hole or a circle of radius 5 mm or less inside a closed outline. With "Pivot on holes and circles only" (支点は丸・縫い穴に限る) unticked (it is on by default), any point will do.
2. Move the pointer to aim the cut (from the pivot towards the pointer) and click. The aim snaps to the 1/4, 1/2 and 3/4 points of the edge it leaves through (small diamonds), not to the grid.
3. Type "Edge length" (輪郭の長さ), 5 at first and negative to close, or "Angle" (up to ±60°); each field follows the other. The preview shows the reshaped outline.
4. Click the drawing or press Enter to apply.

Both sides turn about the pivot by half the angle each, and the crossed edge is stretched smoothly. With a stitch hole as pivot the pitch to its neighbours is kept. After the pivot is picked, "Line types" (線種) checkboxes appear: an unticked line type is left out and its shapes inside that piece are **deleted** on apply. A piece drawn over another that also exists separately is reshaped with it (traced in light blue). Escape steps back: amount, aim, pivot, then Select. "Start over" (やり直す) drops the pivot. One Undo takes back the whole cut; the amount is kept for the next one.

## Leather Simulator (no key)

Holding "Leather Simulator" (革シミュレーター) turns the leather and thread preview on; leaving the tool turns it off (shapes marked always-on stay visible). The top bar is empty. Lines cannot be selected or edited in this mode; only fills and stitch holes can. F2, F8, F9, F10 and Z do nothing here. Escape first deselects (a fill just placed is selected), then leaves to Select.

### Floating toolbar (top centre of the drawing; drag the grip to move it)

| Button | Click does |
|---|---|
| "Select leather / filled shapes" (革・塗り図形を選択) | selects a fill or a stitch hole; drag moves a fill; Delete, copy and paste work |
| "Place leather" (革を置く) — chosen on entry | inside an area enclosed by lines: puts the chosen leather there. On a fill with another leather: swaps it. On the same leather: selects it |
| "Fill with a solid color" (単色で塗る) | fills the area with the active line type's colour; on a leather fill, replaces the leather |
| "Erase leather / filled shapes" (革・塗り図形を消す) | deletes the fill under the click; the lines stay |
| "Hide lines on leather" (革画像の線を隠す) — on by default | hides lines lying on leather |
| "Hide text" (文字を隠す) | hides text |
| "Walls" (壁にする線種) | opens a list of line types; click one to switch it between wall and pass-through |

- Shift + click with Place leather or the solid fill adds that area as a hole in the fill made last. Shapes floating inside an area become holes by themselves.
- Walls: line types 4, 6 and 7 are **not** walls by default, so leather runs across stitch lines and auxiliary lines; fold lines and stitch holes never count. The same setting is in Settings › "Display" (表示).
- "This spot is not enclosed by lines (a gap wider than 0.05 mm somewhere?)" (ここは線で囲まれていません（隙間が 0.05mm を超えている所があるかもしれません）) means the outline has a gap: see the drawing check below.
- Eyedropper: there is no button. With the Select button, selecting one fill makes its leather the chosen one (or its line type active, for a solid fill).
- While Place, Solid or Erase is in hand, clicking a line type only chooses the next colour; it does not restyle what is selected.

### Leather list

The leathers are in a separate panel at the right edge of the drawing, titled "Leather simulator" (革シミュレータ): a shop dropdown, a brand dropdown, the leather images, and the button "Remove leather" (革を剥がす), which strips the leather from the selected fills but keeps the fill. Clicking a leather makes it the next one placed; with the Select button in hand it also re-covers the selected fills.

### Right-click on a fill

The "Leather Simulator" submenu offers "Always show leather (with lines)" (常に革シミュレータON（線あり）), "Always show leather (without lines)" (常に革シミュレータON（線なし）), "Stop always showing leather" (常時ONを解除), "Rotate 90° clockwise" (時計回りに 90° 回転), "Flip leather image horizontally" (革画像を左右反転) and "Flip leather image vertically" (革画像を上下反転). Flipping mirrors the leather image inside the shape; the shape does not move. There is no free rotation of the image, and rotating or flipping the shape does not turn the leather.

### Thread

Thread is drawn over the stitch holes while the simulator is on. To change it: select stitch holes, right-click, "Thread color & size…" (糸の色・太さ…); or, in the simulator, the "Change thread…" (糸を変更…) button at the bottom right of the drawing area, which takes the selected holes or, with none selected, every hole. The dialog offers "Whole seam ({n} holes)" (縫い目全体（{n}穴）) or "Selected holes only ({n})" (選択した穴のみ（{n}穴）), a "Thread" (糸) list of catalogue series or "Manual (no catalog)" (手動（カタログ未使用）) with a colour and a size (presets from 0.35 to 0.75 mm, or a custom 0.1–3 mm), "Save as default thread style" (既定の糸スタイルとして保存) and "Apply" (適用).

## Why joined ends matter: the drawing check

These tools treat two ends as joined only when they nearly coincide: Stitch, Chamfer's box and double-click, and Offset's chain pick accept 0.15 mm, and the Leather Simulator and the inside-outline offset need gaps of 0.05 mm or less. A gap too small to see is the usual reason a stitch run stops short, a loop will not preview, or leather will not pour.

The "Drawing check" (検図) rings such flaws. Its bar appears at the top of the drawing while warnings are shown, and the status bar shows the count. The kinds that matter here are "Gap" (隙間) for ends that look joined but are apart, "T-junction" (T字) for an end that stops short of or pokes past another line and "Overlap" (重なり) for a line that overshoots a corner. "Fix this warning" (この警告を直す) repairs the selected one; "Repair whole drawing" (図面全体を直す) solves them all in one Undo. Run it before stitching and before placing leather.
