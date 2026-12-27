// One command for every step around a video, for Shorts and long videos. Works in bash, PowerShell and Command Prompt.
//   node tools/video.mjs doctor               can this computer do the job? (tools, internet, pushing to GitHub)
//   node tools/video.mjs todo shorts|long     which slots still need a video
//   node tools/video.mjs start <slot>         go to the branch claude/<slot>, from the newest main if it is new
//   node tools/video.mjs check <topic>        texts, code, choices and facts, before rendering
//   node tools/video.mjs send "<message>"     commit and push your own files. Do this often
//   node tools/video.mjs test|video <topic>   check, then ask GitHub for test pictures or for the video
//   node tools/video.mjs wait [minutes]       wait for GitHub's result (default 9) and download it to results/
//   node tools/video.mjs handover <topic>     last step: give the finished video to the uploader
//   node tools/video.mjs giveup <topic> "<why>"   save why this video is not good enough. It will not be posted
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const NAME = 'budeesha/newton-says-nope', REPO = `https://github.com/${NAME}`;
const [cmd, arg, more] = process.argv.slice(2);
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trimEnd();
const has = (...a) => spawnSync('git', a, { stdio: 'ignore' }).status === 0;
const works = (c, ...a) => { const r = spawnSync(c, a, { encoding: 'utf8' }); return r.status === 0 ? (r.stdout || r.stderr).trim().split('\n')[0] : null; };
const stop = (text, code = 1) => { console.log(text); process.exit(code); };
const PY = works('python3', '--version') ? 'python3' : 'python';
const py = (args, cwd = '.') => spawnSync(PY, args, { cwd, encoding: 'utf8', env: { ...process.env, PYTHONUTF8: '1' } });
const fetchAll = () => git('fetch', '-q', '--prune', 'origin', '+refs/heads/*:refs/remotes/origin/*');
const SLOT = /^20\d\d-\d\d-\d\d-([12]|long)$/, TOPIC = /^[a-z0-9-]{1,60}$/;
const get = async url => { const r = await fetch(url).catch(() => null); return r?.ok ? Buffer.from(await r.arrayBuffer()) : null; };
const json = f => JSON.parse(readFileSync(f, 'utf8'));

