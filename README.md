# Sistem Jadwal Kuliah

Tugas Praktikum Pemrograman Mobile — Handling Lists & Data Rendering.
Dibuat dengan React Native (Expo Router + TypeScript), data statis (hardcode), 3 halaman utama.

## Cara Menjalankan

```bash
npm install
npx expo start
```

Scan QR code dengan aplikasi Expo Go, atau jalankan di emulator Android/iOS.

## Struktur Halaman (Expo Router)

| Halaman | Teknik Rendering | File |
|---|---|---|
| Ringkasan Mata Kuliah | `.map()` pada array statis | `app/(tabs)/index.tsx` |
| Daftar Pertemuan | `FlatList` + `keyExtractor`, `ItemSeparatorComponent`, `ListHeaderComponent`, `ListEmptyComponent` | `app/(tabs)/pertemuan.tsx` |
| Jadwal per Hari | `SectionList` dengan header hari bergaya berbeda | `app/(tabs)/jadwal.tsx` |

Navigasi antar halaman menggunakan Tab Navigator dari `expo-router` (`app/(tabs)/_layout.tsx`).

## Data

Seluruh data bersifat statis (hardcode), tersimpan di:
- `data/courses.ts` — 7 mata kuliah semester ini (Big Data, IPPL, Kerja Praktek, Pembelajaran Mesin, Pemrograman Mobile, Pemrosesan Bahasa Alami, Switching Routing dan Jaringan Nirkabel).
- `data/meetings.ts` — 55 pertemuan dari seluruh mata kuliah.
- `data/schedule.ts` — jadwal mingguan dikelompokkan per hari (Senin, Selasa, Rabu, Jumat).

## Catatan

- Halaman Daftar Pertemuan dilengkapi pencarian (search) sehingga `ListEmptyComponent` dapat teruji ketika hasil pencarian tidak ditemukan.
- Kerja Praktek tidak muncul di halaman Jadwal karena tidak memiliki ruang/hari/jam tetap, tapi tetap tampil di halaman Ringkasan.
