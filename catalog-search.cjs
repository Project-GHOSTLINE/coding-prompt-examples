const items = ['Thé', 'Théière', 'Café']
const key = s => s.trim().toLowerCase()
  .normalize('NFD').replace(/\p{M}/gu, '')
for (const q of [' THE ', 'cacao', '']) {
  const matches = items.filter(x => key(x).includes(key(q)))
  console.log(JSON.stringify(matches))
}