function here() {      // the slot of this branch, and where its files are
  const b = git('branch', '--show-current'), slot = b.replace(/^claude\//, '');
  if (!b.startsWith('claude/') || !SLOT.test(slot)) stop('Not on a video branch. Run: node tools/video.mjs start <slot>');
  const long = slot.endsWith('-long'); return { b, slot, long, root: long ? 'long' : '.', eps: long ? 'long/episodes' : 'episodes', req: long ? 'long/request.json' : 'request.json' };
}
function send(message) {
  const h = here(); if (!/@users\.noreply\.github\.com$/.test(git('config', 'user.email'))) stop('The commit address is private. Run start again: it sets a public one.');
  git('add', '-A', '--', ...[h.eps, h.req, 'posts'].filter(existsSync));
  const files = git('diff', '--cached', '--name-only').split('\n').filter(Boolean);
  const base = git('merge-base', 'origin/main', 'HEAD'), old = [...new Set(files.filter(f => f.includes('episodes/')).map(f => f.split('/').slice(0, h.long ? 3 : 2).join('/')))].filter(d => has('cat-file', '-e', `${base}:${d}`));
  if (old.length) stop('These are finished videos. Undo your changes there and use a new topic name:\n' + old.join('\n'));
  const other = git('status', '--porcelain').split('\n').filter(l => l && !/^[AMDR] /.test(l)); if (other.length) console.log('NOT sent, because these are not files of a video:\n' + other.join('\n'));
  if (files.length) git('commit', '-q', '-m', message);
  git('push', '-q', '-u', 'origin', h.b); console.log(`Sent to ${h.b}: ${files.join(', ') || 'nothing new'}`);
}
function check(topic) {
  const h = here(); if (!TOPIC.test(topic ?? '') || !existsSync(`${h.eps}/${topic}`)) stop(`Give the topic: a folder in ${h.eps}/`);
  let bad = false; const show = r => { process.stdout.write((r.stdout || '') + (r.stderr || '')); bad ||= r.status !== 0; };
  for (const f of readdirSync(`${h.eps}/${topic}`).filter(f => f.endsWith('.js'))) show(spawnSync(process.execPath, ['--check', `${h.eps}/${topic}/${f}`], { encoding: 'utf8' }));
  show(py(['tools/check.py', 'text', topic, h.slot], h.root)); show(py(['tools/choices.py', 'check', `${h.eps}/${topic}`, h.slot])); show(py(['tools/facts.py', `${h.eps}/${topic}`]));
  if (bad) stop('NOT READY: fix the points above, then check again.'); console.log('READY');
}

if (cmd === 'doctor') {
  let ok = true; const say = (name, good, note = '') => { ok &&= !!good; console.log(`${good ? 'OK  ' : 'FAIL'} ${name} ${note}`); };
  say('node', true, process.version); const v = works(PY, '--version'); say('python', v, v ?? 'not found');
  say('time zones', py(['-c', 'import zoneinfo; zoneinfo.ZoneInfo("Asia/Colombo")']).status === 0);
  say('GitHub pages open', await get(`https://raw.githubusercontent.com/${NAME}/main/README.md`)); say('other web pages open', await get('https://en.wikipedia.org/wiki/Gravity'));
  say('GitHub downloads open', (await fetch(`${REPO}/releases/download/video-2026-12-28-1/video.mp4`, { method: 'HEAD' }).catch(() => null))?.ok);
  const r = spawnSync('git', ['push', '--dry-run', 'origin', 'HEAD:refs/heads/claude/doctor'], { encoding: 'utf8' }); say('allowed to push', r.status === 0, r.status ? r.stderr.trim() : '');
  stop(ok ? 'ALL OK: this computer can make the videos.' : 'NOT READY: copy the FAIL lines into your report.', ok ? 0 : 1);
} else if (cmd === 'todo') {
  if (!['shorts', 'long'].includes(arg)) stop('Use: todo shorts   or   todo long');
  fetchAll(); const r = py([arg === 'long' ? 'long/tools/when.py' : 'tools/when.py']); if (r.status) stop(r.stdout + r.stderr); if (r.stdout.startsWith('NOTHING')) stop(r.stdout.trim(), 0);
  const free = [JSON.parse(r.stdout)].flat().filter(s => {
    const b = `origin/claude/${s.slot}`; if (!has('rev-parse', '-q', '--verify', b)) { s.state = 'to do'; return true; }
    const minutes = Math.round((Date.now() / 1000 - Number(git('log', '-1', '--format=%ct', b))) / 60); if (minutes < 120) { console.log(`${s.slot}: another run worked on it ${minutes} minutes ago. Leave it.`); return false; }
    if (has('cat-file', '-e', `${b}:given-up.txt`)) { console.log(`${s.slot}: given up earlier: ${git('show', `${b}:given-up.txt`)}`); return false; }
    s.state = 'started, continue on its branch'; return true;
  });
  console.log(free.length ? JSON.stringify(free, null, 1) : 'NOTHING TO MAKE');
} else if (cmd === 'start') {
  if (!SLOT.test(arg ?? '')) stop('Give the slot that todo printed, like 2027-01-05-1 or 2027-01-06-long');
  if (git('status', '--porcelain')) stop('There are changes that are not saved. Send or undo them first:\n' + git('status', '--short'));
  git('config', 'user.name', 'video maker'); git('config', 'user.email', 'actions@users.noreply.github.com'); fetchAll();
  const b = `claude/${arg}`, remote = has('rev-parse', '-q', '--verify', `origin/${b}`);
  if (has('rev-parse', '-q', '--verify', `refs/heads/${b}`)) { git('checkout', '-q', b); if (remote) git('merge', '-q', '--ff-only', `origin/${b}`); }
  else git('checkout', '-q', '--no-track', '-b', b, remote ? `origin/${b}` : 'origin/main');
  git('commit', '-q', '--allow-empty', '-m', `Start ${arg}`);          // other runs see that somebody works on it
  const p = spawnSync('git', ['push', '-u', 'origin', b], { encoding: 'utf8' }); if (p.status) stop('GitHub did not accept the branch. Report this and stop:\n' + p.stderr);
  console.log(`On ${b}. Before this: ${git('log', '-1', '--skip=1', '--format=%s')}`);
} else if (cmd === 'check') check(arg);
else if (cmd === 'send') { if (!arg) stop('Give a short message in quotes'); send(arg); }
else if (cmd === 'test' || cmd === 'video') {
  const h = here(); if (existsSync(`posts/${h.slot}.json`)) stop('This video is handed over. Do not change it.'); check(arg);
  const old = json(h.req); writeFileSync(h.req, JSON.stringify({ mode: cmd, episode: arg, round: (old.round || 0) + 1 }) + '\n'); send(`${cmd === 'test' ? 'Test pictures' : 'Video'}: ${arg}`);
  console.log(`GitHub is working (${h.long ? (cmd === 'test' ? 'about 13' : 'about 20') : (cmd === 'test' ? 'about 4' : 'about 8')} minutes). Now run: node tools/video.mjs wait`);
} else if (cmd === 'wait') {
  const sha = git('rev-parse', 'HEAD'), tag = `run-${sha}`, end = Date.now() + (Number(arg) || 9) * 60e3, changed = git('diff', '--name-only', 'HEAD~1', 'HEAD').split('\n');
  if (!changed.some(f => /(^|\/)request\.json$/.test(f)) && !git('branch', '--show-current').startsWith('claude/review-')) stop('The last commit did not ask GitHub for anything. Use test or video first.');
  for (;;) {
    const status = await get(`${REPO}/releases/download/${tag}/status.json`);
    if (status) {
      rmSync('results', { recursive: true, force: true }); mkdirSync('results'); writeFileSync('results/status.json', status); console.log(status.toString());
      for (const f of ['log.txt', ...[1, 2, 3, 4, 5, 6].map(i => `sheet${i}.jpg`), 'contact.jpg', 'thumbnail.jpg', 'timing.json']) { const d = await get(`${REPO}/releases/download/${tag}/${f}`); if (d) { writeFileSync(`results/${f}`, d); console.log(`results/${f}`); } }
      if (existsSync('results/log.txt')) console.log(readFileSync('results/log.txt', 'utf8').split('\n').slice(-25).join('\n'));
      if (JSON.parse(status).result === 'success') stop('SUCCESS. Open every picture in results/ and look at it.', 0); stop('The run FAILED. The reason is in results/log.txt');
    }
    if (Date.now() > end) stop('Still waiting. Run this again.', 2);
    await new Promise(r => setTimeout(r, 15e3)); console.log('waiting');
  }
} else if (cmd === 'handover') {
  const h = here(); check(arg); const R = `${REPO}/releases/download/video-${h.slot}`;
  if (!existsSync('results/status.json') || json('results/status.json').mode !== 'video' || json('results/status.json').result !== 'success' || json(h.req).episode !== arg) stop('The last result is not a finished video. Use video, then wait.');
  if (git('status', '--porcelain', '--', h.eps) || git('log', '-1', '--format=%s') !== `Video: ${arg}`) stop('The files changed after the video was made. Use video again, then wait.');
  if (!(await fetch(`${R}/video.mp4`, { method: 'HEAD' })).ok) stop('The video file is not on GitHub.');
  if (h.long) { const r = py(['long/tools/post.py', arg, h.slot]); console.log(r.stdout + r.stderr); if (r.status) stop('The text could not be made.'); }
  else { const x = json(`${h.eps}/${arg}/texts.json`); mkdirSync('posts', { recursive: true }); writeFileSync(`posts/${h.slot}.json`, JSON.stringify({ title: x.title, description: x.description }, null, 1) + '\n'); }
  send(`Hand over ${h.slot}`); fetchAll(); if (!has('cat-file', '-e', `origin/${h.b}:posts/${h.slot}.json`)) stop('The hand-over file did not reach GitHub.');
  console.log(`HANDED OVER ${h.slot}. The uploader schedules it. Don't change it any more.`);
} else if (cmd === 'giveup') {
  const h = here(); if (!more) stop('Say why in quotes'); if (existsSync(`posts/${h.slot}.json`)) stop('This video is already handed over.'); send(`Not good enough: ${arg}`);
  writeFileSync('given-up.txt', more.replace(/\s+/g, ' ') + '\n'); git('add', 'given-up.txt'); git('commit', '-q', '-m', `Give up ${h.slot}`); git('push', '-q', 'origin', h.b); console.log(`Saved. ${h.slot} will not be posted.`);
} else stop('Use: doctor, todo, start, check, send, test, video, wait, handover or giveup. The top of this file explains each one.');
