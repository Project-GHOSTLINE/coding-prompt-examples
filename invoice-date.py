from datetime import datetime
from zoneinfo import ZoneInfo
zone = ZoneInfo("America/Toronto")

def old(t):
    if t is None:
        return "-"
    return t.astimezone(zone).strftime("%Y-%m-%d")

def new(t):
    return t.astimezone(zone).date().isoformat() if t else "-"

for hour, expected in [(2, "2024-02-29"), (12, "2024-03-01"), (None, "-")]:
    t = datetime.fromisoformat(f"2024-03-01T{hour:02}:00+00:00") if hour is not None else None
    assert old(t) == new(t) == expected
    print(old(t), new(t))
