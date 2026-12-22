const items = ['Tea', 'Teapot', 'Coffee'];
for (const query of [' tea ', 'cocoa', '']) {
  const before = items.filter(x => x.includes(query));
  const term = query.trim().toLowerCase();
  const after = items.filter(x => x.toLowerCase().includes(term));
  console.log(JSON.stringify([before, after]));
}
console.log('Thé'.toLowerCase().includes('the'))
const fold = s => s.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
function search(labels, query) {
  const term = fold(query)
  return labels.filter(label => fold(label).includes(term))
}
console.log(search(['Thé', 'Café'], ' THE ').includes('Thé'))
console.log(search(['the', 'cafe'], ' Thé ').includes('the'))
