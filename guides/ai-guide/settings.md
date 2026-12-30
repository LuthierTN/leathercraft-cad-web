# Leathercraft CAD Web — Panels, settings and the drawing check

- Part of: How to use Leathercraft CAD Web — a guide for AI assistants (core: https://cad.coffee-craft.net/guides/ai-guide.md)
- Guide version: 1.1.38
- Last updated: 2026-12-29
- This chapter over MCP: `lcad_guide` topic `app_settings`

This chapter describes everything on the screen that is not a drawing tool: the header, the bars around the drawing, the right panel (line types, layers, view), the Settings dialog option by option, zooming and panning, the loupe, and the drawing check. Read it when a person asks "where is…", "what does this switch do", or "why does it warn me". Key names are the Mac ones; on Windows, Command = Ctrl and Option = Alt.

## The screen, piece by piece

### Header (top strip)

Left to right: the logo, the name of the tool in hand with that tool's settings (the top bar), then four controls at the right end.

| Control | What it does |
|---|---|
| Language dropdown (tooltip "Language" (言語)) | Changes the interface language at once. 20 languages, Japanese first. In a window 1280 px wide or less it shrinks to a 🌐 icon; it is still the same dropdown. The language is not in the Account dialog. |
| 🏛 "Guild" (ギルド) | Opens the Guild dialog on its board. Shown to members only. Under 1280 px only the icon shows. |
| 👤 | Opens the "Account" (アカウント) dialog. |
| ⚙ (tooltip "Settings (Cmd+,)") | Opens Settings. Command + comma does the same, except while the cursor is in a text field. |

The top bar holds settings only. What to click next is not written there: it is in the hint balloon (below).

### Left toolbar

- Undo, Redo and Select stay at the top; the other tools scroll under them.
- Moving the mouse onto the toolbar opens a strip beside it with every tool's name and key. Clicking a name picks that tool. A finger does not open it. It can be turned off (Settings › Input).
- The order of the tools below Select can be changed (Settings › Input). Select, Undo and Redo cannot be moved.

### Hint balloon

A balloon at the top-left corner of the drawing shows the tool name, the step it is waiting for, and "Esc to cancel" (Esc で取り消し) when there is something to cancel. A second line carries live values (length, angle, hole count). During a lesson it sits under the lesson card; during a plain replay it is hidden.

### Bottom bar

| Item | What it does |
|---|---|
| "Go to" (座標入力), X, Y, "Go" (確定) | Type X, press Enter (the cursor jumps to Y), type Y, press Enter or "Go": the point is handed to the tool in hand as a click. Absolute drawing coordinates only, in the drawing's unit; arithmetic such as `100/3` is accepted. Y grows downward unless "Invert Y axis" is on. Nothing happens if a field cannot be read as a number. |
| "Selection" (選択) | "None", or how many shapes are selected. For one shape: its type, the first 8 characters of its ID and its coordinates; clicking it copies the full ID. It also shows the stitch-hole count, and the width and opacity when all selected shapes share them. |
| "Cursor" (カーソル) | Cursor position. |
| "Memo" (メモ) | Opens a note box saved with the drawing. Escape leaves the box. A connected AI can read it (`lcad_read_memo`) and add notes to its end (`lcad_append_memo`); it cannot change what is already written. |

### Status bar (bottom edge)

Left to right:

| Item | Click |
|---|---|
| 📄 drawing name, with ● while there are unsaved changes (a read-only Guild pattern shows 🚫 and a red frame) | Opens "Properties" (プロパティ). |
| X / Y of the cursor | — |
| "Tool" (ツール): the tool in hand | — |
| Zoom in percent | Returns to 100% with the drawing's origin in the centre. |
| mm / inch | Switches the drawing's unit (same as the N key). |
| "SNAP ON" / "SNAP OFF" (same text in Japanese) | Turns snapping on or off for this drawing. |
| Line type number(s) and "Length" or "Total length" — only while something is selected | — (text, stitch holes and dimensions are not counted) |
| Shape count | — |
| ⚠ and a number — only while the drawing check finds something | Turns the warnings on (see the last section). |

### Rulers

The rulers along the top and left show the cursor and a band for the selection's extent. Clicking the corner square where they meet makes the ruler numbers count from the selection's top-left corner; clicking again restores them. It changes the ruler numbers only.

### Right panel and its pin

The panel is columns, not one list. Left column: "Line Style" (線種パレット) above "Layers" (レイヤー). Right column: "File" (ファイル), "View" (表示), "Loper Shoes" (Loper シューズ), "Bonus Features" (おまけ機能). A "Recording" (操作記録) column with "Steps" (手順) can appear between them, but it is hidden by default (Settings › Display).

A narrow strip on the panel's left edge holds an arrow and 📌 "Pin (always show)" (ピン留め（常時表示）). Pinned is the default. Unpinned, the panel closes as soon as the pointer moves over the drawing, the drawing widens, and the panel reopens when the pointer touches the strip (or the strip is tapped). The pin state is remembered on the device.

## Zoom, pan, fit, loupe

| Action | Result |
|---|---|
| Mouse wheel | Zoom at the pointer (default "Auto" setting). |
| Two-finger scroll on a trackpad | Pan (default setting). Pinch zooms. |
| Command + wheel | Always zooms. |
| Shift + wheel | Pans sideways. Option + Shift + wheel pans up and down. |
| Option + scroll on a trackpad or Magic Mouse | Swaps pan and zoom while held. |
| Drag with the right or middle mouse button | Pans. A right click without moving opens the context menu instead. |
| "Fit All" (全体を表示) | Shows the whole drawing. It is an icon button in the Select tool's top bar. It is not in the context menu. |
| Click the zoom percentage in the status bar | 100%. |

There are no zoom keys and no zoom-in / zoom-out buttons.

Two wheel traps:
- Option + a notched mouse wheel does not zoom: it changes the width of the active line type by 0.1 px per notch, for every shape on it.
- Command + Shift + wheel while shapes are selected scales the selection by 1% per notch. One Undo per notch.

**Loupe.** While drawing or dragging an end point, resting the pointer for about 0.4 s within roughly 50 px of a snap point opens a round 4× magnifier there. Moving fast, or leaving the area, closes it. While it is open the grid snap step is finer. Switch it off with Settings › Input › "Show the loupe" (ルーペを表示) or the loupe button in the Select tool's top bar (tooltip "Loupe OFF" (ルーペ OFF) while on).

**Snapping.** Shape points (ends, crossings, centres) come first. Where there is none, the pointer snaps to the grid, but only while the grid is shown, and the step is the finest grid line visible at the current zoom: zoom in for a finer step. Holding Command while clicking or dragging releases snapping for that action. "SNAP OFF" turns off everything, shape points included; hiding the grid (G) turns off grid snapping only.

## Line Style panel: the 40 line types

Every shape belongs to one of 40 line types, shown as a 4-wide grid of numbered swatches under "Palette" (パレット). The orange ring marks the active one; new shapes take it.

Default uses: 1 and 2 cut lines, 3 text, 4 stitch lines (yellow, dashed), 6 and 7 auxiliary lines, 37 stitch holes, 38 the boundary frame, 39 scale, 40 temporary offset. Only 37–40 carry names. The rest is convention: line types belong to the account, not to the drawing. A file stores slot numbers only, so each person sees their own colours, and an edit changes every drawing of that account.

| Action | Result |
|---|---|
| Click a swatch, or press 1–9 (0 = line type 10) | Makes it active. **If shapes are selected, they move to that line type** (one Undo). Stitch holes stay on 37. Not while the Offset or tangent tool is in hand, and not while placing, filling or erasing in the leather simulator. |
| Command + click a swatch | Hides or shows that line type. A hidden swatch has a dashed diagonal. Hidden shapes cannot be selected. |
| Double-click a swatch, or ✎ ("Edit line style..." (線種を編集...)) beside "Editing slot" (編集中スロット) | Opens the editor for that slot. |
| Right-click a swatch | Menu, below. |

Opening any drawing shows every line type and layer again.

**Editor.** Changes apply as typed; there is no OK. Close with ✕ or a click outside the box.
- "Color" (色): a picker and a `#rrggbb` field. Each slot has two colours; the tag reads "Dark bg" (暗背景) or "Light bg" (明背景) and the editor changes the one for the background in use.
- "Width" (線幅), in px.
- "Style" (線種): "Solid" (実線), "Dashed" (破線), "Dotted" (点線), "Dash-Dot" (一点鎖線), "Dash-Dot-Dot" (一点二鎖線), "Center" (センター線).
- "Fill" (塗り): "None" (なし) or "Color" (色指定), then "Fill Color" (塗色).
- "Visible" (表示).
- "Reset this slot" (このスロットを既定に戻す), "Reset all slots…" (全スロットを既定に…) (asks first).

There is no name field: a line type cannot be renamed.

**Right-click menu.**
- "Show/hide this line type" (この線種の表示／非表示の切り替え)
- "Select all shapes with this line type" (この線種の図形を全て選択): adds them to the selection and switches to Select. Locked shapes and hidden or locked layers are left out.
- "Unselect all shapes with this line type" (この線種の図形を全て選択解除)
- "Unselect all shapes other than this line type" (この線種以外の図形を全て選択解除)
- "Reset this line type" (この線種を既定に戻す), "Reset every line type…" (すべての線種を既定に戻す…)

To learn a shape's line type: select it and read the status bar, or right-click it › "Select this shape's line type in the palette".

## Layers panel

A new drawing has "Tracing" (reserved for traced images) and "Layer 1". Each row: colour dot, name, eye, padlock, red ×.

| Action | Result |
|---|---|
| Click a row | Makes the layer active. **This clears the selection.** New shapes go on the active layer. |
| ＋ "Add Layer" (レイヤー追加) | Adds a layer and makes it active. |
| Double-click the name | Rename in place; Enter confirms. |
| Eye ("Hide" (非表示にする) / "Show" (表示する)) | Hides the layer; its shapes drop out of the selection. |
| Padlock ("Lock" (ロックする) / "Unlock" (ロック解除)) | Locks the layer. |
| × "Delete Layer" (レイヤー削除) | Asks first: all shapes on the layer go with it. The last layer cannot be deleted. |
| Colour dot | Changes the dot's colour; it is a label only. |
| Right-click a row | Makes it active and opens the menu "Layer" (レイヤー). |

Row menu: "Add a new layer" (レイヤーの新規作成), "Delete layer" (レイヤーを削除), "Rename layer" (レイヤー名を変更), "Move layer one up" (レイヤーを１つ上に移動) / "Move layer one down" (レイヤーを１つ下に移動) (the only way to reorder; there is no dragging), "Set as independent layer" (独立レイヤーに設定), "Hide other layers" (その他のレイヤーを非表示), "Show all layers" (すべてのレイヤーを表示), the layer-ignore toggle, "Toggle dimming of the other layers" (アクティブレイヤー以外を薄く表示の On/Off), "Merge with the layer below" (一つ下のレイヤーを統合), "Merge into another layer" (別のレイヤーへ統合), "Flatten all layers" (全てのレイヤーを統合) (asks first).

Things that surprise people:
- Shapes on other layers are drawn dimmed, and a click or box selects on the active layer only. Hold Option to pick across layers for one click. Double-click a shape on another layer to make its layer active. Both rules can be switched off (Settings › Display).
- An independent layer (name shown as `** name **`) never connects, crosses or chains with other layers: no junction dots, and a stitch path will not continue onto it.
- Layer ignore mode makes every layer selectable and undimmed until it is toggled off; a red banner says so.

| Keys | Action |
|---|---|
| Command + Option + N | Add a layer |
| Command + Option + D | Delete the active layer (asks) |
| Command + Option + A | Hide / show all other layers |
| Command + Option + I | Layer ignore mode on / off |

## View section (right panel)

Not the same thing as the "Display" tab of Settings.

- "Unit" (単位): mm / inch. The unit is stored in the drawing; switching here also sets the default for new drawings.
- "Background" (背景): a button reading "Dark" (黒) or "Light" (白). Every line type switches to its colour for that background. Each page load starts dark.
- "Hide filled shapes" (塗り図形を非表示), "Hide locked shapes" (ロックした図形を非表示), "Hide unlocked shapes" (ロックしていない図形を非表示). Hidden shapes cannot be selected or snapped to. All three go back to off when a drawing is opened.

Grid and snap controls are not here: they are in Settings › This drawing.

## Settings dialog

Every change applies at once and the only button is "Close" (閉じる). Escape, Enter (outside a text field) or a click outside also close it. It reopens on the tab last viewed. Except for "This drawing", settings are stored in this browser on this device.

### "Input" (操作)

| Option | Effect |
|---|---|
| "Mouse wheel behaviour" (マウスホイールの動作): "Auto (recommended)" (自動（推奨）) | Trackpad scroll pans, a mouse wheel zooms. A Magic Mouse counts as a trackpad, so it pans. |
| "Wheel = Zoom (pick this for Magic Mouse)" (ホイールでズーム (Magic Mouse はこちら)) | Every scroll zooms. |
| "Wheel = Pan (Magic Trackpad)" (ホイールでパン (Magic Trackpad 向け)) | Every scroll pans; Command + wheel still zooms. |
| "Trackpad sensitivity" (トラックパッドの効きの強さ) | 0.25× to 2× for trackpad and Magic Mouse; a notched wheel is unaffected. |
| "Reverse the pan direction" (パンの向きを逆にする) | Flips the direction a scroll pans the drawing (also in the print preview). For people whose two-finger scroll moves the drawing the opposite way, typically with the OS "natural scrolling" switched off. Zooming and Shift + wheel are unchanged. Off by default. |
| "Click pick radius" (クリックで掴む半径) | How far from a line a click still selects it (default 11.89 px). |
| "Add-to-selection radius" (追加選択の半径) | The same while Shift or Command adds to the selection (7.52 px). |
| "Drag pick radius" (ドラッグ判定の半径) | How close to a selected shape the move cursor appears (9.95 px). |
| "Show tool names" (ツール名を表示) | The name strip beside the left toolbar. Default on. |
| "Left toolbar order" (左ツールバーの並び) | ↑ ↓ per tool; the "Divider" (区切り線) moves too. Applies immediately. "Restore default order" (既定の並びに戻す). |
| "Ignore Apple Pencil slip on lift" (Apple Pencil を離す時のずれを止める) | Default on. |
| "Show the snap-release hint" (吸着解除の案内を表示) | The green strip at the bottom of the drawing saying Command releases snapping. Default on. |
| "Show the loupe" | Default on. |
| "Modifier pad position (pen / touch)" (修飾キーパッドの位置（ペン/タッチ）) | "Left" (左) or "Right" (右). |

### "Stitching" (ステッチ)

- "Stitch pitch choices" (縫い穴のピッチの候補): the pitches the Stitch tool offers, as chips with ×. Type a value, choose mm or in, press "Add" (追加). Inch irons such as 5/32in keep their unit. The last one cannot be removed. "Reset to defaults" (既定に戻す).
- "Iron blade counts" (目打ちの刃の本数): the tooth counts offered for the manual iron, per iron type ("Diamond" (菱目), "European" (ヨーロッパ目), "Flat" (平目), "Round" (丸目)), 1 to 20. "Reset all to defaults" (すべて既定に戻す).
- "Line type of stitch lines" (ステッチラインの線種): chips 1 to 10, one chosen, 4 by default. When the two points picked with the Stitch tool are joined by more than one route (a stitch line and a pocket's edge crossing at the same two points), the holes follow the route made of this line type alone. With one route only, its line type does not matter. Pressing the chosen number again means no preference.

### "Display" (表示)

| Option | Effect |
|---|---|
| "Dim shapes on layers other than the active one (as on the desktop)" (アクティブレイヤー以外の図形を薄く表示（デスクトップ版と同じ）) | Default on. Screen only. |
| "Click / box selection picks only the active layer (hold Alt for all layers; as on the desktop)" (クリック・矩形選択はアクティブレイヤーの図形のみ（Alt 押下で全レイヤー。デスクトップ版と同じ）) | Default on. |
| "Default unit" (既定の単位) | The unit of new drawings. Does not touch the open drawing. |
| "Invert Y axis (up = positive)" (Y軸を反転（上がプラス）) | Flips the ruler numbers, cursor read-out and "Go to" only. Shapes do not move. |
| "Show the recording panel" (操作記録パネルを表示) | Default off. Also Option + Command + O. The column appears only if the drawing carries recorded steps or the account may record. |
| "Show the players' speech bubbles" (対局の吹き出しを表示) | Bubbles when AIs take turns in the tab. |
| "Show the screen tour" (画面ツアーを見る) | Closes Settings and runs the tour again. |
| "Rebuild thumbnails" (サムネを作り直す) | Redraws cloud and Guild thumbnails (asks; needs sign-in). Drawings are not changed. |
| "Pour leather (bucket)" (革を流し込む（バケツ）) › "Walls" (壁にする線種) | Chips 1–8: bright = that line type stops poured leather. Default: 4, 6 and 7 are not walls. |

### "This drawing" (この図面)

Saved with the drawing; a new drawing starts from the defaults.

| Option | Effect |
|---|---|
| "Spacing" (間隔) | Stored grid spacing, default 5. The grid lines on screen follow the zoom, not this number. |
| "Show Grid" (グリッド表示) | Same as the G key. Off also stops grid snapping. |
| "Snap" (スナップ) | Same switch as "SNAP ON" in the status bar. Off stops all snapping, shape points included. |
| "Snap Spacing" (スナップ間隔), presets 0.1 / 0.5 / 1 | Default 0.1 mm. It is the distance an arrow key moves the selection (Shift + arrow is always 0.1 mm). It does not set the grid-snap step. |

### "Drawing check" (検図)

"Show warnings" (警告を表示), "Hide the bar when there are no warnings" (警告が無い時はバーを隠す), one chip per warning kind, and "Duplicate detection" (重複図形の判定) › "Tolerance for duplicates" (重複とみなす許容差) (default 0.05 mm; same type, layer and line type). See the next section.

### "AI"

| Option | Effect |
|---|---|
| "How to use it (connecting and asking)" (使い方（つなぎ方・頼み方）) | Opens the help page in a new tab. |
| "Let an AI drive this tab" (AI からの操作を受け付ける) | The switch. This tab only, and only while it stays open; one tab per account, so switching it on elsewhere moves the connection. The line below reads "Connected" (接続済み), "Disconnected" (切断), "Connecting…" (接続しています…) or "Another tab took the connection" (別のタブが接続を引き取りました). |
| "Caption" (表示名) | While connected, the browser tab title starts with "MCP:" and this text (20 characters). |
| "Copy connector URL" (コネクタの URL をコピー) | Copies the address to enter as a custom connector in the AI app. No token is needed; the first connection asks to sign in and approve. |
| "AIs you have allowed" (許可した AI) | Each with "Revoke" (解除); it stops working within about a minute. |
| "Copy the guide for AI" (AI 向けガイドをコピー) | Copies the core guide with a short instruction, to paste into any AI chat. No connection needed. "Open the guide" (ガイドを開く) opens it instead. |
| "Allow AI to save" (AI の保存を許可) | Default on. A connected AI may save new drawings into the cloud folder "AI output" only. |

Bonus Features › "AI connection (MCP)…" (AI連携（MCP）…) opens this tab.

## Drawing check

The app looks for flaws that are hard to see: on screen they are a fraction of a millimetre, but they break stitch paths, offsets and leather filling. Shapes on hidden layers, text, stitch holes and dimensions are not checked.

| Kind | Meaning | Repair |
|---|---|---|
| "Off-axis" (軸ずれ) | A straight line within 0.5° of horizontal or vertical, but not exact. | One end moves so the line is exact. |
| "Gap" (隙間) | Two end points 0.05–0.2 mm apart: they look joined and are not. | An end point is moved so the shapes meet exactly. |
| "Overlap" (重なり) | One line runs slightly past the other and crosses it. | As for a gap. |
| "T-junction" (T字) | An end falls just short of, or just past, the middle of another line. | As for a gap. |
| "Zero size" (大きさ0) | An invisible shape collapsed to a point. | It is deleted. |

**Warnings are off by default.** While the check finds something, only ⚠ and a count show in the status bar. Clicking it turns the warnings on: rings appear on the drawing and a bar appears at the top centre. The view does not move.

The bar:
- ◀ "Previous warning" (前の警告へ) and ▶ "Next warning" (次の警告へ): zoom to one warning (about 10 mm across) and show its kind and measurements. The counter reads the total, then "3 / 12". Stepping wraps round.
- "Fix this warning" (この警告を直す): enabled only after stepping to a warning. The neighbouring shape may move too. One Undo. It may answer "Cannot be fixed on its own. Needs the whole-drawing repair" (1つずつでは直せません。図面全体の一括修復が要ります) — typical for a chain of arcs.
- "Repair whole drawing" (図面全体を直す): solves every end that should meet, every near-axis line and every T-junction together, and deletes zero-size shapes. A toast reports the count before and after. **One Undo takes the whole repair back.** If it did not settle, pressing again may reduce the count further.
- ⚙ "Which warnings to show…" (表示する警告の種類…): opens Settings › Drawing check. Clicking a chip there mutes that kind (the chip keeps its count).
- × "Hide warnings" (警告を隠す): turns the warnings off again.

With the mouse, right-clicking a warning ring in any tool offers the same two repairs.

When the drawing is clean the bar hides itself, unless "Hide the bar when there are no warnings" is unticked. Advise the whole-drawing repair before stitching or filling leather on an imported or older drawing, and tell the person that end points will move by fractions of a millimetre.
