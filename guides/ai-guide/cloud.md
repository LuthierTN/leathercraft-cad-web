# Leathercraft CAD Web — Files, cloud, Guild and lessons

- Part of: How to use Leathercraft CAD Web — a guide for AI assistants (core: https://cad.coffee-craft.net/guides/ai-guide.md)
- Guide version: 1.1.35
- Last updated: 2026-12-26
- This chapter over MCP: `lcad_guide` topic `app_cloud`

Read this when the question is about getting in (sign-in, trial, membership), about where a drawing lives and how not to lose it (autosave, tabs, files, the cloud), about the Guild (shared patterns, the board, publishing, translation), or about lessons and the welcome tour. Keys are written with Mac names; on Windows Command = Ctrl and Option = Alt.

## 1. Signing in, the trial, the Account dialog

**Signing in.** https://cad.coffee-craft.net opens on a sign-in screen. The only way in is "Sign in with Google" (Google でログイン). (The sign-in screen has its own texts, outside the app's label table, so the other labels of that screen are quoted here in English only.) On the first sign-in the person agrees to the Terms of Use and the Privacy Policy, then chooses a display name (it need not be a real name), and the app opens.

**The 30-day trial.** Someone who is not a member gets every feature for 30 days, counted from the day they first reached the sign-in screen. It happens once per person and needs no code. During the trial:

- the 👤 button at the top right opens the Account dialog, whose status box reads "Trial period" (お試し期間中) with the end date and the days left;
- in the last 7 days a message appears once a day when the app opens, saying how many days remain.

**After the trial.** The sign-in screen says the trial has ended and asks for an unlock code. The code changes every month: channel members find it in the pinned comment of the members-only video, supporters get it by mail. Under the code field, "Take out your drawings" lists the person's cloud drawings and downloads them as .lcad files, one at a time or all at once, so nothing is held hostage; the same files open again after unlocking. "Don't have an unlock code?" opens a request form for people who donated in the past. What the person published in the Guild stays there.

**The Account dialog** ("Account" (アカウント), the 👤 button). Its title line also shows the app version, the build id and the tab id; ask for these three when someone reports a bug. It contains:

| Part | What it is |
|---|---|
| Signed-in name and mail, "Sign out" (ログアウト) | |
| Membership status | "Trial period", "Membership active" (メンバーシップ会員（有効）), or "Member features are locked" (会員機能は未解除です). |
| "Unlock code" (アンロックコード) field and "Unlock" (解除) | Where a monthly code is typed. Links: "Open the members-only video" (メンバー限定動画を開く), "Join the membership" (メンバーシップに加入). Too many wrong tries block the field for about an hour. |
| "Display name in the plaza" (広場での表示名) | The name other members see. |
| "Badges" (バッジ) | "Country / region" (国・地域) and "Languages I can read" (読める言語). Both optional; they show next to the name in the Guild. The languages ticked here also decide in which languages the person may fix translations (section 6). |
| "About me & social" (自己紹介と SNS) | A short introduction and links, shown on the profile card. There is no avatar upload. |
| "Your track record" (これまでの実績), "Storage usage" (容量の使用状況) | Guild numbers; cloud and photo storage used. |
| "Delete my account…" (アカウントを削除…) | Asks to type DELETE, then asks once more. It removes cloud drawings, published patterns, photos and posts and cannot be undone. |
| Links at the bottom | "Release notes" (更新履歴), "Terms of Use" (利用規約), "Privacy Policy" (プライバシーポリシー). |

What is typed in this dialog is saved by itself when a field is left or the dialog closes. Escape closes it.

**The interface language is not in this dialog.** It is the dropdown in the header, left of the Guild button (tooltip "Language" (言語); on a narrow window it shrinks to a globe icon). The change applies at once.

**A newer build.** When a newer build of the app is published, a bar offers "Reload" (再読み込み) or "Later" (あとで). Reloading is safe: the drawing is autosaved and comes back.

## 2. Autosave and tabs

The app keeps a draft of each tab's drawing inside the browser. It is written about 1.5 seconds after a change, every 30 seconds, when the tab goes to the background and when it closes. This is what brings the drawing back after a reload or a crash. It is not a save:

- it lives in this browser on this device only (another browser, another device or cleared browser data: gone);
- it is never written to the cloud or to a file; the cloud changes only on an explicit save;
- drafts are kept per signed-in account, encrypted, so a second person signing in on the same browser does not see them;
- the last one or two seconds before a tab is closed can be lost.

Tell people to save to the cloud or to a file when the work matters, and treat the draft as a safety net.

**One draft per tab.** Each tab has its own draft, so two tabs never overwrite each other.

| How the tab was opened | It starts with |
|---|---|
| The only tab, or a reload | That tab's own drawing, as it was. |
| File › "New tab" (新規タブ) | A blank drawing; the first tab is left as it is. |
| A second tab opened by hand (address bar, bookmark) while one is open | A blank drawing. |
| The browser's "Duplicate tab" | A copy of the drawing as it is at that moment; from then on the two are independent. |

**"New" is not "New tab".** File › "New" (新規), also Command + N, replaces the drawing in this tab with an empty one, after asking about unsaved changes, and returns to the Select tool. "New tab" opens another tab and asks nothing.

**The unsaved-changes question.** "Unsaved changes" (未保存の変更): "Save the current changes?" (現在の編集内容を保存しますか？) with "Yes" (はい), "No" (いいえ), "Cancel" (キャンセル). Enter means Yes, Escape means Cancel. It appears before New, before opening a file or a cloud drawing, before importing a .lcc and before opening a Guild pattern. Yes saves where the drawing lives (the cloud for a member, a file otherwise); if that save is cancelled, the action is cancelled too. Closing or reloading a tab with unsaved changes brings only the browser's own "leave site?" prompt.

**Drafts left behind by closed tabs.** A closed tab cannot clean up, so the draft of an unsaved drawing stays. The next time a tab opens blank and such drafts exist, a list appears: "Drawings left from before" (前に開いていた図面が残っています), with a thumbnail, name, shape count and time for each, and per row "Open" (開く) (this tab takes the draft over) and "Delete" (捨てる); "Start a new drawing" (新規作成) leaves them for later. This list does not close on Escape or a click outside: one of the buttons must be used. Drafts of drawings that were already saved to a file or the cloud are not listed. There is no button that opens this list on demand (the file panel once had a "Tab drafts" button; it was removed, although one message still mentions it): to see it, open a blank tab with "New tab".

**Messages worth knowing.**

- "This tab could not be autosaved (the browser's storage is full)…": save to a file or the cloud before closing.
- "The autosave key could not be fetched, so autosave is paused…": the connection dropped at start-up; autosave resumes by itself when it returns.
- The app cannot be opened offline. A tab that is already open keeps working and autosaving if the connection drops.

## 3. The File section

Top to bottom (right panel, "File" (ファイル)):

| Button | Does |
|---|---|
| "New", "New tab" | Section 2. |
| "Print" (印刷) | The print dialog (output chapter). |
| "Properties" (プロパティ) | About this drawing: overall size, shape, hole and layer counts, unit; cloud folder, version and size; description and tags; publication; origin and license. Clicking the drawing's name in the status bar opens the same dialog. |
| "Cloud" (クラウド) group: "Open from cloud" (クラウドから開く), "Save to cloud" (クラウドに保存), "Save to cloud as…" (クラウドに名前付き保存), "Publish to plaza…" (広場に公開…), "Browse the Guild…" (ギルドで探す…) | Members only (a running trial counts). For anyone else the whole group is hidden. |
| "Files on this device (.lcad)" (手元のファイル (.lcad)) group: "Open file (.lcad)" (ファイルを開く (.lcad)), "Save to file (.lcad)" (ファイルに保存 (.lcad)), "Save to file as… (.lcad)" (ファイルに名前付き保存 (.lcad)) | Local files, below. |
| Desktop app (.lcc), Export, Import, "Repository", "Draw Boundary" | Output chapter. |

Keys: Command + S saves where the drawing lives (the cloud for a member, otherwise a file) and a message says which; Command + Shift + S is the "as…" version; Command + O opens the local file picker; Command + N is New. These keys do nothing while the cursor is in a text field.

**Local .lcad files.** .lcad is the web app's own format and holds everything: shapes, layers, the memo, print layout, a recording if there is one. "Open file (.lcad)" replaces the drawing in this tab. "Save to file (.lcad)" never touches the cloud. In a browser with a save dialog (Chrome and Edge), the first save asks where to put the file and later saves overwrite that file silently; in other browsers every save is a new download. A file opened from a desktop .lcc is never written back to the .lcc.

**Read-only state.** A pattern opened from the Guild with "Open read-only" cannot be edited, saved, published or exported; each attempt shows "This is a read-only pattern: it cannot be edited, saved or exported (replay and print are fine)." (閲覧専用の型紙です。編集・保存・エクスポートはできません（再生・印刷は可）。). The drawing's name in the status bar shows that it is read-only, with the title and the author. It ends when another drawing is opened or New is pressed.

## 4. Cloud save and open

**Saving.** The first "Save to cloud" of a drawing opens the "Save to cloud" dialog (the same as "Save to cloud as…"). After that, "Save to cloud" overwrites the same cloud drawing without a dialog and a message gives the new version number; with no changes it says so and makes no new version.

**Only two versions are kept: the current one and the one before.** In the "Open from cloud" dialog select exactly one card and press "History" (履歴): it lists them; opening the older one and saving makes it current. Saving twice over a mistake makes the good version unrecoverable, so for a risky change use "Save to cloud as…" under a new title first.

**The dialog** has a folder tree on the left, drawing cards in the middle, a details column on the right and buttons along the bottom. It reopens in the folder it was last closed in. Drawings are listed newest first; there is no search box and no sort choice, only "Filter by tag" (タグで絞り込み).

| To do this | Do this |
|---|---|
| Open a drawing | Click its card and press "Open", or double-click it. In "History", the same on a version. |
| Save as | Type "Title" (タイトル), optionally "Tags" (タグ) and "Description" (説明（メモ）), go to the folder, press "Save" (保存). |
| Make, rename, delete a folder | "New folder" (新規フォルダ), "Rename folder" (フォルダ名変更), "Delete folder" (フォルダ削除). Deleting a folder deletes the drawings inside it, sub-folders included, after one confirmation. |
| Select several drawings | Command + click cards, tick their checkboxes, or "Select all" (すべて選択). |
| Move drawings | Drag them onto a folder in the tree, or "Move" (移動), which asks for the destination. |
| Rename, tag, delete | "Rename" (名前変更), "Tags", "Delete" (削除). Delete is permanent, history included; there is no trash. |
| See details | Select one card; "Properties…" (プロパティ…) in the right column opens the full sheet. |

Pitfalls:

- **Overwriting by title.** In "Save as", clicking an existing card puts its title in the title field. Saving under a title that already exists in that folder asks whether to save over it; answering yes replaces that drawing (its previous version is still in History, once).
- **Two tabs, one cloud drawing.** When the same cloud drawing is open in another live tab, saving asks before overwriting, because the other tab's edits would be lost.
- **Quota.** 100 MB of drawings per account; a message asks to delete old drawings when it is reached.
- Escape or a click outside the dialog cancels it.

**System folders.** "Downloads" (ダウンロード) receives patterns copied from the Guild. "AI output" (AI出力) receives drawings saved by a connected AI, one sub-folder per day; an AI can only write there: a new drawing each time, or, when it saves the same pattern again after a fix, an update of the drawing it saved itself. It cannot read, open or overwrite any other drawing in the cloud.

**Tags** are the person's own filing labels. Under the tag field of "Save as", chips offer tags already used in the account and tags common in the Guild; click a chip to add or remove it. Using a Guild shelf tag means the pattern lands on that shelf if it is published later.

**"Description" is not the Memo.** The cloud "Description" belongs to the cloud drawing and becomes the plaza description when the pattern is published. It can be written in the Save-as dialog, in Properties under "Description and tags" (説明とタグ), and in the publish dialog; a drawing that is not in the cloud has none. Only the text in the current interface language is shown and edited; text in other languages is kept behind the scenes. The "Memo" (メモ) at the right end of the bottom bar is a different thing: free notes stored inside the drawing file itself.

**The Privacy folder mark.** In the dialog, the "🔒 Privacy" checkbox marks the folder being viewed (not the root), and everything below it. While "Hide Privacy folders" (Privacy フォルダを表示しない) at the top right is ticked (it is at first), a marked folder shows only as PRIVATE and cannot be entered. This is a blind for screen sharing and demo recordings, not a lock: cloud drawings are readable only by their owner anyway. To get in, untick the box.

**Thumbnails.** Every save draws the thumbnail. A drawing with leather from the Leather Simulator gets three pictures (line art, leather with lines, leather alone) and the card cycles through them. If thumbnails look stale or lack leather, Settings › Display › "Rebuild thumbnails" (サムネを作り直す) redraws them all.

## 5. The Guild

The Guild is the members' area (a running trial counts): a plaza of shared patterns and a board. Two ways in: the "Guild" (ギルド) button in the header opens it on the board; File › "Browse the Guild…" opens it on the plaza. A red number on the header button counts unread notifications.

Tabs: "Plaza" (広場), "Shared" (共有) (patterns shared privately with this person), "My published" (自分の公開), "Board" (掲示板), "Notices" (お知らせ), "Curation" (用語相談) (words the translator could not settle, where makers can explain a term), "Notifications" (通知).

### Browsing the plaza

- Search box (title, description, tags; press Enter), a tag field, and a sort list: "Newest" (新着順), "Most 👍" (👍 の多い順), "Most downloaded" (ダウンロードの多い順).
- Checkboxes: "Following only" (フォロー中のみ), "with steps only" (手順つきのみ) (patterns that carry a recording), "Official only" (公式のみ).
- **Shelves**: the chips above the list, "All" (すべて) first. A shelf is a tag the curator keeps there; clicking a chip filters by that tag. A pattern can stand on several shelves. Some shelves show only official patterns. Members cannot create shelves, but tagging a pattern with a shelf's tag puts it there. There are no folders in the plaza.
- **"Official" (公式)** is a badge only the curator can give (tutorials and the like). It is a filter, not a sort order.
- A search shows at most 40 patterns: narrow it with a tag or words when something is missing.

Click a card for its details: pictures, title, author, date, version, license, tags, description, photos of the finished piece, and "Credits" (クレジット) when the pattern derives from others.

| Button | Does |
|---|---|
| 👍 | Like. |
| "Follow" (フォロー) / "Unfollow" (フォロー解除) | Follow the author; "Following only" then narrows the plaza to followed authors. Two members who follow each other can share patterns privately. |
| "Copy link" (リンクをコピー) | A permanent link to the pattern. |
| "Open read-only" (閲覧専用で開く) | Opens it in this tab to look at, replay and print (section 3). |
| "Download to my cloud" (ダウンロード（自分のクラウドへ）) | Copies it into the cloud folder "Downloads" as the person's own editable drawing, then offers to open it. Greyed out when the author allows viewing only. The copy carries its credit and license automatically, but not the recording. |
| "Report" (通報) | Reports the pattern with a reason. |

Clicking an author's name opens a profile card with their introduction, links and rank: "Apprentice" (見習い), "Journeyman" (職人) with one to three stars, or "Master" (親方). Ranks grow from publishing, likes, downloads, followers and posts. There is no leaderboard.

**Comments.** At the bottom of a pattern's details, "Comments" (コメント): members can write and attach up to 4 photos (a photo of what they made is the usual thing). The publisher is notified. A comment can be edited for one hour. The publisher can close comments for a pattern; existing ones stay.

### The board

The board is where questions, problems and requests go, in any language. "New thread" (新しいスレッド) takes a title, a body, tags and photos. Ticking the bug / request / question box files it as feedback for the developer; this is the app's feedback channel. Posts can be translated in place, or copied with "Copy for AI translation" (AI 翻訳用にコピー).

### Publishing a pattern

File › "Publish to plaza…". A published pattern must also be in the cloud: an unsaved drawing is first asked where to save, and a cloud drawing with unsaved changes is saved over (after a confirmation). Then the dialog "Publish to the plaza" (広場に公開):

| Field | Notes |
|---|---|
| Title, "Description (memo)" (説明（メモ）), "Tags" | The description is the cloud Description of section 4. |
| "Photos of the finished piece" (完成品の写真) | Up to 4. |
| "Visibility" (公開範囲) | "Publish to the plaza (all members)" (広場に公開（会員全員）) or "Share with chosen members only (from your mutual follows)" (選んだ相手にだけ共有（相互フォローの相手から選択）). |
| "License" (ライセンス) | Must be chosen: "Free with credit (CC BY)" (クレジット表記で自由（CC BY）) (recommended), "Non-commercial only (CC BY-NC)" (非営利のみ（CC BY-NC）), "No derivatives (CC BY-ND)" (改変禁止（CC BY-ND）), "View only (no copying)" (閲覧のみ（無断複製禁止）). |
| "Allow other users to copy (download) it into their own cloud" (他のユーザーが自分のクラウドへ複製（ダウンロード）することを許可する) | Off means others can only open it read-only. Not available with "View only". |
| "Accept comments" (コメントを受け付ける) | On at first. |
| A statement that the work is the person's own or a permitted derivative | Must be ticked; "Publish" (公開する) stays disabled until this and the license are set. |

Things to tell the person before they publish:

- If the drawing carries a recording, it is published with it; there is no switch for that.
- A pattern made from a downloaded one inherits limits: a non-commercial source can only be republished as non-commercial or view-only, and a no-derivatives source cannot be republished in modified form.
- To update a published pattern, press "Publish to plaza…" again from the same cloud drawing. Under "My published" the person can "Hide" (非公開にする), "Edit description / tags / license" (説明・タグ・ライセンスを編集) or "Unpublish" (公開を取り下げ). Copies already downloaded by others are not affected.

### Translation

- **Titles, descriptions, tags, posts.** A reader sees them in their interface language when a translation exists, with "Show original" (原文を表示) / "Show translation" (翻訳を表示) to switch. Otherwise a "Translate into …" button asks for one. There are daily limits. The author writes in their own language only. A reader who spots a wrong translation can send a remark to the curator from the translation line.
- **Text inside a drawing.** When a pattern is opened read-only, its text shapes and the start of its memo are shown in the reader's language. The author's file is not changed. A button at the bottom right of the drawing switches: "Drawing text: show original" (図面の文字: 原文を表示) / "Show drawing text translated" (図面の文字を訳して表示). Measurements (numbers with units) are never translated, nor are multi-line or arched texts; the translation is squeezed to the width of the original text. Clicking a translated text opens "Fix the translation" (訳を直す), where a reader who has ticked that language under "Languages I can read" can send a better wording for the curator to review.
- Printing and exporting always use the author's original text, with one exception: a copy made with "Download to my cloud" from a CC BY or CC BY-NC pattern has the translated words written into it.

### Notifications

Replies to the person's threads and posts, comments and likes on their patterns, new followers, private shares and notices from the guild arrive under "Notifications", with a message "… new notification(s) (🏛 Guild → Notifications)". Because the header button opens the board, the person must click the "Notifications" tab themselves. "Mark all as read" (すべて既読にする) and "Clear notifications" (通知を消去) are there.

## 6. Recordings and lessons

A drawing can carry a **recording**: the list of steps by which it was drawn. It is stored inside the drawing (file, cloud, draft) and travels with a published pattern.

**Who records.** Only accounts the administrator has enabled for recording. For everyone else nothing is recorded, so never tell an ordinary member that their work is being recorded or that they can make a replay of it. Everyone can replay a recording that came with a drawing.

**The Recording panel** ("Recording" (操作記録)) is hidden at first. Settings › Display › "Show the recording panel" (操作記録パネルを表示), or Option + Command + O, adds it to the right panel, and then only while the drawing has steps. With it the person can:

- play: "▶ Play" (▶ 再生), which becomes "⏸ Pause" (⏸ 一時停止) and "▶ Resume" (▶ 続きから); step one at a time; rewind; click the progress bar to jump. Keys while the panel is shown: Space plays and pauses, Left and Right step, Shift + Left and Shift + Right go to the start and the end;
- set "Speed" (速度), "Gap" (ステップ間) between steps and "Camera" (カメラ);
- keep "Explain mode" (解説モード) on (it is at first) to see a hand press each control with a caption, or turn it off to have the steps simply applied;
- read the "Steps" (手順) list and click a row to jump there;
- make a numbered manual of the steps with "📄 Manual" (📄 手順書), as a printable PDF or as text.

During a replay the drawing on screen is a past state. A click on anything outside the Recording panel, the corner card and the view buttons ends the replay and the drawing returns to its finished state. Nothing is lost by that.

In the Guild, a recording replays only in a pattern opened with "Open read-only"; a downloaded copy does not include it.

**Lessons.** A lesson is a recording used for teaching: the app shows a step, then waits for the learner to do it. A drawing opens as a lesson when its author marked it so, or when it is a Guild pattern tagged tutorial or lesson (or the Japanese チュートリアル / 講習) opened with "Open read-only". The "Official" badge alone does not make a lesson. There is nothing to switch on: a moment after such a pattern opens, a card appears at the top left of the drawing with the author's opening words and the button "Start the lesson ▶" (講習を開始 ▶). The card does not appear on other drawings, so do not send people looking for that button; send them to a tutorial in the plaza ("Official only", or the tutorial shelf).

How a lesson runs, step by step:

| The card shows | Meaning | What the learner does |
|---|---|---|
| "PAUSED · Space to continue" (一時停止中 · Space で続行) and "Next" (つぎの手順) | The lesson waits at the start of a step. Nothing moves by itself. | Press "Show me ▶" (お手本を見る ▶) or Space. |
| "Watch" (お手本) | The app demonstrates the step. | Watch. |
| "YOUR TURN" (あなたの番) and "Your turn" (あなたの番) | The lesson waits for the learner to repeat the step. | Do it. "Again ↺" (もう一度 ↺) replays the demonstration as often as wanted. |

- A step that presses a control (a tool, a line type, an option) puts a gold ring on that control with "Press this" (ここを押してください). Another control gets "That is not the move the lesson made. Have another go." (手本と違うようです。もう一度どうぞ。).
- A drawing step is judged loosely: close is good enough. A wrong attempt is removed and the learner tries again; a right one is replaced by the lesson's own shape, so the drawing stays exactly on the lesson's track.
- If the learner has changed tool by accident (Escape does that), the card says which tool the step needs and offers a button to go back to it.
- "⏮ First step" (⏮ 最初へ), "◀ Step back" (◀ 1つ前へ) and "Step forward ▶" (1つ先へ ▶) move through the lesson; the Left and Right keys do the same. "Step forward ▶" is also the way to skip a step that will not work: the app does it.
- "Quit" (やめる) is always there. At the end, "Finish" (終了する) or "Start over ↺" (最初からやりなおす ↺). After quitting or finishing, the drawing shows the finished pattern and the card stays with "Play from the start ▶" (最初から再生する ▶).
- "Translate" (翻訳) on the opening card translates the author's words; "Show the original" (原文を表示) switches back. Clicking the words copies them.

Limits: a Guild lesson is read-only, so what the learner draws is practice and is not kept. Reloading the tab in the middle restarts the lesson. To keep an editable copy of the pattern, use "Download to my cloud" (the copy is a plain drawing, not a lesson).

## 7. The welcome tour

On a device where it has not been dismissed, the app opens with a short tour, but only over an empty drawing (never on top of restored work) and not when the person arrived through a Guild link. A welcome card (with a line about the trial for people on trial) is followed by seven highlighted stops: "Drawing tools" (描く道具), "Finishing tools" (仕上げる道具), "Tool settings" (ツールの設定), "Drawing area" (作図エリア), "Line types and layers" (線種とレイヤー), "Files" (ファイル), "Right panel pin" (右パネルのピン). "Next" (次へ) and "Back" (前へ) or the Right and Left keys move; Escape or "Close tour" (ツアーを閉じる) ends it. Nothing under the tour can be clicked while it runs.

The last card, "You are ready" (準備ができました), offers "Start the tutorial" (チュートリアルを開始), which opens the tutorial lesson the curator chose, or "Skip" (スキップ). If no tutorial is set, the tour points at "Browse the Guild…" instead.

The tour comes back on every start until "Don't show again" (今後は表示しない) is ticked or "Start the tutorial" is pressed. To see it again at any time: Settings › Display › "Show the screen tour" (画面ツアーを見る). For a beginner, the tour followed by the tutorial lesson is the best first quarter of an hour.
