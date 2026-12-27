"""Prints the next long-video slot that still needs a video. There is one slot every 2 days."""
import datetime as dt, json, urllib.error, urllib.request
from zoneinfo import ZoneInfo

US, SL, REPO = ZoneInfo('America/New_York'), ZoneInfo('Asia/Colombo'), 'budeesha/newton-says-nope'
HOUR, START, EVERY = 9, dt.date(2026, 12, 29), 2          # US Eastern. The owner's uploader has the same numbers

def handed_over(slot):
    try:
        with urllib.request.urlopen(f'https://raw.githubusercontent.com/{REPO}/refs/heads/claude/{slot}/posts/{slot}.json', timeout=30): return True
    except urllib.error.HTTPError as e:
        if e.code == 404: return False
        raise

now = dt.datetime.now(dt.timezone.utc)
for i in range(3):
    day = now.astimezone(US).date() + dt.timedelta(days=i)
    due = dt.datetime(day.year, day.month, day.day, HOUR, tzinfo=US); slot = f'{day}-long'
    if day >= START and (day - START).days % EVERY == 0 and dt.timedelta(hours=5) < due - now < dt.timedelta(hours=46) and not handed_over(slot):
        print(json.dumps({'slot': slot, 'posts_at_us_eastern': due.strftime('%b %d, %I:%M %p'), 'posts_at_sri_lanka': due.astimezone(SL).strftime('%b %d, %I:%M %p'),
                          'hand_over_before': (due - dt.timedelta(minutes=90)).astimezone(dt.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}, indent=1)); break
else: print('NOTHING TO MAKE: the next slot has its video, or it is not near yet.')
