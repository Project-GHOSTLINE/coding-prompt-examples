from decimal import Decimal, ROUND_HALF_UP

for cents in (4, 5, 6):
    amount = Decimal(cents) / 2
    paid = amount.quantize(Decimal("1"), rounding=ROUND_HALF_UP)
    print(cents, round(amount), int(paid))

def half(n):
    return (Decimal(n) / 2).quantize(Decimal("1"), rounding=ROUND_HALF_UP)
items = [5, 5]
print(sum(map(half, items)), half(sum(items)))
