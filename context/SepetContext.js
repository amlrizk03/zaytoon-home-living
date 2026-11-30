import React, { createContext, useContext, useState } from 'react';
import { ekle, sil, degistir, adetHesapla, tutarHesapla } from '../utils/sepetIslemleri';
const SepetContext = createContext(null);
export function SepetProvider({ children }) {
  const [sepet, setSepet] = useState([]);
  // Fonksiyonel güncellemeler arka arkaya yapılan işlemlerde en güncel state'i kullanır.
  const sepeteEkle = urun => setSepet(eski => ekle(eski, urun));
  const urunSil = id => setSepet(eski => sil(eski, id));
  const adetArtir = id => setSepet(eski => degistir(eski, id, 1));
  const adetAzalt = id => setSepet(eski => degistir(eski, id, -1));
  const toplamTutar = tutarHesapla(sepet);
  const toplamAdet = adetHesapla(sepet);
  return <SepetContext.Provider value={{ sepet, sepeteEkle, urunSil, adetArtir, adetAzalt, toplamTutar, toplamAdet }}>{children}</SepetContext.Provider>;
}
export function useSepet() {
  const context = useContext(SepetContext);
  if (!context) throw new Error('useSepet, SepetProvider içinde kullanılmalıdır.');
  return context;
}
