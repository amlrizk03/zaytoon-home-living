const { urunler } = require('../data/urunler');
const KATEGORILER = [
  { id: 'all', ad: 'Tümü' }, { id: 'Mobilya', ad: 'Mobilya' },
  { id: 'Dekorasyon', ad: 'Dekorasyon' }, { id: 'Mutfak', ad: 'Mutfak' },
];
// Yerel bir REST yanıtını taklit eder; internet isteği yapılmaz.
function bekle(ms, signal) {
  return new Promise((resolve, reject) => {
    const iptal = () => { clearTimeout(timer); signal?.removeEventListener('abort', iptal); const e = new Error('İstek iptal edildi.'); e.name = 'AbortError'; reject(e); };
    const timer = setTimeout(() => { signal?.removeEventListener('abort', iptal); resolve(); }, ms);
    if (signal?.aborted) iptal(); else signal?.addEventListener('abort', iptal, { once: true });
  });
}
const normalize = metin => String(metin).toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
async function yerelFetch({ id, sorgu = '' } = {}, { signal, gecikme = 220 } = {}) {
  await bekle(gecikme, signal);
  const kopyala = u => ({ ...u, images: [...u.images] });
  if (id !== undefined) {
    const urun = urunler.find(u => String(u.id) === String(id));
    return { ok: !!urun, status: urun ? 200 : 404, json: async () => urun ? kopyala(urun) : null };
  }
  const kelimeler = normalize(sorgu.trim()).split(/\s+/).filter(Boolean);
  const liste = urunler.filter(u => kelimeler.every(k => normalize(`${u.title} ${u.category} ${u.description}`).includes(k)));
  return { ok: true, status: 200, json: async () => ({ products: liste.map(kopyala) }) };
}
async function urunleriGetir(sorgu = '', signal) {
  const cevap = await yerelFetch({ sorgu }, { signal });
  if (!cevap.ok) throw new Error('Ürünler yüklenemedi.');
  const veri = await cevap.json();
  return veri.products;
}
async function urunGetir(id, signal) {
  const cevap = await yerelFetch({ id }, { signal });
  if (!cevap.ok) throw new Error('Ürün bulunamadı.');
  return await cevap.json();
}
const kategoriFiltrele = (liste, kategori) => kategori === 'all' ? liste : liste.filter(u => u.category === kategori);
const indirimHesapla = (fiyat, oran = 0) => fiyat * (1 - oran / 100);
module.exports = { KATEGORILER, yerelFetch, urunleriGetir, urunGetir, kategoriFiltrele, indirimHesapla };
