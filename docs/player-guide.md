# Playing EC Quest

[Play EC Quest](https://ec-quest.kiran-turbatmath.chatgpt.site/) · [Back to the project](../README.md)

## Start your first lesson

Start with **Quest map → Start level**. Choose a numbered stop or the crown for level 13. The list view and search button find individual lessons. Press `/` on the map to search. Press Escape to close a dialog or leave the expanded map. Zoom in to pan by dragging or swiping.

Each of 94 lessons has five stages. Understand explains the concept. Visualize lets you trace a decision. Experiment previews a copy of the configuration. Challenge checks your judgment. Build tests workbook settings and saves successful decisions. Review the interview prompt and official reference on each lesson page.

A lesson awards 50 XP once. Each level also has a boss worth 150 XP. Complete all lessons and the boss to mark a level complete. Each of the two capstones is worth 500 XP. Missed questions appear under **Challenges → Revision mode** for 10 XP per resolved topic. Expired timers never lock a case. The timed badge requires completing a mission or successful practice set before time expires. Review your badges and career rank through the XP counter.

## Studio

The regular Studio saves changes as you work. It opens with deliberate errors to diagnose. **Run tests** explains failures and links to repairs. The sandbox starts with a temporary copy. Switching screens discards sandbox changes and unfinished mission drafts. Passing a mission applies its settings. Make experimental changes in the sandbox if you want to keep your saved setup.

- Connect the department to a division by dragging it onto a target or activating a target with the keyboard. Compare the resulting assignment with the position and hiring form.
- Configure the badge example in MDF objects. Save the badge to inspect a record against the object design.
- Check direct reports and peers in Permissions. Test the hours rule with blank, negative, 40 and 41. Review the steps, site resolution and trigger under Workflows.
- In **Hire Priya**, enter the fictional details shown in the brief. Open each failing workbench, repair its checks and return to submit. Run the decisions as both reviewers. A rejected case can be resubmitted. Editing linked data reopens the draft. The previous approved snapshot remains visible until replaced or reset.
- Compare Sam’s assignment on June 30 and July 1, 2027. Explore other transactions in the same timeline. Each scenario starts from Sam’s January record. Saving stores the latest simulated snapshot.
- Try the invalid import. This teaching parser accepts four plain columns, unique IDs of the form N123, HR or ENG department codes and ISO dates on or after January 1, 2027. Embedded commas, quoted CSV and real SAP templates are outside its scope.
- Workbook holds the course decisions that do not need a dedicated workbench. Use the section selector in free practice. Use **Challenges** for the full boss and capstone catalog.

Progress, last lesson stage, revisions, settings and regular Studio data are stored under `ec-quest-v1` in browser local storage. They are scoped to the browser and origin. Changing hosts or moving a local file can start a new save. Browser policies can restrict storage for local HTML. Use a consistent HTTP origin for reliable persistence. There are no accounts, tracking services, external game APIs or cloud saves. The player menu offers avatar selection, badge details, theme controls in the header and a confirmed progress reset. Clearing site data also removes progress. Use fictional data only.

## Sharing the game

Choose **Share** in the header to copy the public link or download the [QR code](../src/assets/ec-quest-qr.png). On compatible phones you can also open the device’s share menu. The link always opens the public game. It carries no player data.

## Playing offline

If you downloaded the game bundle, extract it and open **EC-Quest.html** in a browser that allows local JavaScript. If the browser restricts local files, put just that HTML file in an empty folder and run the following command there.

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open <http://127.0.0.1:4173/EC-Quest.html>. A source checkout has a separate [development setup](../README.md#run-locally).
