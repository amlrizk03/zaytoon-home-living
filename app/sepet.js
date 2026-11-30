import React from 'react';
import { View, Text, FlatList, Image, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSepet } from '../context/SepetContext';
import { Buton, Durum } from '../components/Ortak';
import { renk, para, mobilAlan } from '../utils/theme';
export default function SepetSayfasi() {
  const router = useRouter();
  const { sepet, urunSil, adetArtir, adetAzalt, toplamTutar, toplamAdet } = useSepet();
  const devamEt = () => router.navigate('/');
  function sepetUrunuGoster({ item }) {
    return <View style={s.card}>
      <View style={s.photo}><Image source={item.thumbnail} style={s.image} resizeMode="cover" /></View>
      <View style={s.info}><Text numberOfLines={2} style={s.name}>{item.title}</Text><Text style={s.unit}>Birim fiyat: {para(item.price)}</Text><Text style={s.linePrice}>{para(item.price * item.adet)}</Text>
      <View style={s.actions}><View style={s.stepper}><Pressable accessibilityRole="button" accessibilityLabel={`${item.title} adedini azalt`} disabled={item.adet <= 1} style={[s.step, item.adet <= 1 && { opacity: 0.35 }]} onPress={() => adetAzalt(item.id)}><Ionicons name="remove" size={20} color={renk.ink} /></Pressable><Text style={s.qty}>{item.adet}</Text><Pressable accessibilityRole="button" accessibilityLabel={`${item.title} adedini artır`} style={s.step} onPress={() => adetArtir(item.id)}><Ionicons name="add" size={20} color={renk.ink} /></Pressable></View><Pressable accessibilityRole="button" accessibilityLabel={`${item.title} ürününü sil`} onPress={() => urunSil(item.id)} style={s.remove}><Ionicons name="trash-outline" size={15} color={renk.muted} /><Text style={s.removeText}>Ürünü Sil</Text></Pressable></View></View>
    </View>;
  }
  return <SafeAreaView style={s.container} edges={['bottom', 'left', 'right']}>
    <View style={s.header}><View><Text style={s.title}>Alışveriş sepetin</Text><Text style={s.subtitle}>Toplam ürün adedi: {toplamAdet}</Text></View></View>
    {sepet.length === 0 ? <Durum bosBaslik="Sepetiniz boş." bosMetin="Beğendiğin ürünleri keşfetmeye başla." ikon="cart-outline" aksiyon={devamEt} aksiyonBaslik="Alışverişe Dön" /> : <>
      <FlatList data={sepet} keyExtractor={item => String(item.id)} renderItem={sepetUrunuGoster} contentContainerStyle={s.list} showsVerticalScrollIndicator={false} />
      <View style={s.summary}><Text style={s.summaryTitle}>Sipariş özeti</Text><View style={s.summaryRow}><Text style={s.subtitle}>Toplam ürün adedi</Text><Text style={s.summaryValue}>{toplamAdet}</Text></View><View style={s.divider} /><View style={s.summaryRow}><Text style={s.totalLabel}>Toplam tutar</Text><Text style={s.total}>{para(toplamTutar)}</Text></View><Text style={s.note}>Tutar, ürünlerin orijinal fiyatları üzerinden hesaplanır.</Text><Buton baslik="Alışverişe Devam Et" ikon="arrow-back" onPress={devamEt} /></View>
    </>}
  </SafeAreaView>;
}
const s = StyleSheet.create({ container: mobilAlan, header: { padding: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }, kicker: { fontSize: 10, fontWeight: '700', letterSpacing: 1.4, color: renk.primary, marginBottom: 7 }, title: { color: renk.ink, fontSize: 25, fontWeight: '700' }, subtitle: { color: renk.muted, fontSize: 13, marginTop: 5 }, bag: { backgroundColor: renk.soft, borderRadius: 15, width: 50, height: 50, alignItems: 'center', justifyContent: 'center' }, list: { padding: 18, paddingTop: 0, gap: 12 }, card: { flexDirection: 'row', backgroundColor: '#fff', borderWidth: 1, borderColor: renk.line, borderRadius: 8, padding: 11, gap: 10 }, photo: { width: 79, height: 93, backgroundColor: renk.photo, borderRadius: 5, overflow: 'hidden' }, image: { width: '100%', height: '100%' }, info: { flex: 1, gap: 5 }, name: { fontSize: 15, fontWeight: '700', color: renk.ink }, unit: { fontSize: 12, color: renk.muted }, linePrice: { color: renk.primary, fontWeight: '700', fontSize: 18 }, actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 7 }, stepper: { flexDirection: 'row', alignItems: 'center', borderRadius: 10, backgroundColor: renk.soft }, step: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }, qty: { minWidth: 23, textAlign: 'center', fontWeight: '700', color: renk.ink }, remove: { minHeight: 36, flexDirection: 'row', gap: 4, alignItems: 'center' }, removeText: { fontWeight: '600', color: renk.muted, fontSize: 12 }, summary: { padding: 18, gap: 11, backgroundColor: '#fff', borderTopWidth: 1, borderColor: renk.line, borderTopLeftRadius: 0, borderTopRightRadius: 0 }, summaryTitle: { fontSize: 19, fontWeight: '700', color: renk.ink }, summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, summaryValue: { fontWeight: '700', color: renk.ink }, divider: { height: 1, backgroundColor: renk.line }, totalLabel: { color: renk.ink, fontSize: 16, fontWeight: '700' }, total: { color: renk.primary, fontWeight: '700', fontSize: 25 }, note: { fontSize: 11, lineHeight: 16, color: renk.muted } });
