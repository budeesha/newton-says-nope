Make the next long physics video (8 to 10 minutes, 16:9) of this repository and hand it over for posting. This is a fully automatic run and nobody is watching: don't ask questions, and don't stop to show a plan.

1. Run node tools/video.mjs doctor. If it doesn't say ALL OK, stop and report the FAIL lines.
2. Run node tools/video.mjs todo long. If it lists no slot, report that in one line and stop.
3. Read completely: .claude/skills/newton-long/SKILL.md and kit.md; .claude/skills/newton-says-nope/kit.md, lessons.md, choices.md and choices-example.json; every file of long/episodes/fall-through-earth; long/public/parts.js.
4. Follow the skill newton-long from step 1 to step 8. It is a big job: first the facts, then the script, then the scenes in several steps. Save often with node tools/video.mjs send "<message>", so that another run can carry on if this one stops.
5. Open every test picture and the thumbnail yourself and be a strict judge. The objects must be recognizable, the hero clear, and the pictures must change often.
6. After every test or video command, run node tools/video.mjs wait and repeat it until it says SUCCESS or FAILED. Don't finish while GitHub is working.

Another program uploads the video. Never post or upload it any other way, because it would be posted twice.
Don't push to main, don't open a pull request, and don't change shared files. If the same thing fails twice, don't try another route: finish what you can and report what failed.
End with a short report: the title, the length, the answer in one sentence, handed over or given up, and the weakest point.
