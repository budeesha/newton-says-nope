---
name: newton-long
description: Make one 8 to 10 minute landscape (16:9) physics story for the channel Newton Says Nope, such as "What If You Fell Through the Earth?", with checked facts. Use for the scheduled long-video run (one every 2 days) or a new long video in this series. GitHub renders it and the owner's uploader posts it. For the daily vertical Shorts use newton-says-nope instead.
---

# Newton Says Nope, long videos

One question told as a story of 8 to 10 minutes: a narrator, captions, 2D cutaway drawings that show what the voice says, music and sound effects.
It must stay over 8 minutes. You write the files of one episode, GitHub makes the voice, sound and pictures.

| Path | What it is |
|---|---|
| `long/episodes/<topic>/` | One video. `fall-through-earth` is the finished example: read all of it before writing |
| `.claude/skills/newton-long/kit.md` | The drawing, music and sound helpers. Read it, and `.claude/skills/newton-says-nope/kit.md`, fully |
| `long/request.json` | What GitHub makes when you push |
| `posts/<slot>.json` | The hand-over file. The uploader posts a video only when this exists |

Change only `long/episodes/<your topic>/`, `long/request.json` and `posts/<slot>.json`. If the kit, tools or workflow have a fault, stop and report it.

Read `lessons.md` and `choices.md` in `.claude/skills/newton-says-nope/` before step 2: what works on the channel, and what the last videos chose.
Use `node tools/video.mjs <command>` from the main folder for everything: it checks, commits, pushes, waits and hands over.
**Yours to decide:** the question, the words, the facts, the pictures, the music and the title. Write every one of them down in `choices.json`.
**Not yours:** the posting times, the checks, the kits, the tools and this skill. If one of them is in your way, write it in `skill_problems` and go on inside the rules.

## 1. Which video
Run `node tools/video.mjs todo long`. If it prints `NOTHING TO MAKE` and no slot, stop and say so in one line. Otherwise it prints one slot, such as `2027-01-04-long`: run `node tools/video.mjs start <slot>`.
It goes to the branch `claude/<slot>`, and carries on with the work of a run that stopped.

## 2. The question
List `ls long/episodes episodes; cat older-topics.txt`. Don't repeat a long video. A topic that has a Short may be used, if the long video adds much more.
A good long question is a **journey with stages**, where each answer opens the next question: down into something, out into space, faster and faster, bigger and bigger,
hour by hour. One simple question must pull the viewer to the end, and there must be enough true, surprising physics for 9 minutes.

Ideas: what if the Earth stopped spinning (second by second); falling into Jupiter; how deep can a human dive, meter by meter; what if the Sun went out (day by day);
how fast can a human go; an elevator to space; what if the Moon came closer; the hottest and coldest places; how big can an animal get; a trip at nearly light speed;
falling into a black hole; what if gravity were half; how loud can sound be; living on the bottom of the sea; how small can you shrink.

**Not allowed:** anything a viewer could copy and get hurt by without a clear warning, how to make or use a weapon, suicide or self-harm, blood, real accidents
where people died, real living people, brands and logos, politics, medical advice.

## 3. The facts
Collect 25 to 40 facts and numbers before you write. Every one needs a page that you opened: a university, NASA or another official body, a science magazine, an encyclopedia
or a paper. The main answer and each number shown in a big title need **two** independent pages. A search summary is not a source. If two good pages disagree, say "about", give a
range, or leave it out. While you read, copy 2 to 14 words from the page that prove each claim: GitHub opens the page and looks for exactly these words. You may calculate a number (say so in the description) if you check the formula and the result is close to a published one.
Say the condition when the answer needs one: "with no air", "if nothing melts".

## 4. The script: `script.json`
`[["open1", "words"], ["open2", "words"], ...]`: 48 to 66 scenes, 1,450 to 1,700 words (about 180 words a minute). A scene name is a part name and a number; scenes of one part share the
part name, and the voice waits a little longer between parts. A scene has 10 to 48 words, and its picture changes at least once in every 4 seconds or so.
- **The first 25 seconds:** put the viewer in it, ask the question, give the answer most people expect, say it is wrong ("Newton says *nope. What really happens is much *stranger."), and promise what is coming.
- **10 to 16 parts.** Each has its own small question, its own place or picture, and a hook into the next part. Set something up early that pays off later ("Remember that number. It is about to ruin your *day.").
- Every 60 to 90 seconds something changes: a new place, a race, a number that breaks the record, a joke, a turn.
- The answer to the main question comes at about 55 to 65 percent, and new surprises follow it (another place, another version, a real use).
- **The end:** 10 to 15 seconds. Ask the question again, answer it in one line. The last scene asks the question of one Short that is already on the channel (see `episodes/`), and stops. No "subscribe".
- Short spoken sentences, "you", US English, US units. Write numbers as words, except years. `*` before a word makes its caption yellow: 1 to 4 in a scene.
- Explain with things people know: an apple's skin, a skateboard half pipe, an onion. Never two hard ideas in one scene.

