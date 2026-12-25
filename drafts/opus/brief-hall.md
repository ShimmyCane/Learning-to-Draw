# The Long Hall (LD-K10, type 10) → `drafts/opus/hall.js`

Standing at the end of a great castle hall. **Rule: every line going away runs to one point, the keyhole in the far door.** The child finishes the right side of the hall, then invents who made the footprints.

**Depth helper. Use it for every point of the hall:**
`const at = (X, Y, Z) => { const t = 1 / (1 + Z); return [425 + 370 * X * t, 480 + Y * t]; };`
X: −1 left wall, 1 right wall. Y: 530 floor, −285 ceiling. Z: 0 nearest, 3 the far wall. The point is (425, 480). Things at larger Z get smaller by themselves.

**Draw in this order.** Far wall (Z = 3), then everything from Z = 3 forward to Z = 0, so near things cover far ones.
- Far wall: a tall arched double door, planks, hinges, and a heart-shaped keyhole exactly on the point (425, 480).
- Floor: tiles. Lines along the hall at X = −1, −0.6, −0.2, 0.2, 0.6, 1 and across at Z = 0, 0.25, 0.55, 0.95, 1.5, 2.2, 3. A small motif in every other tile on the left half only.
- Ceiling: a wooden beam across at each column.
- **Left wall, finished (1):** columns at Z = 0.1, 0.5, 1.0, 1.7. Each stands on the wall line X = −1, reaches in to X = −0.86, runs floor to ceiling, with a base, a capital and stone joints. Between columns: a hanging banner with a different sign on each (gear, heart, star), and a torch on each column. All points through `at`, so tops and bottoms slope to the keyhole.
- **Right wall, to finish (2):** the first column (Z = 0.1) complete, exactly the left one with X changed to +. For the other three only a dot at the floor and a dot at the ceiling for each edge. A thin dashed line along the tops and one along the bottoms, running to the keyhole, shows how. The first banner hangs blank.
- **The floor (3):** a trail of big strange footprints (three toes and a claw) from the front, starting near X = 0.1, Z = 0.05, walking to the door, getting smaller. Keep the near middle of the floor open so a creature can be drawn on it.
Numbers: 1 on the left, 2 on the right, 3 low in the middle, each in a white circle, clear of detail.

`how`: "" (none).
