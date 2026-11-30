# ZAYTOON | Home & Living

React Native ve Expo ile geliştirilen, ürün listeleme, arama, kategori filtreleme ve alışveriş sepeti yönetimi özelliklerine sahip bir Ev & Yaşam e-ticaret uygulamasıdır.

## Kullanılan Teknolojiler

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

- Expo Router
- Context API
- React Hooks
- StyleSheet
- Expo Vector Icons

## Özellikler

- Kategori bazlı ürün listeleme ve filtreleme
- Debounce destekli canlı ürün arama
- Responsive ürün kartları
- Dinamik ürün detay sayfaları
- İndirimli fiyat hesaplama
- Context API ile sepet yönetimi
- Ürün ekleme, silme ve miktar güncelleme
- Dinamik toplam tutar ve adet hesaplama
- Asenkron veri yönetimi ve hata kontrolü
- Android, iOS ve Web desteği

## Proje Yapısı

```text
├── app/          # Ekranlar ve navigasyon
├── assets/       # Ürün görselleri
├── components/   # Yeniden kullanılabilir bileşenler
├── context/      # Global state yönetimi
├── data/         # Ürün kataloğu
├── utils/        # Yardımcı fonksiyonlar
├── tests/        # Otomatik testler
├── app.json
├── package.json
└── README.md
```

## Kurulum ve Çalıştırma

Bağımlılıkları yükleyin:

```bash
npm install
```

Uygulamayı başlatın:

```bash
npx expo start --go --clear
```

Mobil cihazda Expo Go ile QR kodunu okutun veya web tarayıcısında çalıştırmak için terminalde `w` tuşuna basın.

## Testler

```bash
npm test
```

## Veri Yönetimi

Ürün verileri, yerel katalog ve Promise tabanlı API simülasyonu üzerinden async/await kullanılarak alınmaktadır. Mevcut sürümde harici REST API bağlantısı bulunmamaktadır. Sepet işlemleri Context API ile merkezi olarak yönetilmektedir.

---

Mobil Programlama dersi kapsamında geliştirilmiştir.
