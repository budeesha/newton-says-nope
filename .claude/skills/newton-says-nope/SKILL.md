---
name: newton-says-nope
description: Make a 35-50 second vertical 2D cutaway Short for the channel Newton Says Nope, answering one "What if...?" or "Can you...?" physics question with a checked answer. Use for "make today's physics videos", the daily scheduled run, or a new video in this series. GitHub renders it; the owner's uploader posts two a day, 2 hours apart.
---

# Newton Says Nope

The long 16:9 videos have their own skill, `newton-long`. Never touch the folder `long`.

One question, one true answer, about 40 seconds. A narrator, big captions, a cut-open 2D drawing that shows what the voice
says, and usually "Newton says nope" at the end. You write small files, GitHub makes the voice, sound and pictures.

| Path | What it is |
|---|---|
| `episodes/<topic>/` | One video: `script.json`, `story.js`, `sfx.py`, `texts.json`. Finished ones are examples and the list of used topics |
| `older-topics.txt` | More used topics |
| `.claude/skills/newton-says-nope/kit.md` | The drawing and sound helpers. Read it fully before writing |
| `request.json` | What GitHub makes when you push |
| `posts/<slot>.json` | The hand-over file. The uploader posts a video only when this exists |

Change only `episodes/<your topic>/`, `request.json` and `posts/<slot>.json`. If the kit, tools or workflow have a fault, stop and report it.

## 1. Which videos to make
Run `python3 tools/when.py`. It prints up to 2 slots, such as `2027-01-05-1` (11 AM US Eastern) and `2027-01-05-2` (1 PM, two hours later).
Make them one after the other: finish and hand over the first before starting the second. For each one:
```bash
git fetch origin && git checkout -B claude/<slot> origin/main
```
If `NOTHING TO MAKE` is printed, stop.
If `claude/<slot>` already exists on GitHub from a run that stopped, check it out instead and carry on from there.

## 2. Choose the question
List `ls episodes; cat older-topics.txt`, and don't repeat a topic or its answer. The 2 videos of a day must be clearly different (for
example one about the body and one about space). A good question:
1. is one that a 12-year-old has really wondered about, and most people would guess wrong;
2. is about an everyday thing, a famous myth, or something huge: falling, water, flying, heat, pressure, sound, light, space, electricity, speed, size;
3. has an answer you can **see** in a side view or a cut-open view, with one main place;
4. has one shocking number and one turn ("but the air pushes back").

Ideas: can you dig out of quicksand by struggling; a bullet fired up; walking on custard; everyone on Earth jumps at once; falling into a black
hole; breathing helium; can you outrun an explosion; Earth stops spinning; swimming in syrup; lightning hits your car; hot air balloon to
space; a coin on a train track; a magnet strong enough to lift you; sound in space; ice skating on glass; can a tornado pick up a cow;
jump off a moving train; how fast must you run on water; can a fan push its own sailboat; the Moon comes closer; a needle at light speed.

**Not allowed:** anything a viewer could copy and get hurt by without a clear warning in the video, how to make or use a weapon, suicide or
self-harm, blood, real accidents where people died, real people, brands and logos, politics, medical advice.

## 3. Check the facts
Every number and claim in the script needs a page that you opened: a university, NASA or another official body, a science magazine, an encyclopedia,
or a paper. The main answer needs **two** independent pages. A search summary is not a source. If two good pages disagree, say "about", give a range, or leave
the number out. You may calculate a number yourself (say so in the report) if you check the formula and the result is close to a published one.
Say "with no air" or "if nothing melts" when the answer needs it.

## 4. Write the episode: `episodes/<topic>/`
Topic name: small letters and hyphens, such as `run-on-water`.

**`script.json`**: `[["hook", "words"], ["next", "words"], ..., ["end", "words"]]`. 7 to 10 scenes, 85 to 135 words together.
- `hook`: puts the viewer in it and asks the question in the first 5 seconds. "You drop a *penny from the top of the Empire State Building. Could it *kill someone?"
- Then: what people think, why it is wrong, the big number, the turn, the result, one extra surprise.
- `end`: short, answers the question. "Can you stop in the middle? Newton says *nope." If the true answer is yes, say so: "Newton says *yep."
- Short spoken sentences, "you", US English, US units. Write numbers as words, except years. `*` before a word makes its caption yellow: 1 to 4 in each scene.
- No greeting, no "did you know", no "subscribe".

**`story.js`**: the pictures. Read `kit.md` and at least two example episodes first. Then:
- One main place drawn with care (the building, the sea, the machine cut open) and one hero person. Something moves in every second.
- Each scene shows exactly what the voice says at that word: the number appears when it is spoken, the hit happens on the word.
- Change the camera in each scene: far away for size, close for the person. The hero must be big enough to read on a phone: at least 250 pixels tall on screen in most scenes.
- The first picture already shows the question. No fade in.
- Arrows show forces, dots show air or water, and labels are 1 to 3 words.
- Never show an injury. A hit is a star and a shake.

**`sfx.py`**: 6 to 14 sounds, each on its word. See `kit.md`.

**`texts.json`**: `title` (the question, at most 80 letters, ending in ` #shorts`), `description` (the question, 2 to 4 sentences with the answer, then a
last line with 3 hashtags such as `#physics #science #space`), `sources` (links of the pages you opened).

Run `python3 tools/check.py text <topic> slot` and `node --check episodes/<topic>/story.js` until both are fine.

## 5. Test pictures (about 5 minutes)
Set `request.json` to `{ "mode": "test", "episode": "<topic>", "round": 1 }`, commit, push, and run `bash tools/wait.sh` (timeout 600000 ms).
Raise `round` each time: GitHub starts only when `request.json` changes. If it says it is still waiting, run it again.

It draws the whole video to find errors, and gives `results/sheet1.jpg` and `sheet2.jpg`: 4 pictures of each scene. Open both and look at them as a viewer with the sound off:
- Do you understand the question from the first picture? Can you tell what every object is?
- Is the hero visible, whole, on the ground or in the right place, and not covered by an arrow, a label or a title?
- Is anything cut off, floating, empty, or hidden behind the caption? Do two titles touch?
- Does each picture fit its scene, and do the scenes look different from each other?
- Do the direction of forces, the sizes and the numbers fit the facts?

`unheard_words` in the result are words that the speech check didn't recognize. Reword the line if an important word is there; numbers and names are often only spelled another way.
Fix and test again, **at most 4 rounds**. A simple picture that is right beats a complicated one that is not.

## 6. The video (about 6 minutes)
Set `"mode": "video"`, raise `round`, commit, push, and run `bash tools/wait.sh`. Look at `results/contact.jpg` with the same questions. The log must end
with `CHECK OK video`. If something is wrong, fix it and render again, twice at most.

## 7. Hand over
Only when every check passed and every claim has a source:
1. Write `posts/<slot>.json` with exactly two fields, `title` and `description`, copied from `texts.json`. Commit only that file to `claude/<slot>` and push. Don't change the video after this.
2. Check that `https://github.com/budeesha/newton-says-nope/releases/download/video-<slot>/video.mp4` and
   `https://raw.githubusercontent.com/budeesha/newton-says-nope/refs/heads/claude/<slot>/posts/<slot>.json` both open.

The owner's uploader looks for the file every hour or so, uploads the video and sets the posting time. Never post a video any other way: it would be posted twice.
You can't see the upload, so say "handed over", not "scheduled". If a video isn't good enough after the allowed tries, don't hand it over: say why.

This repository is public: no names, emails or other personal details in any file, commit or branch name.
