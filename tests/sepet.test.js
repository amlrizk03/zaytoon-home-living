// node tests/sepet.test.js (Node.js 18+). ESM kaynak kodu veri URL'sinden yüklenir.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
(async () => {
  const source = fs.readFileSync(path.join(__dirname, '../utils/sepetIslemleri.js'), 'utf8');
  const { ekle, sil, degistir, adetHesapla, tutarHesapla } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
  const a = Object.freeze({ id: 1, price: 10, discountPercentage: 50 });
  const b = Object.freeze({ id: 2, price: 2.5 });
  const bos = Object.freeze([]);
  let s = ekle(bos, a); assert.equal(s[0].adet, 1); assert.equal(bos.length, 0); console.log('PASS: yeni ürün ve immutability');
  const onceki = Object.freeze([Object.freeze(s[0])]); s = ekle(onceki, a); assert.equal(s.length, 1); assert.equal(s[0].adet, 2); assert.equal(onceki[0].adet, 1); console.log('PASS: aynı ürünün adedi');
  s = ekle(s, b); assert.equal(adetHesapla(s), 3); assert.equal(tutarHesapla(s), 22.5); console.log('PASS: toplamlar ve orijinal fiyat');
  s = degistir(s, 1, 1); assert.equal(s[0].adet, 3); assert.equal(tutarHesapla(s), 32.5); console.log('PASS: adet artırma');
  s = degistir(s, 1, -1); s = degistir(s, 1, -1); s = degistir(s, 1, -1); assert.equal(s[0].adet, 1); console.log('PASS: adet azaltma, minimum 1');
  s = sil(s, 1); assert.equal(s.length, 1); assert.equal(tutarHesapla(s), 2.5); console.log('PASS: silme');
  s = sil(s, 2); assert.equal(adetHesapla(s), 0); assert.equal(tutarHesapla(s), 0); console.log('PASS: boş sepet');
})().catch(e => { console.error(e); process.exitCode = 1; });
