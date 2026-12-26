# Leathercraft CAD Web — Drawing tools in detail

- Part of: How to use Leathercraft CAD Web — a guide for AI assistants (core: https://cad.coffee-craft.net/guides/ai-guide.md)
- Guide version: 1.1.35
- Last updated: 2026-12-26
- This chapter over MCP: `lcad_guide` topic `app_draw`

This chapter covers the tools that create shapes or annotations (Dot, Line, Rectangle, Bezier, Circle, Arc, Ellipse, Text, Dimension, Tracing) and the mechanics they share: the hint balloon, typed values, snapping, the loupe, units and the grid. Read it when you have to tell a person exactly what to click, what a top-bar option does, or why a click landed somewhere unexpected. Key names are the Mac ones; on Windows, Command = Ctrl and Option = Alt.

## Shared mechanics

### The hint balloon and the top bar

- The next step is shown in a balloon at the top-left of the drawing, not in the top bar. It reads like `Line · Click the start point`; while a shape is in progress it adds "Esc to cancel" (Esc で取り消し), and a second line shows the live values (length, angle, W / H, radius, curve length). The same values follow the cursor.
- The top bar holds only the active tool's settings. A value typed there applies as it is typed; there is no Apply button.
- Number fields accept arithmetic (`100/3`, `(20+5)*2`). Length fields are shown in the drawing's unit and also accept `1 1/2`, `3/8`, and a unit suffix that overrides the drawing's unit: `12mm`, `1/2in`, `1/2"`. Hovering a length field shows the value in both units. With the pointer over a number field, the wheel or the Up / Down keys nudge it; Shift makes the step ten times larger, Option ten times smaller.
- Pitfall: Escape pressed while the cursor is in a top-bar field leaves the field and, in the same press, runs the tool's cancel logic. With nothing in progress that means the tool switches to Select. After typing a value, go straight to the drawing and click.

### Clicks, drags, Escape, Undo

- Every multi-point tool works two ways: click, then click; or press, drag, release. On a plain click the point is taken where the button is released.
- No tool chains into a polyline. After a shape is made the same tool is idle again and the new shape is left selected. To continue from the last end, click that end again; it snaps.
- While a drawing tool is idle with the new shape still selected: dragging one of its ends or handles edits it, and a drag that starts on the shape moves it instead of starting a new one. A plain click there starts a new shape. Pressing Enter opens the size palette with the keyboard already in its size field, so a line's length or a circle's diameter can be typed right after drawing.
- Escape, in order: a shape in progress is cancelled and the tool stays; pressed with nothing in progress, the tool switches to "Select" (選択) and the selection is kept; in Select it clears the selection; pressed once more it returns to the tool you came from.
- Command + Z while a shape is in progress cancels that shape; it does not undo the previous one.
- A right-click neither finishes nor cancels a shape.
- Choosing any drawing tool from the toolbar or by key clears the selection.

### Snapping

- Priority: end points, crossings, circle and arc centres, dot centres and stitch-hole centres (within 20 px) win over midpoints and quadrant points (14 px), which win over the grid.
- Dimensions are never snap targets. Shapes of a hidden line type, and shapes on hidden or locked layers, are not snapped to.
- Red dots mark crossings and T-junctions; blue dots mark ends that are joined or curves that touch. They show while a drawing tool is held and are hidden by default in Select, Text and Tracing until something is selected. The I key toggles them.
- Grid snap rounds to the finest grid tick visible at the current zoom (0.1, 0.2, 0.5, 1, 2, 5, 10 mm and so on), so zooming in makes it finer. It works only while the grid is shown; the G key shows or hides the grid and leaves shape snapping alone.
- "Snap" (スナップ) switches off all snapping, shape snapping included. It is in "Settings" (設定) on the "This drawing" (この図面) tab, and the status bar item "SNAP ON" (SNAP ON) toggles it with a click. "Snap Spacing" (スナップ間隔) on the same tab is the arrow-key nudge step in Select; the snap engine does not use it.
- Holding Command releases snapping for as long as it is held. When a green dashed guide line is pulling the cursor, a green strip at the bottom of the drawing says so; "Show the snap-release hint" (吸着解除の案内を表示) in Settings turns the strip off.
- The loupe: while placing a point, pausing the cursor near a snap point for a moment opens a magnified view around it; moving fast closes it. While it is open the grid snap is finer and the snap radius is a quarter of normal. "Show the loupe" (ルーペを表示) in Settings turns it off.

### "Go to" coordinates

The bottom bar has "Go to" (座標入力) with X and Y fields and a "Go" (確定) button. Values are in the drawing's unit and accept arithmetic. Enter in X moves to Y; Enter in Y is the same as "Go". Y grows downward unless "Invert Y axis (up = positive)" (Y軸を反転（上がプラス）) is on in Settings.

"Go" sends a click at that point to the active tool. This places a Dot or a Text exactly, and sets the first point of a Line, Rectangle, Circle, Arc, Ellipse or Bezier. It does not finish those shapes: a second "Go" only moves the preview, and the shape is completed by the next mouse click, at the mouse position. For exact sizes use the top-bar fields, or place Dots by coordinates and snap to them.

### Line type, units, grid

- A new shape takes the active line type, picked in the "Line Style" (線種パレット) panel, and goes on the active layer. Pick the line type before drawing. Dimension is the exception (it has its own line-type list).
- Units: the N key, a click on the unit in the status bar, or the mm / inch buttons in the "View" (表示) panel switch the whole drawing between mm and inch. Stored geometry does not change. In inch mode, readouts show decimals plus a fraction only when the value is an exact clean fraction.

## Dot (key D)

No top-bar options. Each click places one dot, left selected. A dot is a fixed mark 0.5 mm in radius on screen and in exports; its size cannot be set. For a small circle of a chosen size use Circle with "Radius". A dot's centre is a strong snap point, so dots work as construction marks. Escape switches to Select.

## Line (key L)

Click the start, click the end. One line results, selected.

| Option | What it does |
|---|---|
| "Length" (長さ) | Empty shows "free" (自由). A value fixes the length; the direction still follows the cursor. Always applies. |
| "Angle" (角度) | Degrees, measured from the shape the start point snapped onto. The line locks to plus or minus that angle, whichever is nearer the cursor, and the cursor label reads `∠rel`. Ignored when the start is in empty space or on the grid. |
| "Horiz" (水平) / "Vert" (垂直) | Buttons that set Angle to 0 or 90; press again to clear. So they mean along or square to the shape at the start point, not screen-horizontal or screen-vertical. |
| "Angle snap" (角度スナップ) | "Off" (なし), 5°, 15°, 30°, 45°; default 15°, remembered. With no Angle typed and the start on a shape, the line snaps within 2° to multiples of this step measured from that shape. |

How a person gets a true horizontal or vertical line:

- Soft snap, always on: when the line is within about 4° of horizontal or vertical it snaps there and a green dashed guide appears. It needs a line longer than 1 mm.
- Shift held while placing the end: 45° steps from horizontal. Shift is ignored while a typed Angle is locking onto a shape.

Other behaviour:

- A point snap (end, crossing, midpoint, centre) always beats the angle snaps.
- Near a circle or arc, the tangent points from the start are offered and the end snaps to one.
- Command releases the soft snap, the angle-step snap and the tangent snap. It does not release a typed Length or Angle.
- When several shapes meet at the start point, the one nearest the cursor is the reference for Angle.

## Rectangle (key R)

Click one corner, click the opposite corner. The result is four separate lines, all selected, made in one Undo step. There is no single rectangle shape, so each side can be picked, offset or stitched on its own.

- "Width" (幅) and "Height" (高さ): empty means free. Type one and the other follows the cursor; type both and the second click only chooses on which side of the first corner the rectangle lies.
- No Shift constraint, no draw-from-centre, no rounded corners. For a square type equal values. Round the corners afterwards with Chamfer.
- The readout shows W, H and the diagonal.

## Bezier (key B)

Four clicks: start, control point 1, control point 2, end. The balloon numbers the point being placed, from 1/4 to 4/4. The curve itself appears only while placing the fourth point; before that only straight dashed handle lines show. The result is one open cubic curve, selected.

- The top bar has one button, "Cancel (ESC)" (キャンセル (ESC)).
- Smooth join: when the start sits on the end of an existing line, arc or Bezier, control point 1 snaps onto that shape's extension when it is close to it, with a green dashed guide. Use this for a curve that leaves a line without a kink.
- Each new point also snaps level, horizontally or vertically, with points already placed in this curve.
- Command releases both snaps.
- Backspace removes the last placed point, never the start. Pitfall: Backspace also deletes whatever is selected, and the previously drawn shape is still selected, so press Escape and start over rather than using Backspace right after drawing another shape.
- Readout: handle length and angle for control point 1, then the straight distance from the start, and at the end point also the true curve length.
- One segment only. No closed or multi-segment curves from this tool.

## Circle (key E)

Click the centre, click a point on the circle. One circle, selected. The readout shows R and Ø.

- "Radius" (半径): empty means free; with a value typed, the second click only confirms. A free-drawn circle is at least 0.1 mm in radius.
- "Common tangent circle / line mode" (共通接円／共通接線モード): ticking it switches to the Tangent tool.
- No two-point or three-point mode; Shift does nothing. To set a diameter, draw, press Enter and type it.

## Arc (key V)

Three clicks, no options. The balloon says "Pt 1: Start" (1点目: 始点), "Pt 2: A point on the arc" (2点目: 弧が通る点), "Pt 3: End (overshoot to extend)" (3点目: 終点（越えると弧が伸びる）).

- The arc starts at point 1 and is the smallest arc that contains points 2 and 3. So both habits work: start, through-point, end; or start, end, then a third click between them to set the bulge.
- Moving the third point past the second extends the arc; taking it all the way round to point 1 closes it into a full 360° arc.
- Three points in a straight line make nothing, with no message; the tool returns to its first step.
- The readout shows the chord, the length along the arc, R and the sweep angle. There is no field for radius, centre or angle; adjust afterwards with Select.

## Ellipse (key Shift + E)

Two clicks (or one drag), no options: the centre, then a corner of the ellipse's bounding box. The horizontal distance of the second point from the centre is the horizontal radius and its vertical distance is the vertical radius, so the ellipse is always axis-aligned. A second point straight beside or above the centre (one radius zero) is ignored. Shift makes the radii equal (the larger one); equal radii give one circle shape instead.

The result is not an ellipse shape: it is four Beziers in one group, selected, made in one Undo step. Ungroup to edit a quarter; rotate with Select.

## Text (key T)

Top bar: "Text" (テキスト), a field whose placeholder is "type & click" (入力してクリック); "Size (mm)" (サイズ(mm)), default 5, remembered; "Font" (フォント), remembered.

- Size is the height of digits and capitals in millimetres, always mm even when the drawing is in inches. Kana and kanji come out 10–20% taller.
- Fonts: LINE Seed JP Regular (default), Thin, Bold, ExtraBold, and Noto Sans JP. Fonts installed on the computer cannot be chosen.
- The tool does not change the line type; pick the one used for text first.

Two ways to place:

1. With words in the "Text" field, a preview follows the cursor and every click stamps one more copy (single line). Clear the field to stop stamping.
2. With the field empty, a click opens an editing box on the drawing. Enter makes a new line; Command + Enter finishes; clicking elsewhere also finishes and keeps the text. Escape with nothing typed cancels and leaves nothing. Escape with something typed asks "Discard what you typed?" (入力内容を破棄しますか？) with the buttons "Discard" (破棄する), "Keep it and close" (確定して閉じる) and "Keep editing" (編集に戻る); while that question is up, Escape goes back to editing and Enter keeps the text. Afterwards the Text tool is active again. The whole text is one Undo step.

Escape in the Text tool goes straight to Select. In a read-only drawing the editing box does not open.

Editing afterwards, with Select:

- Double-click a text, or select it and press F2, to reopen the editing box.
- "Tracking" (字送り), "Line spacing" (行送り) and "Arch R" (アーチ半径) are not in the Text tool's bar. They appear in the top bar, next to Font and Size, only while texts are selected with Select. Tracking is in mm; line spacing is a multiplier; Arch R is a radius where 0 means straight, a positive value arches upward and a negative value downward.
- On a single selected text the side handles drag the tracking and the top and bottom handles drag the line spacing, when the text has more than one character or line. A text of more than one character also has a handle for the arch.

## Dimension (key #)

Three clicks: first point, second point, then where the dimension line goes (side and distance). The third click is not snapped. The result is one dimension on the active layer, not selected; the tool stays. Choosing the tool turns dimension display back on if F5 had hidden it.

- Second point: a real point snap wins. Otherwise it snaps to horizontal or vertical from point 1, or along a line connected to point 1; with the cursor on another line it becomes the foot of the perpendicular from point 1, which measures point-to-line distance. Command releases this. There is no separate aligned / horizontal / vertical switch.
- Radius: click on the body of an arc, not near its ends, then click where the R= label goes.
- Diameter: click on a circle. The clicked point is the first point and the point straight across the centre becomes the second by itself; the next click places the dimension line (side and distance, with a preview). The result is an ordinary dimension tied to the circle, so it follows when the circle is moved or resized. Click near a quadrant point for a horizontal or vertical diameter. Escape at that stage starts over. There is no radius dimension on a full circle (double-click the dimension and type a label if R is wanted) and no angle dimension.
- Press-drag-release also sets points 1 and 2; the placement is then a click.
- Escape steps back one click, then leaves to Select.
- Points snapped to a shape's end or centre stay tied to that shape and follow it when it moves.
- To override the number, double-click the dimension with Select and type a label; an empty label returns to the measured value.

| Option | Notes |
|---|---|
| "Line type" (線種) | The dimension's own line type, default #8. The active line type is not used. |
| "Single line" (一本矢印) | Off by default. |
| "Inside" (内側) | Enabled only while "Single line" is on. |
| "Arrow only" (矢印線のみ) | Off by default. |
| "Reverse text" (テキスト反転) | Off by default. |
| "Equal extension lines" (足を揃える) | Keeps both extension lines the same length when point 2 was aligned to a nearby point. |
| "Unit: Auto" (単位: 図面に従う) | Follows the drawing's unit; the other choices are "Unit: mm" (単位: mm 固定) and "Unit: inch" (単位: inch 固定). |
| "Gap" (すき間) | Default 2 mm, 0–50. |
| "Font size" (文字サイズ) | mm, default 3, 0.5–200. |
| "Precision" (小数桁) | Decimals, 0–6; default 2 in mm, 4 in inch. |

All of these are remembered. While the tool is held, Shift + the letter toggles a checkbox: Shift + S "Single line", Shift + I "Inside", Shift + W "Arrow only", Shift + R "Reverse text" (the tooltips show the keys). I and W also work without Shift. S and R without Shift keep their usual meaning (the measuring ruler and the Rectangle tool). The desktop app uses the bare letters S, I, W, R here.

## Tracing (toolbar button, no key)

The Tracing tool loads a photo or scan as an underlay and can turn it into shapes. It behaves like Select restricted to tracing images: click an image to select it, drag to move, drag the handles to scale or rotate, Delete to remove it. Design shapes are ignored, except that double-clicking one jumps to Select with it selected.

### Top bar

- Always: "Load image" (画像を読み込む); "Opacity" (不透明度), a slider that applies to every tracing image, default 40%; "Clear image" (画像を消去).
- "Clear image" removes all tracing images at once (one Undo brings them back). To remove one, select it and press Delete.
- Only while exactly one image is selected: "W" (幅), "H" (高さ), "Lock aspect" (縦横比固定) which is on by default, "DPI" (DPI), "Rot" (回転), X and Y of the image centre, "Trace" (線分抽出) and "Split parts" (パーツ分割). Typing a DPI resizes the image. These typed edits are not Undo steps.
- If "Trace" is missing, no image or more than one is selected: click the image.

### Loading and calibrating

"Load image" takes PNG, JPEG, WebP or PDF. For a picture the "Crop and import" (切り出して取り込み) dialog opens:

- "DPI (image resolution)" (DPI（画像の解像度）): read from the file when present, otherwise 300. Typing the scanner's real DPI gives true size.
- "2-point calibration" (2点校正): click the button, click two points whose real distance is known, and answer the prompt "Real distance between the two points [mm]" (2点間の実際の距離 [mm]). The distance is typed in the drawing's unit, and in inch mode the prompt says in. The DPI is recomputed. A right-click or the button again cancels the calibration. A 50 mm scale bar in the preview is there as a check.
- "Auto-detect a frame per part" (パーツごとに自動範囲選択), on by default, draws a frame round each part; "Min part area [cm²]" (最小パーツ面積 [cm²]) filters out specks.
- In the preview: click a frame to toggle whether it is imported (only solid frames are); drag on empty space to add a frame; right-click or double-click a frame to delete it.
- "Extract contours after cropping" (切り出し後に自動で輪郭抽出) traces every part at once with default settings; it is skipped for a whole-image import.
- Buttons: "Load whole image" (そのまま読み込む), "Cancel" (キャンセル), "Import as tracing images" (透かしとして取り込み). Each kept frame becomes its own image; with no frame kept the whole image is imported. Escape closes the dialog without importing.

Images land in a free area near the centre of the view, never on top of existing shapes, and the last one is selected. The import is one Undo step. A PDF first asks which pages to load; pages that contain vector drawing come in as real shapes rather than images.

"Split parts" reopens the same dialog on an image already placed, with "Keep the original image" (元画像を残す) added.

### Trace

"Trace" opens "Contour extraction" (線分抽出) with a live preview and a count of the paths found. Pick one of two modes; the choice is remembered.

| Mode | For | Controls |
|---|---|---|
| "Paper pattern" (型紙トレース) | Drawn or printed lines: dark regions become lines. | "Brightness" (明度しきい値) 0–255, set automatically at first; "Smoothness" (なめらかさ); "Noise removal" (ノイズ除去); "Snap near-horizontal/vertical lines" (水平/垂直に近い直線をスナップ), on by default. |
| "Leather part scan" (革パーツスキャン) | A scanned cut piece: only the outer silhouette, as a closed chain of lines and arcs. Stitch holes and hardware inside are ignored. | "Background contrast" (背景との色差) 0–255, automatic at first; "Fit tolerance (px)" (適合許容 (px)) 0.5–4, default 2; "Auto-regularize (skew, parallel, symmetry)" (自動正則化（傾き・平行・対称）), on; "Remove lid shadow (chromatic leather only)" (影を除く（有彩色の革のみ）), on. |

"Import" (取り込む) adds the result as ordinary lines, arcs, circles and Beziers in the active line type, on the active layer, or on the first design layer if the tracing layer is the active one. It is one Undo step. When the lines were straightened to the axes, the image itself is turned to match. With no paths found, Import closes the dialog and adds nothing.

Tracing works on a reduced copy of the image, so crop to one part per image for the best result.
