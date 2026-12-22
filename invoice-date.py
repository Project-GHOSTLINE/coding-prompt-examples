from datetime import datetime
from inspect import signature
from zoneinfo import ZoneInfo

zone = ZoneInfo("America/Toronto")

def invoice_date(issued_at):
    if issued_at is None:
        return "-"
    return issued_at.astimezone(zone).strftime("%Y-%m-%d")

def pdf_date(*, timestamp):
    if timestamp is None:
        return "-"
    return timestamp.astimezone(zone).date().isoformat()

old_invoice, old_pdf = invoice_date, pdf_date

def local_date(t):
    return "-" if t is None else t.astimezone(zone).date().isoformat()

def invoice_date(issued_at):
    return local_date(issued_at)

def pdf_date(*, timestamp):
    return local_date(timestamp)

assert signature(invoice_date) == signature(old_invoice)
assert signature(pdf_date) == signature(old_pdf)

for hour, expected in [(2, "2024-02-29"), (12, "2024-03-01"), (None, "-")]:
    t = datetime.fromisoformat(f"2024-03-01T{hour:02}:00+00:00") if hour is not None else None
    assert old_invoice(t) == invoice_date(t) == expected
    assert old_pdf(timestamp=t) == pdf_date(timestamp=t) == expected
    print(invoice_date(t), pdf_date(timestamp=t))
