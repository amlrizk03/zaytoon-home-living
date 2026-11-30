import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, ScrollView, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import UrunKarti from '../components/UrunKarti';
import { Durum } from '../components/Ortak';
import { useSepet } from '../context/SepetContext';
import { renk, mobilAlan } from '../utils/theme';
import { KATEGORILER, urunleriGetir, kategoriFiltrele } from '../utils/urunApi';

export default function AnaSayfa() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const kartGenisligi = (Math.min(width, 480) - 32 - 12) / 2;
  const { toplamAdet } = useSepet();
  const [urunler, setUrunler] = useState([]);
  const [aramaMetni, setAramaMetni] = useState('');
  const [kategori, setKategori] = useState('all');
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');
  const [yenile, setYenile] = useState(0);
  const sorgu = aramaMetni.trim();

  useEffect(() => {
    const controller = new AbortController();
    let aktif = true;
    setYukleniyor(true);
    setHata('');
    const zamanlayici = setTimeout(async () => {
      try {
        const liste = await urunleriGetir(sorgu, controller.signal);
        if (aktif) setUrunler(liste);
      } catch (error) {
        if (aktif) setHata('Ürünler yüklenemedi. Tekrar deneyebilirsin.');
      } finally {
        if (aktif) setYukleniyor(false);
      }
    }, sorgu ? 350 : 0);
    return () => { aktif = false; clearTimeout(zamanlayici); controller.abort(); };
  }, [sorgu, yenile]);

  const sonuc = kategoriFiltrele(urunler, kategori);
  const baslik = sorgu ? 'Arama sonuçları' : kategori === 'all' ? 'Tüm ürünler' : KATEGORILER.find(k => k.id === kategori).ad;
  return <>
    <Stack.Screen options={{
      headerShown: false,
    }} />
    <SafeAreaView style={s.container} edges={['top', 'bottom', 'left', 'right']}>
      <View style={s.masthead}>
        <View><Text accessibilityLabel="Zaytoon, Ürünler" style={s.brand}>ZAYTOON</Text><Text style={s.brandLight}>EV & YAŞAM</Text></View>
        <Pressable accessibilityRole="button" accessibilityLabel={`Sepetim, ${toplamAdet} ürün`} onPress={() => router.push('/sepet')} style={s.cart}>
          <Ionicons name="bag-handle-outline" size={20} color={renk.primary} /><Text style={s.cartText}>Sepetim ({toplamAdet})</Text>
        </Pressable>
      </View>
      <View style={s.controls}>
        <View style={s.search}>
          <Ionicons name="search-outline" size={21} color={renk.muted} />
          <TextInput accessibilityLabel="Ürün ara" value={aramaMetni} onChangeText={setAramaMetni} placeholder="Ürün ara (örn. seramik)" placeholderTextColor={renk.muted} style={s.input} autoCapitalize="none" autoCorrect={false} returnKeyType="search" />
          {!!aramaMetni && <Pressable accessibilityRole="button" accessibilityLabel="Aramayı temizle" hitSlop={8} onPress={() => setAramaMetni('')}><Ionicons name="close-outline" size={23} color={renk.ink} /></Pressable>}
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={s.tabs}>
          {KATEGORILER.map(k => <Pressable key={k.id} accessibilityRole="button" accessibilityState={{ selected: kategori === k.id }} onPress={() => setKategori(k.id)} style={[s.tab, kategori === k.id && s.tabActive]}>
            <Text style={[s.tabText, kategori === k.id && s.tabTextActive]}>{k.ad}</Text>
          </Pressable>)}
        </ScrollView>
      </View>
      <View style={s.section}><Text style={s.sectionTitle}>{baslik}</Text>{!yukleniyor && !hata && <Text style={s.count}>{sonuc.length} ürün</Text>}</View>
      {yukleniyor || hata ? <Durum yukleniyor={yukleniyor} hata={hata} tekrar={() => setYenile(n => n + 1)} /> : <FlatList
        data={sonuc} keyExtractor={item => String(item.id)} numColumns={2}
        columnWrapperStyle={s.row} contentContainerStyle={s.list} keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false} refreshing={false} onRefresh={() => setYenile(n => n + 1)}
        renderItem={({ item }) => <View style={{ width: kartGenisligi }}><UrunKarti urun={item} onPress={() => router.push('/urun/' + item.id)} /></View>}
        ListEmptyComponent={<Durum bosMetin="Başka bir ürün veya kategori dene." aksiyon={() => { setAramaMetni(''); setKategori('all'); }} aksiyonBaslik="Tüm Ürünler" />}
      />}
    </SafeAreaView>
  </>;
}
const s = StyleSheet.create({
  container: mobilAlan,
  masthead: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: renk.line },
  brand: { color: renk.primary, fontSize: 25, fontWeight: '700', letterSpacing: 2.8 },
  brandLight: { color: renk.muted, fontSize: 9, fontWeight: '600', letterSpacing: 2.4, marginTop: 2 },
  cart: { flexDirection: 'row', alignItems: 'center', gap: 5, minHeight: 44, paddingHorizontal: 10, borderWidth: 1, borderColor: renk.line, borderRadius: 8, backgroundColor: renk.white },
  cartText: { color: renk.ink, fontSize: 12, fontWeight: '600' },
  controls: { paddingTop: 12, borderBottomWidth: 1, borderColor: renk.line },
  search: { marginHorizontal: 16, backgroundColor: renk.soft, borderRadius: 9, minHeight: 48, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 9 },
  input: { flex: 1, minHeight: 46, color: renk.ink, fontSize: 14 },
  tabs: { paddingHorizontal: 16, paddingVertical: 13, gap: 8 },
  tab: { paddingHorizontal: 12, paddingVertical: 9, borderRadius: 7, backgroundColor: renk.soft, minHeight: 42, justifyContent: 'center' },
  tabActive: { backgroundColor: renk.primary },
  tabText: { fontSize: 13, fontWeight: '600', color: renk.ink },
  tabTextActive: { color: renk.white },
  section: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: renk.ink, fontSize: 20, fontWeight: '700', flexShrink: 1 },
  count: { color: renk.muted, fontSize: 13 },
  list: { paddingHorizontal: 16, paddingBottom: 24, gap: 12 },
  row: { gap: 12 },
});
