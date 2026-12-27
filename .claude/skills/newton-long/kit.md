# The kit for long videos

First read `.claude/skills/newton-says-nope/kit.md`: time, drawing, person and sound helpers are the same. This page is only what is different or new.
The files are `long/public/kit.js` (basic), then `long/public/parts.js` (ready drawings), then your `lib.js`, `one.js`, `two.js`, `thumb.js`. Don't change the first two.

## The screen
1920 x 1080. The camera point is in the exact middle. At zoom 1 you see x from -960 to 960 and y from -540 to 540.
Captions sit at y 1000 (up to 7 words). Titles: top line y 90 to 140, or a left or right column.
- `big('TEXT', y, size, color, pop(...), x, maxWidth)`: x is the middle of the text (960 if left out). For the left column use `LX` (480) and width 740, for the right about 1590 and 560.
- `label('TEXT', x, y, size, color, 'left' | 'center' | 'right', weight)`: plain small text on a panel, no outline.
- `pill`, `tag`, `arrow`, `scr` as before.

## Scenes
You don't write `scene(t)`. Write one function for each scene name of the script:
```js
SC.air4 = (t, s, u, A) => { const k = A('years') - .1; return { cam: cm(EL, C(-520, 0, .62), u), shake: 0, act: v => { space(v, t); earth(t); hero(0, -300, t); }, top: () => big('ALMOST 2 YEARS', 180, 100, YEL, pop(t, k), LX, 740) }; };
```
`t` time, `s` the scene (`s.at`, `s.len`), `u` 0 to 1 through the scene, `A('word', k)` the time of a word in this scene (it stops with an error when the word isn't there). `cam`, `shake`, `act`, `top` may be left out.
Give objects the same place at the end of one scene and the start of the next when the place is the same.

## Ready drawings (parts.js)
Colors: `INK YEL RED GRN BLU ORG`. Names already used: `RE HW INK YEL RED GRN BLU ORG SC ME SUIT HEADS hero stand space LAYERS earth penguin fish label ICON tick cards chapter pipe depthColor lines air ground sparks scene EL EM LX num`.
| Call | Draws |
|---|---|
| `stand(x, floor, t, { pose, s, dir, suit, worry, h1, h2, hold })` | the hero on a floor. `suit: 1` is a space suit. Poses: `stand walk crouch jump sit float` (`run lie` only without the suit) |
| `hero(x, y, t, 'float', { s, suit, rot, worry, dir })` | the hero in the air, x and y are the middle of the body |
| `space(v, t)` | stars |
| `earth(t, { R, rot, hole: 0, pipe, moon, eq, sea, trees })` | the cut-open Earth (or Moon) at 0,0, radius `RE` = 700. `hole: 0` without the tunnel |
| `ground(v, t, { kind: 'grass' or 'north' or 'south', hole: 0 })` | sky, ground, floor at y 0. `hole: 0` without the tunnel mouth |
| `pipe(v, t, { off, mi, wall, liquid })` | inside a shaft, walls run past as `off` grows |
| `lines(t, speed, n, alpha, width, direction)`, `air(v, t, n, speed, width, color)`, `sparks(x, y, t since the hit)` | speed lines, air dots or bubbles, sparks |
| `fish(x, y, s, color, dir)`, `penguin(x, y, s)` | animals |
| `chapter(t, s, number, 'NAME', 'icon')` | a yellow chapter card in the first 2.3 s of a scene, in `top` |
| `cards(t, y, [4 times], [solved times], [4 names], [4 icons])`, `tick(x, y, a)` | four problem cards, a green tick |
| `ICON` | `rock heat air spin what`. Add your own in lib.js: `ICON.water = (x, y, t) => {...}`, about 120 wide |
| `num(12345)` | `12,345` |

Draw everything else yourself in `lib.js`. The example shows a speed panel (`hud`), a graph (`SC.grav4`), a map (`SC.mid3`), a race (`race`), a train, Newton with an onion, a half pipe. Copy and change them.
Use a new world for a new topic. Don't put the Earth with a tunnel into a video that has no tunnel.
Never use `Math.random` or `Date`: 32 programs each draw a part.

`thumb.js`: `SC.thumb = () => ({ cam, act, top })`, one still picture without captions.

## Sound: sfx.py
All helpers of the Shorts kit, and `pop(t, g)` small pop, `wo(t, seconds, g, rise)` whoosh, `hit(t, g)` impact, `boom(t)` start of a chapter, `beeps(from, to, step)`. 60 to 100 sounds in the video, each on its word. Quiet is better than loud.

## Music: music.py
`bed(from, to, chords, bpm, style, volume)`: soft made music under the voice, one call for each part or group of parts, together from 0 to `T['total']`, with a gap of about half a second between them.
Styles: `'curious'` (84-96 bpm), `'drive'` (100-116, for speed and danger), `'happy'` (104-112), `'still'` (70-80, no beat, for wonder; volume 1.3-1.5). Chords: `AM F_ CC GG DM EM`, four in a list, such as `[AM,F_,CC,GG]`.
Change the music when the mood changes, and use `'still'` at least twice.
