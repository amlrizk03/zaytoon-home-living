const assert = require('node:assert/strict');
const fs = require('node:fs');
// Node testinde Metro'nun yerel görsel require davranışını temsil eder.
require.extensions['.jpg'] = (module, filename) => { module.exports = filename; };
const { urunler } = require('../data/urunler');
const { yerelFetch, urunleriGetir, urunGetir, kategoriFiltrele, indirimHesapla } = require('../utils/urunApi');
(async () => {
  const liste = await urunleriGetir();
  assert.equal(liste.length, 15); assert.equal(new Set(liste.map(u => u.id)).size, 15); console.log('PASS: 15 benzersiz ürün');
  for (const k of ['Mobilya','Dekorasyon','Mutfak']) assert.equal(kategoriFiltrele(liste,k).length,5); console.log('PASS: kategori dağılımı 5/5/5');
  assert.equal(kategoriFiltrele(liste,'all').length,15); console.log('PASS: tüm ürünler');
  const images = liste.flatMap(u=>u.images); assert.equal(new Set(images).size,16); images.forEach(img=>assert.ok(fs.existsSync(img))); console.log('PASS: 16 yerel fotoğraf');
  assert.equal((await urunleriGetir(' KUĞU '))[0].id,9); assert.equal((await urunleriGetir('kugu'))[0].id,9); console.log('PASS: Türkçe arama ve aksan normalizasyonu');
  assert.equal(kategoriFiltrele(await urunleriGetir('seramik'),'Mobilya').length,0); console.log('PASS: arama + kategori');
  assert.deepEqual(await urunleriGetir('xyzabc999'),[]); console.log('PASS: boş sonuç');
  const detay = await urunGetir('14'); assert.equal(detay.images.length,2); assert.equal(detay.title,urunler[13].title); console.log('PASS: detay ve galeri');
  await assert.rejects(urunGetir('999'),/Ürün bulunamadı/); console.log('PASS: geçersiz ürün');
  const c = new AbortController(); const p = urunleriGetir('',c.signal); c.abort(); await assert.rejects(p,{name:'AbortError'}); console.log('PASS: iptal edilen istek');
  assert.equal(indirimHesapla(100,25),75); assert.equal(indirimHesapla(100),100); console.log('PASS: indirim hesabı');
  const res = await yerelFetch({}, {gecikme:0}); const a = await res.json(); a.products[0].title = 'test'; assert.notEqual(urunler[0].title,'test'); console.log('PASS: katalog verisi korunur');
})().catch(e=>{console.error(e);process.exitCode=1});
