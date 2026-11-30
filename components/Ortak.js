import React from 'react';
import { View, Text, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { renk } from '../utils/theme';
export function Buton({ baslik, onPress, ikon, ikincil = false }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.btn, ikincil && s.secondary, pressed && { opacity: 0.78 }]}>{ikon && <Ionicons name={ikon} size={20} color={ikincil ? renk.primary : '#fff'} />}<Text style={[s.btnText, ikincil && { color: renk.primary }]}>{baslik}</Text></Pressable>;
}
export function Durum({ yukleniyor, hata, tekrar, bosBaslik = 'Ürün bulunamadı.', bosMetin = 'Farklı bir kelimeyle tekrar arayabilirsin.', ikon = 'search-outline', aksiyon, aksiyonBaslik }) {
  if (yukleniyor) return <View style={s.state}><ActivityIndicator size="large" color={renk.primary} /><Text style={s.desc}>Ürünler yükleniyor…</Text></View>;
  return <View style={s.state}><View style={s.circle}><Ionicons name={hata ? 'cloud-offline-outline' : ikon} size={34} color={renk.primary} /></View><Text style={s.heading}>{hata ? 'Bir sorun oluştu' : bosBaslik}</Text><Text style={s.desc}>{hata || bosMetin}</Text>{(hata && tekrar) ? <Buton baslik="Tekrar Dene" ikon="refresh-outline" onPress={tekrar} /> : aksiyon ? <Buton baslik={aksiyonBaslik} onPress={aksiyon} /> : null}</View>;
}
const s = StyleSheet.create({ btn: { backgroundColor: renk.primary, minHeight: 50, borderRadius: 8, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 }, secondary: { backgroundColor: renk.soft, borderWidth: 1, borderColor: renk.line }, btnText: { color: '#fff', fontWeight: '700', fontSize: 15 }, state: { flex: 1, minHeight: 220, alignItems: 'center', justifyContent: 'center', padding: 26, gap: 12 }, circle: { width: 74, height: 74, borderRadius: 12, backgroundColor: renk.soft, alignItems: 'center', justifyContent: 'center' }, heading: { color: renk.ink, fontSize: 21, fontWeight: '700', textAlign: 'center' }, desc: { color: renk.muted, fontSize: 14, textAlign: 'center', lineHeight: 21 } });
