# Worksheet generator

**First read `planning/preferences.md`**: what Jimmy likes now, and what to repeat.

Give this file to Claude with one line: *"Make a sheet from this: [an idea, or a number from the list of 200]."*
It is built from fourteen drafts that Jimmy did not like, though the ideas behind them were right. So it puts choosing first and polishing last.

Ideas: [`gear-wars/worksheets.md`](gear-wars/worksheets.md) · Why these rules: [`gear-wars/lessons.md`](gear-wars/lessons.md)

## The five steps
**Stop at every 🛑 and wait for Jimmy's answer. Never finish a drawing nobody has chosen.**

### 1. The idea, in three lines
- **What we see:** one big scene, with a character or a strange object at its heart.
- **What is missing:** the most interesting part, left for the child.
- **What it teaches:** one thing about art.

It must pass all five:
1. The child draws for a long time, not solves and stops.
2. There is a character, costume, hat, creature, machine or place worth looking at.
3. Two finished pages would look completely different.
4. It teaches something they can use tomorrow.
5. There is a surprise or a joke.

If one fails, change the idea, not the details.

### 2. Three rough sketches 🛑
Three small, quick versions that differ in **composition**, not in detail: near or far, from above or the side, one huge thing or a crowd. Big shapes only. Show them side by side. Jimmy picks one, or none.

### 3. The look 🛑
Until Jimmy has approved a look, finish only **one corner or one figure** of the chosen sketch, in two different styles. Jimmy picks. Write the choice under "The approved look" below, and skip this step from then on.

### 4. The drawing
In this order, looking at a picture after each: silhouettes, big parts, detail, the child's empty space. Draw every figure alone and large before placing it.

### 5. The check 🛑
Go through the list at the end. Then print it, give it to a child, and say nothing. Note what they did first and where they stopped. Only then does it go on the site.

## The approved look
*None yet.*

## The page
- US Letter, upright, black and white, **one side only**. Drawing area: x 50–800, y 190–1020 on a page of 850 × 1100.
- One big picture, not three exercises. No instructions; a title is enough. Use 1, 2, 3 only when the order matters.
- At least half of the interesting space belongs to the child.
- Inspired by Gear Wars and by art history: an idea to start from, never a copy. Historical costume is treated with respect.

## The lines
| `k.WT` | mm | For |
|---|---|---|
| `edge` | 0.7 | the outline of the one main thing |
| `bold` | 0.5 | big things in front |
| `part` | 0.35 | the pieces of it |
| `small` | 0.25 | small figures, straps |
| `fine` | 0.18 | texture; far things, in grey |

- **Light:** nothing heavier than a pencil line, because the child draws over it. No solid black except pupils.
- **Curves are curves:** four or five points along each side, one point at a tip.
- **Straight things stay straight:** walls, beams, blades (`soft: false`). Decide shape by shape, never for a whole file.

## Faults that keep coming back
| Fault | Instead |
|---|---|
| Stick arms and legs, loose ends | Closed shapes with thickness |
| Small people | Draw them large, or leave them out |
| Lines showing through | Far things first; white shapes cover what is behind |
| Joins that poke out | Put the base under the part that covers it; zoom in |
| Mirrored eyes look apart | Both pupils move the same way |
| Everything finished, little left to do | Remove finished parts until the page asks for help |
| Tiny pictures inside a picture | Fewer, much larger |

## Who does what
- **Ideas, characters, faces, jokes:** Sonnet or stronger, with a short brief and room to invent.
- **Buildings, machines, patterns:** Haiku, with positions and sizes. It takes notes literally, so say where a rule stops.
- **Choosing:** Jimmy, at steps 2, 3 and 5.
- One round of notes. If it is still weak, go back to step 2 instead of polishing.

## The file
```js
module.exports = {
  rc: { cat: "K", type: 15, level: 2, title: "…", how: "", inspired: "Felix Gear Wars" },
  draw(k) { let s = ""; return s; }     // returns SVG
};
```
Save it as `drafts/<round>/<name>.js`, then draw it: `node tools/draft.js <file> <picture.png>`.
The drawing kit (`k.line`, `k.solid`, `k.ribbon` and the rest) is described in [`tools/make-sheet/INSTRUCTIONS.md`](../tools/make-sheet/INSTRUCTIONS.md). Where that file and this one differ, follow this one.

## The last check
- [ ] Someone looked at the whole page **and** zoomed in on every face, hand and join
- [ ] A person who has not read the idea can say what to do
- [ ] The empty part is the most tempting part
- [ ] The lines still look light on paper
- [ ] `tools/draft.js` passes (it only proves the margins, never that the drawing is good)
- [ ] Jimmy said yes
