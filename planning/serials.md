# Serials

Every image made so far has a serial that shows where it came from. Every drawing file (rough, riff, developed, older version, experiment, tide pool sheet) carries it small in the top right corner, so it is on screen and on paper (`tools/serial_stamp.js`). The First Sheets (`LD-` codes) are published and do not change: their serial is shown on screen only.

`<collection>-<idea>-<letter><version>`

- **Collection:** XW Expansion Wars, TP Tide Pools, FC Felix Continents, NS Clouds and Night Sky, DG Dice Games, TG Two-Player Games, GM Gear Machines, GW Gear Wars, EX Experiments, FS First Sheets.
- **Idea:** three digits, one number for each idea in a collection.
- **Letter:** A is the first rough; B, C and D are its riffs.
- **Version:** 0 is a rough or riff; 1, 2, 3 are the developed drawings, oldest first.
- **Child series:** `<parent's idea and letter>.<NN>-<letter><version>`. It stays in its own collection, but its serial starts with its parent's. The heart redraws of an older rough (such as Bounce) count as a child of that rough.

## Three examples

**The Oasis, one idea from rough to sheet**

| Serial | What it is | Grew from |
|---|---|---|
| `FC-004-A0` | The Oasis, the first rough | |
| `FC-004-B0` | Build an Oasis, riff B | `FC-004-A0` |
| `FC-004-B1` | Build an Oasis, first drawing | `FC-004-B0` |
| `FC-004-B2` | Build an Oasis, second drawing | `FC-004-B1` |

**Hat Shop, a game grown from Gear Duel**

| Serial | What it is | Grew from |
|---|---|---|
| `GW-027-D1` | Gear Duel, first drawing | `GW-027-D0` |
| `GW-027-D.05-A1` | Hat Shop, first drawing | `GW-027-D1` |
| `GW-027-D.05-A2` | Hat Shop, second drawing | `GW-027-D.05-A1` |

**The Deepest Well, a gear machine grown from a Gear Wars sheet:** `GM` is its collection, but the serial `GW-036-D.09-A2` says it descends from `GW-036-D` (Inside the Iron Hand).

## Keeping them

`node tools/build_library.js` (also run by `node tools/build_sketches.js`) gives serials to new images only, and prints them on the drawings (stamping again changes nothing). They are stored in `drafts/serials.json`, keyed by kind, name and version. A serial is permanent: never renumber or reuse one, and do not delete that file.
