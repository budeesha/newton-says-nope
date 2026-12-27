# How the channel runs

| Who | When (Sri Lanka) | Does |
|---|---|---|
| Maker (Antigravity in the cloud) | Shorts: every day 1 PM for the next day, and 7 AM for what is missing today. Long: every day 8 PM, when a slot is near | Chooses, checks facts, writes and draws. Lists its choices in `choices.json` |
| GitHub, this repository | After each push | Opens the fact pages, makes voice, sound and pictures, and refuses a video that fails a check or that changed a shared file |
| Uploader (private repository) | Many times a day | Takes `posts/<slot>.json` and the video, and sets the posting time |
| Weekly review (Claude) | Sunday morning | Reads the choices, the videos and the views. Changes the skill, `lessons.md`, the kit or the checks. The changes reach `main` only when `review.yml` has tested them |

Slots: `<date>-1` and `<date>-2` (11 AM and 1 PM US Eastern), `<date>-long` (9 AM US Eastern, every 2 days from 2026-12-29).
Only one maker may be switched on at a time.

What the maker decides: question, words, facts, pictures, sounds, title. What it may not touch: times, checks, tools, kit, skill, posting.
