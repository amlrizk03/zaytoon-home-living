export const renk = {
  bg: '#F9F8F4', white: '#FFFFFF', ink: '#1E241E', muted: '#6B7267',
  primary: '#3B4D3B', soft: '#E8ECE6', photo: '#E8ECE6', line: '#E2E0D8',
  gold: '#3B4D3B', danger: '#C85A32',
};
export const mobilAlan = { flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center', backgroundColor: renk.bg };
export const para = tutar => `${Number(tutar).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₺`;
export const kategoriAdi = kategori => kategori || 'Ürün';
