import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSepet } from '../../context/SepetContext';
import { Buton, Durum } from '../../components/Ortak';
import { renk, para, mobilAlan } from '../../utils/theme';
import { urunGetir, indirimHesapla } from '../../utils/urunApi';

export default function UrunDetay() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { sepeteEkle } = useSepet();
  const [urun, setUrun] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');
  const [yenile, setYenile] = useState(0);
  const [foto, setFoto] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let aktif = true;
    async function getir() {
      setYukleniyor(true); setHata(''); setUrun(null); setFoto(0);
      try {
        if (typeof id !== 'string' || !/^\d+$/.test(id)) throw new Error('Geçersiz ürün numarası.');
        const veri = await urunGetir(id, controller.signal);
        if (aktif) setUrun(veri);
      } catch (error) { if (aktif) setHata(error.message); }
      finally { if (aktif) setYukleniyor(false); }
    }
    getir();
    return () => { aktif = false; controller.abort(); };
  }, [id, yenile]);
  const indirim = urun?.discountPercentage ?? 0;
  const indirimliFiyat = urun ? indirimHesapla(urun.price, indirim) : 0;
  return <>
    <Stack.Screen options={{ title: urun ? urun.title : 'Ürün Detayı' }} />
    <SafeAreaView style={s.container} edges={['bottom', 'left', 'right']}>
      {yukleniyor || hata || !urun ? <Durum yukleniyor={yukleniyor} hata={hata || (!yukleniyor && !urun ? 'Ürün bulunamadı.' : '')} tekrar={() => setYenile(n => n + 1)} /> : <>
        <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
          <View style={s.photo}>
            <Image accessibilityLabel={urun.title} source={urun.images[foto] || urun.thumbnail} resizeMode="contain" style={s.image} />
            {indirim > 0 && <View style={s.discount}><Text style={s.discountText}>%{indirim} İNDİRİM</Text></View>}
          </View>
          {urun.images.length > 1 && <View style={s.gallery}>{urun.images.map((image, i) => <Pressable key={i} onPress={() => setFoto(i)} accessibilityRole="button" accessibilityLabel={`Ürün fotoğrafı ${i + 1}`} accessibilityState={{ selected: foto === i }} style={[s.thumb, foto === i && s.thumbActive]}><Image source={image} resizeMode="cover" style={s.thumbImage} /></Pressable>)}</View>}
          <View style={s.meta}><Text style={s.category}>{urun.category.toLocaleUpperCase('tr-TR')}</Text><Text style={s.rating}>★ {urun.rating.toFixed(1)} / 5</Text></View>
          <Text style={s.title}>{urun.title}</Text>
          <View style={s.priceBox}>
            <Text style={s.label}>{indirim > 0 ? 'İndirimli fiyat' : 'Liste fiyatı'}</Text>
            <View style={s.priceRow}><Text style={[s.price, indirim > 0 && { color: renk.danger }]}>{para(indirimliFiyat)}</Text>{indirim > 0 && <Text style={s.original}>{para(urun.price)}</Text>}</View>
            {indirim > 0 && <Text style={s.notice}>İndirimli fiyat bilgilendirme amaçlıdır; sepette liste fiyatı kullanılır.</Text>}
          </View>
          <Text style={s.heading}>Ürün açıklaması</Text><Text style={s.body}>{urun.description}</Text>
        </ScrollView>
        <View style={s.footer}><View style={{ flex: 1 }}><Text style={s.label}>Sepet fiyatı</Text><Text style={s.footerPrice} numberOfLines={1} adjustsFontSizeToFit>{para(urun.price)}</Text></View><View style={{ flex: 1.35 }}><Buton baslik="Sepete Ekle" ikon="bag-add-outline" onPress={() => { sepeteEkle(urun); router.push('/sepet'); }} /></View></View>
      </>}
    </SafeAreaView>
  </>;
}
const s = StyleSheet.create({
  container: mobilAlan, content: { padding: 16, paddingBottom: 24, gap: 12 },
  photo: { backgroundColor: renk.soft, height: 290, borderRadius: 10, overflow: 'hidden' }, image: { width: '100%', height: '100%' },
  discount: { position: 'absolute', top: 12, left: 12, backgroundColor: renk.danger, paddingHorizontal: 9, paddingVertical: 6, borderRadius: 4 }, discountText: { color: renk.white, fontSize: 11, fontWeight: '700' },
  gallery: { flexDirection: 'row', gap: 8 }, thumb: { width: 60, height: 60, borderRadius: 5, borderWidth: 2, borderColor: renk.line, overflow: 'hidden' }, thumbActive: { borderColor: renk.primary }, thumbImage: { width: '100%', height: '100%' },
  meta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, category: { color: renk.muted, fontWeight: '600', fontSize: 11, letterSpacing: 1.3 }, rating: { color: renk.primary, fontWeight: '600', fontSize: 13 },
  title: { color: renk.ink, fontSize: 24, lineHeight: 30, fontWeight: '700' }, priceBox: { backgroundColor: renk.white, borderColor: renk.line, borderWidth: 1, borderRadius: 8, padding: 12, gap: 6 }, label: { fontSize: 12, color: renk.muted }, priceRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10 }, price: { color: renk.ink, fontWeight: '700', fontSize: 25 }, original: { color: renk.muted, textDecorationLine: 'line-through', fontSize: 14 }, notice: { color: renk.muted, lineHeight: 17, fontSize: 11 },
  heading: { color: renk.ink, fontSize: 17, fontWeight: '700' }, body: { color: renk.muted, fontSize: 14, lineHeight: 23 }, footer: { backgroundColor: renk.white, borderTopWidth: 1, borderColor: renk.line, padding: 16, gap: 12, flexDirection: 'row', alignItems: 'center' }, footerPrice: { color: renk.ink, fontSize: 20, fontWeight: '700', marginTop: 3 },
});
