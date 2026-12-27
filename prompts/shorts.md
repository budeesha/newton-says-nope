Make the next two "What if...?" physics Shorts of this repository and hand them over for posting. This is a fully automatic run and nobody is watching: don't ask questions, and don't stop to show a plan.

1. Run node tools/video.mjs doctor. If it doesn't say ALL OK, stop and report the FAIL lines.
2. Run node tools/video.mjs todo shorts. If it lists no slot, report that and stop.
3. Read .claude/skills/newton-says-nope/SKILL.md, kit.md, lessons.md, choices.md and choices-example.json completely, and at least two finished episodes in episodes/ (all of their files).
4. Follow the skill from step 1 to step 7 for the first slot and hand it over. Then do the same for the second slot, starting with node tools/video.mjs start.
5. Open every test picture yourself and be a strict judge: can a viewer with the sound off tell what every object is, and is the hero big and whole? Fix what isn't good.
6. After every test or video command, run node tools/video.mjs wait and repeat it until it says SUCCESS or FAILED. Don't finish while GitHub is working.

Another program uploads the videos. Never post or upload them any other way, because they would be posted twice.
Don't push to main, don't open a pull request, and don't change shared files. If the same thing fails twice, don't try another route: finish what you can and report what failed.
End with a short report for each video: the title, the answer in one sentence, handed over or given up, and the weakest point.
