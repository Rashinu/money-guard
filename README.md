# Money Guard — Kişisel Bütçe Takip Uygulaması

Gelir ve giderlerini takip etmek, istatistiklerini görmek için yaptığım React tabanlı bir web uygulaması.

## Özellikler

- Kullanıcı kaydı ve girişi (JWT tabanlı)
- Gelir / gider işlemi ekleme, düzenleme, silme
- Kategoriye göre harcama grafiği (Doughnut chart)
- Aylık istatistik görünümü
- Canlı döviz kurları (Currency sekmesi)
- Mobil uyumlu tasarım

## Kullanılan Teknolojiler

- React 18 + Vite
- Redux Toolkit (state yönetimi)
- React Hook Form + Yup (form doğrulama)
- Chart.js / react-chartjs-2 (grafik)
- React DatePicker
- CSS Modules

## Kurulum

```bash
npm install
```

`.env` dosyası oluştur:

```
VITE_API_BASE_URL=https://wallet.b.goit.study/api
```

Sonra çalıştır:

```bash
npm run dev
```

## Notlar

Backend olarak GoIT'in hazır wallet API'sini kullandım (`wallet.b.goit.study`).  
İstatistik sayfasında ay/yıl seçerek o döneme ait harcamaları görebilirsin.
