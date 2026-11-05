# Simulasi Umroh 🕋

Simulasi 3D untuk latihan umroh sebelum berangkat. Pemain menjalani umroh seolah sedang berada di sana: dari hotel di Madinah, miqat Bir Ali, thawaf di Masjidil Haram, sa'i Shafa–Marwah, sampai tahallul. Semua langkah mengikuti materi **Manasik Umroh** rombongan.

> Status: **tahap referensi visual**. Game belum dibuat; arah visual menunggu persetujuan.

## Referensi visual

![Arah kamera](docs/referensi-visual/board-arah-visual.png)

![Lokasi & momen](docs/referensi-visual/board-lokasi.png)

Detail tiap frame dan pilihan arah: [docs/referensi-visual](docs/referensi-visual/README.md).

## Rencana alur (sesuai materi manasik)

| Bab | Lokasi | Yang dilatih |
|---|---|---|
| 1 | Hotel Madinah | Mandi besar → wewangian di badan → pakaian ihram |
| 2 | Masjid Bir Ali (miqat) | Sholat sunnah ihram, niat *Labbaika Allahumma 'umratan*, talbiyah |
| 3 | Bus ke Makkah | Larangan ihram (situasi acak) |
| 4 | Masjidil Haram | Kaki kanan + doa masuk, doa melihat Ka'bah, wudhu |
| 5 | Mataf | Thawaf 7 putaran: mulai di Hajar Aswad, Ka'bah di kiri, istilam, Rukun Yamani, *Rabbanaa aatinaa*, hindari Hijir Ismail |
| 6 | Multazam · Maqam Ibrahim · Zamzam | Doa, sholat 2 rakaat, minum zamzam |
| 7 | Mas'a | Sa'i 7 kali, Shafa → Marwah, lari kecil di lampu hijau (pria) |
| 8 | Tahallul | Cukur/potong rambut, doa keluar masjid |
| — | Rapor | Rukun, Wajib (Dam), sunnah yang terlewat |

## Teknologi (rencana)

- Web, dimainkan langsung di browser HP: **three.js** (WebGL), tanpa instal aplikasi
- Di-host gratis lewat **GitHub Pages**
- Gaya low-poly agar ringan di HP kelas menengah

## Struktur

```
concept/                 # sumber render referensi visual (three.js)
docs/referensi-visual/   # hasil render & papan referensi
```

Render ulang referensi: `cd concept && npm i && python3 render.py thawaf-third,sai,birali,hotel`

---
*Alat latihan. Di Tanah Suci, tetap ikuti arahan pembimbing/muthawwif.*