Optional `pauses.json`: `{"scene": seconds}` for a special pause after a scene.

## 5. The pictures and sound
`lib.js` (drawings of this episode), `one.js` and `two.js` (`SC.<scene> = (t, s, u, A) => ({ cam, shake, act, top })` for each scene), `thumb.js`, `sfx.py`, `music.py`. See the kit.
- Each scene shows exactly what the voice says at that word: the number appears when it is spoken.
- **Variety:** at least 12 different places or kinds of picture. Don't use the same background in more than 3 scenes in a row. Change between far, near, cut-open views, a map, a graph, a race, an everyday comparison.
- The hero must be easy to find. In close scenes at least 300 pixels tall, in far scenes at least 80 pixels.
- Titles are 1 to 4 words, in the free part of the screen. Don't cover the hero. Captions take y 960 to 1040: nothing important there.
- Something moves in every second. Never show an injury: a hit is a star and a shake.

**`thumb.js`**: one picture that asks the question without the title: 2 or 3 huge words, one big object, the hero in trouble, one arrow. It must be clear when it is as small as a stamp.

**`texts.json`**: `title` (the question, at most 70 letters, no hashtag), `description` (the question and a first line that makes people curious, 2 to 4 sentences,
`{CHAPTERS}`, `{SOURCES}`, a note about own calculations if there are any, and a last line with 3 hashtags), `chapters` (`[["scene", "Name"], ...]`, 8 to 18, the first scene first, each at least 10 seconds), `sources` (at least 5 links that you opened).

**`choices.json`**: the choices that you took. `.claude/skills/newton-says-nope/choices-example.json` shows every field, and step 4 of the skill `newton-says-nope` explains them.
Give a claim for every scene with a number. Be honest about the weak points.

Run `node tools/video.mjs check <topic>` until it says `READY`. Save your work often with `node tools/video.mjs send "<message>"`, at least once an hour.

## 6. Test pictures (about 10 minutes)
Run `node tools/video.mjs test <topic>`, then `node tools/video.mjs wait` (up to 9 minutes; run it again if it is still waiting, or use `wait 4` if your terminal stops sooner).

It gives `results/sheet1.jpg` to `sheet5.jpg` (4 pictures of each scene) and `results/thumbnail.jpg`. The log says the total length: it must be 8:10 to 10:30. Open every sheet and look at each scene as a viewer:
- Is it clear what every object is? Does the picture fit the words under it? Is the hero visible and whole?
- Is anything cut off, floating, empty, too small, or on top of a caption or another title?
- Do the direction of forces, the sizes and the numbers fit the facts, and do numbers agree through the whole video?

A picture taken while a title is popping in looks faded: that is fine. `unheard_words` are words the speech check didn't recognize; numbers and names are often only spelled another way, but if a whole sentence is there, reword it.
Fix and test again, **at most 5 rounds**.

## 7. The video (about 20 minutes)
Bring `choices.json` up to date (`rounds`, `weak_points`), then run `node tools/video.mjs video <topic>` and `wait`. The log must end with `CHECK OK video`. Look at `results/contact.jpg` and `results/thumbnail.jpg`. Fix and render again if needed, twice at most.

## 8. Hand over
Only when every check passed and you would be proud to show the video: `node tools/video.mjs handover <topic>`. It writes the text with the real chapter times and must end with `HANDED OVER`. Don't change the video after this.

The owner's uploader looks for the file through the day, uploads the video with its thumbnail and sets the posting time. Never post a video any other way: it would be posted twice.
You can't see the upload, so say "handed over", not "scheduled".

If the video isn't good enough after the allowed tries, run `node tools/video.mjs giveup <topic> "<why>"`. An empty slot is better than a wrong or ugly video.

This repository is public: no names, emails or other personal details in any file, commit or branch name.
