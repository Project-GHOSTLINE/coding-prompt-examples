const items = ['Tea', 'Teapot', 'Coffee'];
for (const query of [' tea ', 'cocoa', '']) {
  const before = items.filter(x => x.includes(query));
  const term = query.trim().toLowerCase();
  const after = items.filter(x => x.toLowerCase().includes(term));
  console.log(JSON.stringify([before, after]));
}
console.log('Thé'.toLowerCase().includes('the'))
const fold = s => s.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
console.log(fold('Thé').includes(fold(' THE ')))
console.log(fold('the').includes(fold(' Thé ')))
