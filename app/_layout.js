import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SepetProvider } from '../context/SepetContext';
import { renk } from '../utils/theme';
export default function RootLayout() {
  return (
    <SepetProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerStyle: { backgroundColor: renk.bg }, headerTintColor: renk.ink, headerTitleStyle: { fontWeight: '700' }, headerShadowVisible: false, contentStyle: { backgroundColor: renk.bg } }}>
        <Stack.Screen name="index" options={{ title: 'ZAYTOON', headerShown: false }} />
        <Stack.Screen name="urun/[id]" options={{ title: 'Ürün Detayı' }} />
        <Stack.Screen name="sepet" options={{ title: 'Sepetim' }} />
      </Stack>
    </SepetProvider>
  );
}
