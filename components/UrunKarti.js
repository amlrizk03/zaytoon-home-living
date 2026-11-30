import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { renk, para } from '../utils/theme';

export default function UrunKarti({ urun, onPress }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={`${urun.title}, ${para(urun.price)}, Puan: ${urun.rating}`} onPress={onPress} style={({ pressed }) => [s.card, pressed && { opacity: 0.85 }]}>
    <View style={s.photo}>
      <Image accessibilityLabel={urun.title} source={urun.thumbnail} style={s.image} resizeMode="cover" />
      {urun.discountPercentage > 0 && <View style={s.tag}><Text style={s.tagText}>%{urun.discountPercentage}</Text></View>}
    </View>
    <View style={s.info}>
      <View style={s.meta}><Text style={s.category} numberOfLines={1}>{urun.category}</Text><Text style={s.rating} accessibilityLabel={`Puan: ${urun.rating}`}>★ {urun.rating.toFixed(1)}</Text></View>
      <Text style={s.title} numberOfLines={1}>{urun.title}</Text>
      <Text style={s.price} numberOfLines={1}>{para(urun.price)}</Text>
    </View>
  </Pressable>;
}
const s = StyleSheet.create({
  card: { flex: 1, maxWidth: '100%', minWidth: 0, backgroundColor: renk.white, borderRadius: 9, borderWidth: 1, borderColor: renk.line, shadowColor: renk.ink, shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 1 },
  photo: { height: 150, width: '100%', backgroundColor: renk.photo, borderTopLeftRadius: 8, borderTopRightRadius: 8, overflow: 'hidden', position: 'relative' },
  image: { width: '100%', height: 150 },
  tag: { position: 'absolute', top: 8, left: 8, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, backgroundColor: renk.danger },
  tagText: { color: renk.white, fontSize: 11, fontWeight: '700' },
  info: { padding: 9, gap: 5 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 4 },
  category: { color: renk.muted, fontSize: 11, flexShrink: 1 },
  rating: { color: renk.primary, fontSize: 11, fontWeight: '600' },
  title: { color: renk.ink, fontWeight: '600', fontSize: 13, lineHeight: 19 },
  price: { fontSize: 16, color: renk.ink, fontWeight: '700' },
});
