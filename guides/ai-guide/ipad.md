# Leathercraft CAD Web — iPad, Apple Pencil and touch

- Part of: How to use Leathercraft CAD Web — a guide for AI assistants (core: https://cad.coffee-craft.net/guides/ai-guide.md)
- Guide version: 1.1.35
- Last updated: 2026-12-26
- This chapter over MCP: `lcad_guide` topic `app_ipad`

This chapter covers what is different when the app is used with a finger or an Apple Pencil instead of a mouse and keyboard: gestures, the pad that stands in for Shift / Command / Option / Ctrl, how the right-click menu opens, and what cannot be done by touch. Read it as soon as a person says they are on an iPad or a tablet. Key names are the Mac ones; on Windows, Command = Ctrl and Option = Alt. With a keyboard attached to the tablet, every keyboard shortcut of the other chapters works as written.

## Finger and Pencil

- One finger, or the Pencil, is the pointer: a tap is a click, a drag is a drag. Every tool works the same way as with a mouse.
- The Pencil is handled separately from fingers and more precisely. While the Pencil touches the screen, and for 0.7 s after it was last seen, a single finger touch is ignored, so a resting palm does not draw. Two-finger gestures are also ignored while the Pencil is down: lift the Pencil, then pinch.
- The app switches its touch aids on by itself after the first pen or finger touch on the drawing, and off again once a mouse is used on the drawing. There is no "tablet mode" switch.

## Gestures on the drawing

| Gesture | Result |
|---|---|
| Two fingers, move | Pan. |
| Two fingers, pinch or spread | Zoom about the point between the fingers. |
| Two-finger tap | Escape — exactly the Escape key: cancels the step in progress, then leaves the tool, then clears the selection. It fires about half a second after the tap. |
| Two-finger double-tap | Undo. |
| Three-finger double-tap | Redo. |
| Double-tap on empty space (finger or Pencil) | Back to the Select tool. A step in progress is cancelled, and a stray shape made by the first tap is undone. |
| Double-tap on a shape | A double-click: for example, selects the whole connected chain. If the spot is empty on the active layer but a shape of another layer is there, that layer becomes active. |
| Press and hold still for 0.5 s | A measuring ruler starts at that point (at the snap point, if one was caught). Keep the finger or Pencil down and drag to measure; it disappears on release. |

Pitfalls:
- The press-and-hold ruler works in every tool and **cancels a drawing step in progress**. A person who rests the Pencil on the screen for half a second while thinking loses the step. Moving more than a few pixels within the half second prevents it.
- A tap must be short and still. Two fingers that slide are a pan, not Escape.
- A three-finger single tap does nothing.
- Undo while a shape is half drawn cancels that shape first.

## The modifier pad

After a pen or finger touch, a small pad appears at the edge of the drawing, on the left by default. It replaces the keys a tablet does not have.

- Four buttons, each a key symbol with its name in small letters underneath: shift, cmd, option and ctrl. Below them are icon-only buttons for undo, redo and delete. Tap one (or several) to switch it on; it turns blue. The next action on the drawing is done as if those keys were held. Then all of them switch off by themselves.
- After a tap they stay on for about a third of a second more, so a double-tap in the same spot gets the modifier on both taps (cmd + double-tap adds a connected chain to the selection).
- Panning and pinching do not use them up.
- Below a divider: Undo, Redo and a bin that deletes the selected shapes (there is no Delete key). Each is dimmed when it would do nothing.
- Drag the handle at the top of the pad to move it up or down. To put it on the other side: Settings › Input › "Modifier pad position (pen / touch)" (修飾キーパッドの位置（ペン/タッチ）), "Left" (左) or "Right" (右).

Examples of what a manual written for the mouse means on a tablet:

| Written as | On a tablet |
|---|---|
| Shift + click (add to the selection) | Tap shift on the pad, then tap the shape. Or switch on "Multi-Select OFF" (複数選択 OFF) in the Select tool's top bar: it then reads "Multi-Select ON" (複数選択 ON) and every tap adds to the selection until it is switched off. |
| Hold Command to release snapping | Tap cmd (or ctrl) on the pad, then do the click or drag. |
| Option + click (pick a shape on another layer) | Tap option, then tap the shape. |
| Delete key | The bin on the pad, or the delete button in the Select tool's top bar. |
| Escape | Two-finger tap. |

The pad acts on the drawing only. It does not turn a tap on a line-type swatch into Command + click; see "Not available by touch".

## The right-click menu: the MENU chip

There is no right click, and press-and-hold is the ruler. Instead, while the Select tool is in hand and something is selected, a blue chip reading "MENU" (hard-coded text, the same in every language) sits just outside the top-right corner of the selection. Tap it: the selection's context menu opens under the chip, with the same entries as a right click.

- Submenus open with a tap on their parent row and close with a second tap.
- "Set as the rotate / scale pivot" (回転・拡大縮小の軸に設定) cannot use the click position, so it takes the last end point, crossing or centre that was tapped. That point is marked with a faint gold cross-hair ring while the Select tool is in hand: tap the point first, then select, then MENU.
- Nothing selected means no chip and no menu. Paste is the paste button in the Select tool's top bar; while the pasted shapes ride on the pointer, the flip and rotate buttons there turn them before they are placed.
- The chip is hidden while a paste is being placed. In the leather simulator it appears only with that mode's own Select tool.

In the Layers panel, press and hold a layer row for 0.5 s to open the layer menu.

## Numbers, text and tooltips

- **Number fields.** Tapping a numeric field with a finger or the Pencil opens a keypad instead of the system keyboard: digits, C, ±, backspace, ÷ × − +, = and "OK" / "Cancel" (キャンセル). It is a small calculator, so `120 ÷ 3` can be worked out in place. Press and hold near a numeric field opens it too. A mouse never opens it.
- **Text.** With the Text tool, tap where the text goes: a box opens on the drawing and the on-screen keyboard appears. Return makes a new line. To finish without a hardware keyboard, tap anywhere outside the box; that keeps the text. (With a keyboard: Command + Return.) Alternatively type the words in the "Text" (テキスト) field of the top bar first, then tap the drawing to place them, once per tap.
- **Tooltips.** Press and hold any button for 0.5 s: its tooltip appears and the button is not pressed when released. This is how to find out what an icon does.

## Apple Pencil hover

On iPads where the Pencil is sensed above the glass:
- A cursor is drawn under the hovering tip (an arrow in Select, a cross-hair in drawing tools), and previews follow it before the tip touches down.
- Hovering over the left toolbar opens the strip of tool names, as a mouse does.
- Hovering over a control in the top strip for about a third of a second shows its tooltip.
- Hovering over the strip at the left edge of the right panel opens the panel when it is unpinned.

Settings › Input › "Ignore Apple Pencil slip on lift" (Apple Pencil を離す時のずれを止める), on by default: when the tip rested before lifting, the small sideways slide at the moment of lifting is thrown away and the point where it rested is used. Leave it on; turn it off only if quick flicks land in the wrong place.

## The loupe

The loupe needs no key, so it works the same: while drawing or dragging an end point, hold the tip still near a snap point for a moment and a round magnifier opens there; move quickly and it closes. It can cover the spot under the hand. Switch it off with the loupe button in the Select tool's top bar or Settings › Input › "Show the loupe" (ルーペを表示).

## Screen space

- In a window 1280 px wide or less, the language dropdown becomes a 🌐 icon and the Guild button shows its icon only; under 1100 px the logo is hidden. Nothing is removed.
- The right panel takes a good part of a tablet screen. Tap 📌 on the strip at the panel's left edge to unpin it: the panel then closes as soon as the drawing is touched, and a tap on the strip brings it back.
- With the pad on the left, it slides aside while the tool-name strip is open.

## Printing, saving and exporting

The app has no tablet-specific path for these; they behave as the tablet's browser allows.
- Print: the Print dialog ends by calling the browser's own print sheet.
- "Save to file (.lcad)" (ファイルに保存 (.lcad)) and the SVG / DXF / PDF exports: where the browser has no "save as" picker, each save arrives as a download, so a second save makes a second file instead of overwriting. For work kept on a tablet, "Save to cloud" (クラウドに保存) is the simpler habit.
- "Open file (.lcad)" (ファイルを開く (.lcad)) opens the system file chooser.
- The "Copy" (コピー) button of the SVG export dialog appears only in browsers that can put an SVG on the clipboard; the app's own notes list Chrome and Edge on a computer, and Safari not.

## Not available by touch

- **Hover with a finger.** No tool-name strip and no hover tooltips; use press-and-hold for tooltips.
- **Right-click menus other than the selection's and the layer rows'.** The line-type swatch menu and Command + click on a swatch (hide a line type) have no touch equivalent. Instead double-tap the swatch, or tap ✎, and untick "Visible" (表示) in the editor. The right-click repair on a drawing-check ring is not reachable either; use the buttons of the drawing-check bar.
- **Keyboard-only shortcuts** without a keyboard: tool keys, 1–9 for line types, G, N and the rest. Everything they do has a button or panel control except the S-key ruler, which is the press-and-hold ruler here.
- **Wheel actions**: stepping a number field with the wheel, and the wheel's pan / zoom variants. Use the keypad and two fingers.
- **A finger while the Pencil is down.** It is ignored, so "hold a finger for Shift while drawing with the Pencil" does not exist; set the modifier on the pad first.
