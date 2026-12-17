const assert = require('node:assert/strict')
function check(restore) {
  let quantity = 1
  const totals = []
  for (let reload = 1; reload <= 2; reload++) {
    quantity = restore(quantity, 1)
    totals.push(quantity * 12)
  }
  totals.push((quantity + 1) * 12)
  assert.deepEqual(totals, [12, 12, 24])
  return totals
}
assert.throws(() => check((q, saved) => q + saved),
              {code: 'ERR_ASSERTION'})
console.log(...check((q, saved) => saved))
