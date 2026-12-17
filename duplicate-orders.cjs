async function simulate(unique) {
  const rows = []
  const ids = new Set()
  let calls = 0
  async function submit(id) {
    calls++
    if (unique ? ids.has(id) : rows.includes(id)) return
    await Promise.resolve()
    if (unique) ids.add(id)
    else rows.push(id)
  }
  await Promise.all([submit(7), submit(7)])
  console.log(calls, unique ? ids.size : rows.length)
}
simulate(false).then(() => simulate(true))
