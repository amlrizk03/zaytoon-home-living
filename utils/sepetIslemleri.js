// Saf fonksiyonlar: React state'i değiştirmeden yeni diziler üretir.
export function ekle(sepet, urun) {
  return sepet.some(item => item.id === urun.id)
    ? sepet.map(item => item.id === urun.id ? { ...item, adet: item.adet + 1 } : item)
    : [...sepet, { ...urun, adet: 1 }];
}
export const sil = (sepet, id) => sepet.filter(item => item.id !== id);
export const degistir = (sepet, id, fark) => sepet.map(item => item.id === id ? { ...item, adet: Math.max(1, item.adet + fark) } : item);
export const adetHesapla = sepet => sepet.reduce((toplam, item) => toplam + item.adet, 0);
export const tutarHesapla = sepet => sepet.reduce((toplam, item) => toplam + item.price * item.adet, 0);
