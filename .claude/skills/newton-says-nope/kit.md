# The drawing kit

`public/kit.js` is loaded before your `story.js`, so everything here is ready to use. Don't change it.
The best way to learn it is to read the three finished episodes: `penny-from-skyscraper` (falling along a building),
`fall-through-earth` (space, a huge object, a tiny person) and `plane-door-mid-flight` (a cut-open machine, arrows, air dots).

## What your story.js gives
Your own drawing functions, then one function `scene(t)`. `t` is the time in seconds. It returns `{ cam, shake, act, top }`:
- `cam`: `C(x, y, zoom)`. That world point is in the middle of the screen, at 47% of the height.
- `shake`: 0 for still, 3-6 for speed, 12-26 for a hit. Let it fade: `20 * Math.exp(-(t - hit) * 4)`.
- `act(v)`: draws the world. `v` is the visible part: `x0, x1, y0, y1`. Always fill all of it with a background first.
- `top()`: draws the titles in screen pixels, after the world.

The usual start:
```js
function scene(t) {
  const s = cur(t), n = s.name, u = cl((t - s.at) / (s.len + .2)), A = (w, k) => at(n, w, k);
  let cam = C(0, 0, 1), shake = 0, act = () => { }, top = () => { };
  if (n === 'hook') { const k = A('could') - .15; cam = cm(C(0, -200, 1.6), C(0, -100, 1.9), u); act = v => { street(v, t); }; top = () => { big('COULD IT KILL?', 230, 128, '#ff5a40', pop(t, k)); }; }
  // one block for each scene in script.json
  return { cam, shake, act, top };
}
```

## Time
- `at('scene', 'word', k)`: the second when that word is spoken (k = 1 for the second time it appears). The word is written
  in small letters without punctuation. `A('word')` is the same inside the current scene. Start a picture or a title about 0.1 s before its word.
- `cur(t)`: the scene now, with `at`, `len`, `name`. `u` above runs from 0 to 1 through the scene.
- `ramp(t, a, b)`: smooth 0 to 1 between two times. `cl(v)`: keeps v in 0..1. `mix(a, b, u)`. `ease(u)`. `cm(camA, camB, u)`: mixes cameras.
- `pop(t, from, to)`: 0 to 1 for titles, quick in and out.
- `rnd(i)`: a fixed random number for i. **Never use Math.random or Date**: every picture must follow from `t` alone, because four programs each draw a part.

## Drawing (x to the right, y down, all colors as text)
| Call | Draws |
|---|---|
| `dot(x, y, r, color)` | filled circle |
| `box(x, y, w, h, corner, color)` | rounded rectangle, x and y are the top left |
| `path([[x, y], ...])` then `fill(color)` and/or `line(color, width)` | any shape |
| `seg([[x, y], ...], color, width)` | thick line with round ends |
| `arrow([x, y], [x, y], color, width, both)` | arrow with a dark edge |
| `cloud(x, y, size)`, `star(x, y, r)`, `sparks(x, y, t, n)` | cloud, hit star, sparks |
| `sky(v, topColor, bottomColor)` | background |
| `shade('#rrggbb', -0.3)` | darker (or lighter, +) color |
| `g` | the canvas 2D context, for anything else. Use `g.save()` and `g.restore()` |

The look: strong flat colors with a dark `'#15120f'` outline of 6 to 10 pixels. Draw the shape bigger in the dark color
first, then in its own color on top.

Names that the kit already uses, so don't declare them at the top of your file: `Q W H cv g K PI cl ease mix ramp rnd T S tile at
path fill line seg box dot joint COATS SKIN HATS person shade font V scr pill tag big arrow captions pop C cm cur sky cloud star frame`.
`sparks` and `streaks` are not in the kit: copy them from an episode when you need them.

## The person
`person(x, y, pose, options)`: y is the floor under the feet. A person is 330 units tall at size 1.
- Poses: `stand walk run crouch jump float sit lie`. `walk` and `run` move the legs, and you move x.
- Options: `t` (always give it), `s` size, `dir` 1 right or -1 left, `i` look number (use 1 or 4: no beard), `lamp: 0` (always, or it
  has a mine lamp), `hair: '#3a241a'` (always, or it has a helmet), `long: 1` long hair, `coat`, `pants`, `worry: 1`, `h1` and `h2`: hand positions
  from the feet, such as `[112, -205]`.
- Hero of the channel: `{ i: 1, lamp: 0, hair: '#3a241a', coat: '#d9482f', pants: '#2f4a78', t }`.
- To turn a person, use `g.save(); g.translate(x, y); g.rotate(a); person(0, 0, ...); g.restore();`

## Titles
- `big('TEXT', y, size, color, pop(...))`: a large title. First line at y 215 to 240, a second line at about 360. 6 to 18
  letters, size 100 to 190. One title at a time. White `#fff`, yellow `#ffd23c`, red `#ff5a40`, green `#7ddc7a`, blue `#8fe3ff`.
- `pill(x, y, 'TEXT', { size, a: pop(...), bg, fg })`: a label at a screen place. `tag(x, y, ...)`: the same at a world place.
- `scr(x, y)`: world place to screen pixels.
- Captions are automatic: they cover y 1460 to 1600. Keep the important things between y 420 and 1400 of the screen.

## Sound: sfx.py
Python lines that run inside `sound/sound.py`. The voice and a quiet drone are automatic. Use 6 to 14 effects, each on its word.
- `at('scene', 'word')`, `at('scene')`, `end('scene')`: times.
- `add(F, sound, time, volume)`. Sounds: `thud()` (0.5-1), `whoosh(seconds)` (0.05-0.13; `whoosh(d, 0)` slows down), `clang()` (0.1), `tap()` (0.14), `blub()` bubble (0.15),
  `ring([(hz, amount), ...], seconds, decay)` (0.1), `env(band(seconds, lowHz, highHz), fadeIn, fadeOut)` noise (0.05-0.12), `motor(seconds, hz)` (0.05), `alarm(seconds)` (0.03).
- Ready ones: `nope(t)` low buzz for the NOPE, `chime(t)` good news, `ding(t)` coin, `wind(from, to, volume)` (0.015-0.03).
