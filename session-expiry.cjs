function account(now, expires) {
  return now < expires ? 'account' : 'redirect /login'
}
for (const now of [99, 100, 101]) {
  console.log(now, account(now, 100))
}
