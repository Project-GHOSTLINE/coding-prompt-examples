import { test, expect } from 'vitest'
const refund = (cents, discount) =>
  Math.round(cents * (100 - discount) / 100)

test.each([
  [1000, 15, 850],
  [5, 50, 3],
  [0, 15, 0],
  [1000, 100, 0]
])('%i cents, %i%%', (cents, discount, expected) => {
  expect(refund(cents, discount)).toBe(expected)
})
