# Leathercraft CAD Web — Printing, exporting and importing

- Part of: How to use Leathercraft CAD Web — a guide for AI assistants (core: https://cad.coffee-craft.net/guides/ai-guide.md)
- Guide version: 1.1.18
- Last updated: 2026-12-19
- This chapter over MCP: `lcad_guide` topic `app_output`

Read this when the person wants the pattern out of the app (paper, a laser cutter, a die maker, a 3D printer, the desktop app) or wants something brought in (SVG, DXF, PDF, a desktop file), and for the buttons of the Bonus Features section. Everything here starts from the right panel: the "File" (ファイル) section, the "Loper Shoes" (Loper シューズ) section and the "Bonus Features" (おまけ機能) section. Keys are written with Mac names; on Windows Command = Ctrl and Option = Alt. Lengths are millimetres.

A pattern opened read-only from the Guild can be printed, but every export and the STL dialog are refused with a red message, as is anything that would change the drawing.

## 1. Print

File › "Print" (印刷) opens a full-screen dialog: settings on the left, a preview on the right. Nothing is sent to the printer until the blue "Print" button at the bottom left; "Cancel" (キャンセル) or Escape closes the dialog. Either way the layout and settings are kept with the drawing (so closing the dialog can mark the drawing as changed).

### Settings

| Section | Control | Notes |
|---|---|---|
| "Paper" (用紙) | paper list, "Portrait" (縦) / "Landscape" (横), "Margin" (余白) | A4, A3, B5, B4, Letter, Legal. No custom size. Margin 0–30 mm, 10 at first. The orientation here is the orientation of the sheet in the printer; changing it turns every page. |
| "Scale" (倍率) | "Actual size (100%)" (等倍 (100%)), "Custom scale" (指定倍率) with a % field, "Fit to page" (用紙に合わせる) | Actual size is the default and is what a pattern needs. |
| "Pages" (ページ) | "Add page" (ページ追加), "Remove page" (ページ削除), "Auto layout" (自動配置), "Tile pages" (タイル配置) with "Pages across" (横のページ数), "Overlap (when tiled)" (のりしろ（分割時）) | See "Pages" below. Overlap is 10 mm at first. |
| "Contents" (内容) | "Print stitch holes as dots" (目打ち穴を点で印刷) with a diameter, "Skip auxiliary lines (styles 6 & 7)" (補助線（線種6・7）を印刷しない), "Selected shapes only" (選択図形のみ印刷), "Print in black" (モノクロで印刷), "Corner check ruler" (コーナーの検証定規), "Line width" (線の太さ) | At first: holes as 1.0 mm dots, auxiliary lines skipped, black, 0.25 mm lines. "Selected shapes only" is greyed out when nothing was selected before opening the dialog. |
| "Calibration" (キャリブレーション) | a status line, "Calibration..." (キャリブレーション...), "Apply correction" (補正を適用) | See section 2. |

What is printed: the lines, stitch holes, text and dimensions of the drawing. Not printed: line types hidden on screen (they are missing from the preview too), line types 6 and 7 while the skip box is ticked, and the leather and thread of the Leather Simulator. The skip box is the only line-type filter in this dialog; to leave out another line type, hide it in Line Style before opening Print.

### Pages

Pages are frames laid over the drawing in the preview. A drawing printed for the first time gets one page at the top left of the shapes.

- Click a page to select it (yellow frame). A small panel appears at the top right of the preview: "Print this page" (このページを印刷する), "Print the ruler" (定規を印刷する), a button that cycles the ruler's corner (bottom right → bottom left → top left → top right), and Portrait / Landscape for that page alone.
- Drag a page frame to move it. It snaps; hold Shift to place it freely.
- Right-click a page (without dragging) to skip or un-skip it. A skipped page is hatched in pale red and keeps its number.
- Drag empty space, or drag with the right or middle button, to pan the preview. The wheel and pinch behave as on the drawing.
- "Add page" puts a page to the right of the last one. "Remove page" removes the selected page (the last one when none is selected); one page always remains.
- "Tile pages" ties all pages into one grid, "Pages across" wide (2 at first), each page overlapping its neighbour by the overlap. Dragging any page moves the whole grid, and the grid has one orientation.
- "Auto layout" does the arranging: a piece too large for one sheet gets its own grid of tiles (in whichever orientation needs fewer sheets), and the remaining pieces are covered, uncut, with as few pages as it can find, portrait and landscape mixed. It unticks "Tile pages". Suggest it first for a multi-part pattern, then let the person nudge pages by hand.
- A page whose orientation differs from the paper's is printed turned 90° on the sheet, so mixed layouts need no change in the printer settings.

Where two printed pages overlap, the right-hand (or lower) page gets a dashed cut line with scissors along its edge and two circled crosses on that line. The person cuts that page along the line and lays it on its neighbour so the half circles meet the full ones.

The line under the settings shows the page count, the scale and the drawing's size.

### Corner check ruler

A small L-shaped ruler in one corner of every page, to check the print with a real ruler. The list offers "None" (印刷しない), 100 × 100 mm (the default) and 160 × 220 mm (the long arm goes along the long side; it is shortened in 10 mm steps if it does not fit). The second list sets where the ticks point: "In the margin" (余白側) or "Inside the print area" (印刷範囲側). With a margin under 5 mm only the inside choice is available and a note says so. The preview draws the ruler in red where it will print. If the ruler collides with the pattern on one page, select that page and move its ruler to another corner or untick "Print the ruler".

### The browser's own print dialog

After "Print" the browser shows its print dialog. Tell the person, every time: scale 100% (never "Fit" or "Fit to page"), no extra margins, and the same paper size and orientation as chosen in the app. The app shows this warning in yellow above its buttons. A print that is several percent off is almost always this dialog; when these settings are right and the print is still off (usually by a fraction of a percent, sometimes a percent or two), it is the printer (next section). Never fix a wrong print by scaling the drawing.

## 2. Printer calibration

The status line in the Print dialog reads "PRINTER NOT CALIBRATED" (プリンタ未校正（PRINTER NOT CALIBRATED）) in red, or "Printer calibrated." (校正済み（Printer calibrated.）) in green with the profile, the orientation and the X / Y values. "Calibration..." opens the dialog "Printer Calibration" (プリンタキャリブレーション).

At the top: "Profile" (プロファイル), a list with a "＋" button (asks for a printer name) and "Delete" (削除). A profile is one printer. The browser cannot tell which printer is used, so the person picks the profile by hand when they switch printers. Next to it, "Calibrate in" (校正する向き): Portrait or Landscape. The two orientations are stored as separate values; until landscape has been calibrated, the portrait values are used for it with the axes swapped, and the status line says they are estimated from portrait.

| Step | What the person does |
|---|---|
| "Step 1: Print the calibration pattern" (Step 1: 校正パターンを印刷) | Press "Print calibration pattern" (校正パターンを印刷). An A4 page with an X ruler and a Y ruler prints, without any correction. In the browser dialog: 100%, no extra margins. |
| "Step 2: Enter the measured values (auto-saved)" (Step 2: 実測値を入力（自動保存）) | Measure both rulers on the paper and type the lengths in mm into "Measured X" (実測X) and "Measured Y" (実測Y). Each value is saved as soon as it is entered (Enter, or leaving the field); there is no save button. One axis alone is allowed. |
| "Step 3: Verify (recommended)" (Step 3: 検証（推奨）) | "Print verification page (corrected)" (検証ページを印刷（補正あり）) prints the same rulers with the correction applied. If they now measure exactly the lengths printed on them, it is done. If not, type what they measure into the two fields of this step and press "Apply fine adjustment" (微調整を反映). |

The rulers are long on purpose: in portrait X is 160 mm and Y is 220 mm; in landscape X is 250 mm and Y is 135 mm. The field labels show the nominal length. A typed value more than 10% away from the nominal is ignored and the field goes back to the current value, so a person who types centimetres sees nothing happen.

The dialog's note about laser printers is worth passing on: paper shrinks with heat, so print two copies and measure the second.

Calibration is stored in this browser on this device, per profile and per orientation. There is no reset button: to start over, type the nominal lengths again, or make a new profile. In the Print dialog, "Apply correction" (ticked at first) applies the values of the paper orientation chosen there to every print. The calibration pattern itself is always A4.

## 3. Export

The "Export" (エクスポート) group in File has three buttons labelled SVG, DXF and PDF (fixed text, the same in every language), each with its own dialog. Exports are true size.

### SVG and DXF (one shared dialog)

While this dialog is open it sits at the right on a wide screen, and the line types that are left out are drawn faintly on the drawing, so the person sees what will go.

| Part of the dialog | What it does |
|---|---|
| "File name" (ファイル名) | Starts as the drawing's name every time; the extension is fixed. |
| SVG only: "Stroke width" (線幅) | "Laser cutter (hairline / single pass)" (レーザーカッター用 (ヘアライン / 1 パス)) is the default. "Minimal (desktop Leathercraft CAD compatible)" (シンプル (デスクトップ版 Leathercraft CAD 互換)) writes no width. "Fixed width (for print)" (固定線幅 (印刷用)) takes a width in mm. |
| DXF only: "Version" (バージョン) | "R12 (AC1009) — max compatibility" (R12 (AC1009) — 互換性最重視) is the default; "R14 (AC1014) — modern" (R14 (AC1014) — 高機能) keeps ellipses and Bezier curves as true curves. |
| "Line types to include" (入れる線種) | One checkbox per line type used in the drawing (colour sample, number, count) plus "Stitching holes" (縫い穴). Quick links: "All" (すべて), "None" (なし), "As shown on screen" (画面の表示どおり). |
| "Stitch holes" (縫い穴) | "Output actual shape" (そのままの形状で出力): the real diamond, European, flat or round outline. "Round (diameter)" (丸 (径指定)): every hole a circle of one diameter (1.6 mm at first), for a laser or a punch. "As lines" (線として出力): a short line along each hole (2 mm long at first), for cutters that score. |
| "Filter" (フィルタ) | "Selected shapes only" (選択中の図形のみ出力), "Skip text" (テキストは出力しない), "Text as outlines" (文字を輪郭線にする), SVG only "Consolidate connected shapes into single PATH (recommended)" (連結している図形を 1 つの PATH に統合 (推奨)), and "Optimize output order (recommended)" (出力順序を最適化 (推奨)). |
| Buttons | "Cancel", SVG only "Copy" (コピー), and "Export". Enter exports; Escape cancels. |

Pitfalls with the line-type list:

- The app remembers which line types were included, separately for SVG and for DXF, on this device. On the very first export everything visible on screen starts ticked. After that, a line type the person has not exported before starts unchecked, so a new line type (text on line type 3, for example) silently stays out of the file until it is ticked. A line type hidden on screen also starts unchecked. When something is missing from the exported file, look at these checkboxes first.
- With nothing ticked, "Export" and "Copy" are disabled.
- Leave out the construction lines (6, 7) and, when only the holes are to be cut, the stitch line (4).
- Settings are remembered only when the dialog is confirmed, not on Cancel.

What the SVG looks like: each leather part is one group (`part-1`, `part-2`…), found from closed outlines; holes, text and inner lines go to the part that encloses them, and anything that belongs to no part goes to a `loose` group. Inside a part each line type is one compound path, holes first and the outer outline last, so a laser cuts windows before it frees the part. DXF has no part groups: it has one layer per line type.

"Text as outlines" is needed for programs that ignore text (xTool and the like). The outlines use the bundled LINE Seed JP glyphs; text in another font is outlined in LINE Seed JP Regular and a message says how many. Outlined text cannot be edited as text afterwards.

**"Copy" for xTool Studio.** The button exists only in Chrome and Edge (Safari and Firefox cannot put SVG on the clipboard, so there the button is absent: use "Export"). It puts the same SVG on the clipboard instead of in a file. In xTool Studio the person must right-click the canvas and choose Paste (or Edit › Paste); the keyboard paste does not take it. The ordinary Command + C in the drawing is a different thing: it copies shapes for pasting into another tab of the app, and pastes into xTool Studio as text.

### PDF

Dialog "PDF export" (PDF エクスポート): a full-size vector PDF for a laser cutter, a die maker or a print shop. Each line type becomes a PDF layer that Illustrator or Acrobat can switch off; stitch holes are a layer of their own. Colours are the light-background colours of the line types. Text is always written as outlines. Leather images are left out.

- "Line types to include": here the app remembers what was left out, so a new line type starts included (the opposite of SVG and DXF).
- "Pages" (ページ): "One page" (1枚) makes a single page the size of the drawing plus "Margin". A page side cannot exceed 5080 mm; beyond that the app asks for tiling. "Tiled on paper" (用紙に分割) cuts the drawing over sheets of the chosen paper, with "Landscape" (横向き), "Overlap" (のりしろ) and "Crop marks" (トンボ); each sheet carries its number and its row and column.
- The printer calibration is not applied to a PDF. For calibrated paper output use Print.

### 3D print (STL)

Bonus Features › "3D print (STL)" (3Dプリント (STL)) opens "STL Export" (STL エクスポート), with a 2D view, a 3D preview and "Download STL" (STLダウンロード). It works on the selection, or on everything on visible layers when nothing is selected. "Include" (対象) lists the line types that count (line type 1 and the stitch holes at first); an unticked line type neither bounds a face nor appears in the model. "Mode" (モード) chooses what is made:

| Mode | Makes | Main controls |
|---|---|---|
| "3D Pattern" (3D 型紙) | The pattern itself as a plate of a set thickness. | "Thickness" (厚み), stitch holes round or in their real shape, "Edge processing (beta)" (エッジ加工 (ベータ)), "Text engrave" (テキスト刻印). Needs closed outlines. |
| "Positioning Jig" (位置合わせ治具) | A block with a pocket in the shape of the pattern, to hold a part in position. | "Outer Shape" (外形), "Total height" (全体高さ), "Clearance" (クリアランス). Click a face in the 2D view (Shift adds more) and set its "Thickness" (厚さ) or "Through" (貫通) to make steps, islands and holes. "Finger holes" (指穴) with "Add" (足す); drag a hole to move it. "Stitch holes go through" (縫い穴を貫通させる). |
| "Stamp" (刻印) | A stamp for embossing leather: raised artwork on a block. | The inside of a closed line is raised, a closed line inside it drops back, and so on; click a face to switch it. "Design width" (刻印の幅), "Relief depth" (彫りの深さ), "Slope width" (斜面の幅), "Total height", "Mirror left to right (reads the right way when pressed)" (左右を反転する（押すと正しい向きになる）), "Raise text too" (文字も凸にする). "From an image (PNG, SVG)" (画像から作る（PNG・SVG）) makes the stamp from a logo instead of the drawing's lines, with "Swap raised and background" (凸と地を入れ替える). "Cut the design into the back too, depth" (背面にも同じ柄を彫る　深さ), ticked at first with 0.6 mm, cuts the same design into the bottom so the stamp can be told apart and oriented from behind. After the download a note suggests printing with 100% infill and ironing on, and a 0.2 mm nozzle if possible. |

"File name" (ファイル名) at the bottom of the dialog names the download (the drawing's name at first, with "-stamp" added in Stamp mode). The status line under the preview gives the triangle count and the size, and warns when the mesh is not closed or when lines run so close that the valley between them is shallow. "Appearance (preview only)" (外観 (プレビューのみ)) changes only how the preview looks.

### Desktop app files (.lcc)

The group "Desktop app (.lcc)" (デスクトップ版 (.lcc)) has "Import from LCC" (LCC を読み込む) and "Export to LCC" (LCC へ書き出す).

- Import replaces the drawing in this tab (after the "Save the current changes?" (現在の編集内容を保存しますか？) question when there are unsaved changes) and opens the desktop file as a new, unsaved drawing. A message gives the number of shapes and lists anything skipped as unsupported. Saving afterwards writes a .lcad or a cloud project, never back into the .lcc.
- Export downloads a .lcc named after the drawing at once, with no dialog. It opens in the desktop app v4.2.0 or later. The message lists what was skipped.
- A sealed desktop file that needs a newer version, or whose seal is broken, is refused with a message.

The web app's own file is .lcad ("Open file (.lcad)" (ファイルを開く (.lcad)), "Save to file (.lcad)" (ファイルに保存 (.lcad))); the chapter on files and the cloud covers it.

## 4. Import

The "Import" (インポート) group adds to the drawing that is open; nothing is replaced. Shapes from an SVG or a DXF arrive selected, and one Undo removes them. Files cannot be dragged onto the app window (only the SVG dialog has a drop zone): use the buttons.

| Button | What happens |
|---|---|
| "Import SVG" (SVG読込) | A dialog with a drop zone (or click to browse) and two modes. "Import as image (single object)" (画像として読み込み（単一オブジェクト）) is preselected: the SVG becomes one picture-like object, good as a logo or reference. "Decompose to shapes (editable)" (図形として分解（編集可能）) turns it into lines and curves on the active layer; outlines the file contains twice are brought in once. Choose the second mode whenever the person wants to edit, stitch or offset the result. |
| "Import DXF" (DXF読込) | After choosing the file, a dialog shows what was found and the imported size. "Units" (単位): as the file says, millimetres, inches or centimetres — check the size shown, because many DXF files do not state their unit. "Rebuild curves that were flattened into short lines" (細かい直線に分解された曲線を復元する), ticked, with "Tolerance" (許容誤差), turns runs of short lines back into circles, arcs and Bezier curves. Layers: "Give each DXF layer its own line type" (レイヤーごとに線種を割り当てる) or "Bring everything in on the current line type" (すべて現在の線種で取り込む). The shapes land in the middle of the view. Binary DXF is refused: save it again as ASCII DXF. |
| "Import PDF" (PDF読込) | "Select pages to import" (取り込むページを選択) shows the pages; pages with vector content are marked. With "Import as shapes (vectors)" (図形（ベクター）として取り込む) the lines come in as shapes; other pages come in as tracing images to draw over. Options: "Separate line types" (線種を区別して取り込む), "One layer per line type" (線種ごとにレイヤーを分ける), "One layer per page" (ページごとにレイヤーを変える), "Turn circles split into Béziers into circles" (ベジエに分割された円を円にする), "Skip straight lines shorter than 0.1 mm" (0.1mm 未満の直線は取り込まない). |

A photo or a scan is not imported here: it goes in through the Tracing tool ("Load image" (画像を読み込む) in its top bar), described in the tools chapter. After any import, run the drawing check: imported outlines often have gaps or doubled lines.

## 5. Repository and Draw Boundary

"Repository" (リポジトリ) opens "Parts Repository" (パーツリポジトリ): life-size reference parts such as banknotes, cards and studs, to check that things fit. Click a row and the part is placed at the centre of the view, selected, as one object in the current line type on the active layer. The dialog stays open so several parts can be placed; each next one is shifted 8 mm so they do not hide each other. Drag a part to move it. With it selected in the Select tool, F8 breaks it into ordinary lines and curves. Escape closes the dialog. People cannot add their own parts to this list.

"Draw Boundary" (外枠を作成) frames the selected shapes, or all shapes when nothing is selected, with a rectangle. A prompt asks "Margin (mm)" (余白 (mm)), 5 at first (in an inch drawing the prompt is in inches); a negative margin shrinks the frame. The result is four lines on line type 38, on the active layer; one Undo removes them. It shows no size itself: to read the overall size, open File › "Properties" (プロパティ), or select the frame's lines and read the status bar.

## 6. Bonus Features and Loper

The three wizards draw a whole pattern from measurements. Each has a preview and a results list in its dialog, and a "Draw" (作図) button that adds the pattern to the open drawing as groups on the active layer, selected, with the view fitted to it. Nothing already in the drawing is removed, and one Undo takes the pattern back. Tell the person what a wizard needs and what it gives; do not explain how it arrives at the sizes.

| Button | Dialog and main inputs | Produces |
|---|---|---|
| "Watch band…" (時計バンド…) | "Watch band pattern" (時計バンドの型紙). Under "Required" (必須情報): "Wrist circumference" (手首周りの長さ), "Watch body length (bar to bar)" (時計本体の長さ（軸から軸）), "Watch lug inner width" (時計ラグの内幅), "Band width at the buckle" (バックル側のバンド幅), "Top leather thickness" (表革の厚み), "Lining thickness" (裏革の厚み), "Add padding" (あんこを入れる). Everything under "Detailed options" (詳細オプション) can stay at its default. | The tongue-side and buckle-side pieces with lining, optional padding, prong holes, and stitch lines with their holes. "Jigs (STL)" (治具（STL）) › "Save jig STL" (治具の STL を保存) downloads a matching 3D-printable jig. "Saved settings" (設定の控え) keeps sets of values under a name in this browser. An untitled drawing is asked for a name first. |
| "Barrel case…" (筒型ケース…) | "Barrel case" (筒型ケース). "Opening" (開け方): "Zipper on top" (上にファスナー), "Zipper round the end (lid)" (端にファスナー（蓋）) or "Flap" (かぶせ蓋). Side "Shape" (形): "Circle" (円), "Ellipse" (楕円) or "Egg" (卵型), with "Side width" (側面の幅), "Side height" (側面の高さ), "Barrel length" (筒の長さ), "Leather thickness" (革の厚み). Options: "Add handles" (取っ手を付ける), "Add a shoulder strap" (ショルダーストラップを付ける), "Place stitch holes" (目打ちの穴を置く). | Body, side panels and the chosen extras, with a 3D view in the dialog (drag to rotate) and "Finished sizes" (出来上がりの寸法) including the zipper length. Holes on the body and the sides match in number; handles, bands, belts and straps get stitch lines only. After leather has been placed on the drawn pattern in the Leather Simulator, opening the dialog again shows the 3D view in that leather. |
| "Glove pattern…" (手袋型紙…) | "Glove pattern" (手袋の型紙). "Hand" (手): "Left" (左手), "Right" (右手) or "Both" (両手); finger lengths and widths, palm and thumb measures (a hand diagram shows where each is taken); "Seams" (縫い方): "Outside" (外縫い) or "Inside (turned)" (内縫い); leather thickness and ease; "Zipper on the back of the hand" (手の甲にファスナーを付ける); "Place stitch holes". | The body, the fourchettes between the fingers and the thumb piece, with the girths listed under the results. The glove and the barrel case are described as prototypes in the app's own notes: suggest a test piece in cheap material first. |
| "Dice cup…" (ダイスカップ…) | "Dice cup pattern" (ダイスカップの型紙). "Inner diameter at the top (Dt)" (カップ上部の内径 (Dt)), "Inner diameter at the bottom (Db)" (カップ底部の内径 (Db)), "Cup height (h)" (カップの高さ (h)), "Side leather thickness (t)" (側面の革の厚さ (t)); the edge-to-stitch-line distances for the bottom circle, the side seam ends and the lower and upper edges of the side; "Add stitching at the top of the cup" (カップ上部にもステッチを入れる); "Also make a lid" (蓋も作成) with "Lid height" (蓋の高さ) and "Lid ease" (蓋のゆとり); "Hole pitch" and "Hole shape". A small picture in the dialog shows what each symbol measures. | The side (a sector when the two diameters differ, a rectangle when they are equal) and the circular bottom, each as one group, with stitch lines and stitch holes. The lower edge of the side carries the same number of holes as the bottom circle, so the two sew together hole for hole; the results list that count and both pitches. With the lid ticked, a slip-over lid is drawn to the right as two more groups: a straight tube and a circular top, its inner diameter the outer diameter of the cup plus the ease. The lid is a prototype: suggest a test piece first. |
| "Leather Dye Color Simulator" (革染料カラーシミュレータ) | A separate window that does not touch the drawing. Tabs: "Simulation" (シミュレーション), "Recipe from color" (色から逆算), "Dye calibration" (染料キャリブレーション), "Dye management" (染料管理). | "Simulation" predicts the colour of a mix of dyes and a dilution on natural vegetable-tanned leather. "Recipe from color" takes a target colour (it can be picked from a photo) and lists candidate recipes. |
| "Stamp maker…" (刻印作成…) | Opens "STL Export" in "Stamp" (刻印) mode: see section 3. Nothing else differs from "3D print (STL)". | An STL file. |
| "3D print (STL)" | See section 3. | An STL file. |
| "AI connection (MCP)…" (AI連携（MCP）…) | Opens Settings on its AI tab. | The switch "Let an AI drive this tab" (AI からの操作を受け付ける) and "Copy connector URL" (コネクタの URL をコピー). Since 2026-12-06 this is open to every account. The AI chapter of the core guide covers it. |

**Loper.** The Loper Shoes section has "Loper pattern…" (Loper 型紙…), which opens "New Loper pattern" (新規 Loper 型紙) for everyone: pick a shoe model, a "Sole size" (ソールのサイズ) and press "Make the pattern" (型紙を作る). The "Access code" (アクセスコード) field is not checked yet and may stay empty; the dialog says so. Only accounts marked as Loper sole buyers can make the pattern; others get "This feature is only for people who have bought Loper soles." (Loper のソールを購入した人のみが使える機能です) Unlike the wizards above, this one starts a new drawing: after a confirmation it clears the drawing in this tab.
