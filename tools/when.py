"""Prints the posting slots that still need a video, in the order to make them (at most 2)."""
import datetime as dt, json, urllib.error, urllib.request
from zoneinfo import ZoneInfo

US, SL, REPO = ZoneInfo('America/New_York'), ZoneInfo('Asia/Colombo'), 'budeesha/newton-says-nope'
HOURS, START = (11, 13), dt.date(2026, 12, 28)          # US Eastern. The owner's uploader has the same hours

def handed_over(slot):
    try:
        with urllib.request.urlopen(f'https://raw.githubusercontent.com/{REPO}/refs/heads/claude/{slot}/posts/{slot}.json', timeout=30): return True
    except urllib.error.HTTPError as e:
        if e.code == 404: return False
        raise

now, out = dt.datetime.now(dt.timezone.utc), []
today = now.astimezone(US).date()
for day in (today, today + dt.timedelta(days=1)):
    for i, h in enumerate(HOURS, 1):
        due = dt.datetime(day.year, day.month, day.day, h, tzinfo=US)
        if day >= START and due - now > dt.timedelta(hours=2.5) and not handed_over(f'{day}-{i}'):
            out.append({'slot': f'{day}-{i}', 'posts_at_us_eastern': due.strftime('%b %d, %I:%M %p'), 'posts_at_sri_lanka': due.astimezone(SL).strftime('%b %d, %I:%M %p'),
                        'hand_over_before': (due - dt.timedelta(minutes=75)).astimezone(dt.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')})
print(json.dumps(out[:2], indent=1) if out else 'NOTHING TO MAKE: every slot of today and tomorrow has its video.')
