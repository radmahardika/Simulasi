# Simulasi Umroh 🕋

Simulasi 3D untuk latihan umroh sebelum berangkat. Kamu menjalani umroh seolah sedang berada di sana: dari hotel di Makkah, miqat Qarnul Manazil di Taif, perjalanan kembali ke Makkah, thawaf di Masjidil Haram, sa'i Shafa–Marwah, sampai tahallul. Semua langkah mengikuti materi **Manasik Umroh** rombongan.

**▶ Main:** https://radmahardika.github.io/simulasi/ *(aktif setelah GitHub Pages dinyalakan, lihat di bawah)*

![Thawaf](docs/referensi-visual/thawaf-third-1280x720.png)

## Game anak: Pencari Jejak Nabawi

`nabawi/index.html` adalah kartu petunjuk untuk berburu tempat di **pelataran** Masjid Nabawi dan sekitarnya secara langsung (anak 6–7 tahun). HP dipegang ayah/ibu; tidak ada peta atau tokoh di layar, dan tidak ada misi di Raudhah. Setiap misi punya 3 petunjuk (teka-teki, arah, bentuk) yang bisa dibacakan dengan 🔊. Lebih sedikit petunjuk berarti lebih banyak bintang. Setelah ketemu, anak mendapat cerita fakta, tantangan kecil, dan stempel paspor.

Ada 50 misi dalam 5 bab. Setiap 10 stempel, anak mendapat gelar baru:
1. Kenalan dengan pelataran: 🧭 Penjelajah Cilik
2. Pintu & jalan: 🔍 Pengamat Jeli
3. Waktu, alam & kebaikan: ☀️ Penjejak Ulung
4. Di sekitar masjid: 🕌 Sahabat Masjid Nabawi
5. Detektif ahli: 🌟 Bintang Pencari Jejak

Bab berikutnya terbuka setelah 8 stempel per bab, sehingga misi yang bergantung waktu (pagi, sore, malam) bisa dilompati dulu. Kemajuan disimpan di perangkat. Mockup yang disetujui ada di `docs/konsep-nabawi-nyata/` dan `docs/konsep-nabawi-50/`. Versi lama (`jelajah/`, Masjidil Haram) disimpan sebagai arsip.

## Cara main

- **HP:** joystick kiri untuk berjalan, geser layar untuk memutar kamera, tombol emas di kanan untuk beraksi.
- **Laptop:** WASD/panah untuk berjalan, **E**/Spasi untuk aksi, seret mouse untuk memutar kamera.
- Ikuti tanda **◆ emas** dan tujuan di bagian atas layar. Buku saku manasik ada di menu ☰.
- Thawaf & sa'i punya tombol **Ikuti arus** agar berjalan otomatis mengikuti jamaah.

## Alur (sesuai materi manasik)

| Bab | Lokasi | Yang dilatih |
|---|---|---|
| 1 | Hotel Makkah | Syarat/rukun/wajib (harus benar untuk lanjut) · mandi besar → wewangian di badan → pakaian ihram (ruang ganti) |
| 2 | Miqat Qarnul Manazil (Taif) | Miqat yang benar · sholat sunnah ihram · niat *Labbaika Allahumma 'umratan* · talbiyah |
| 3 | Perjalanan Taif → Makkah | Situasi larangan ihram (acak, beda pria/wanita) |
| 4 | Masjidil Haram | Wudhu · masuk kaki kanan + doa · doa melihat Ka'bah · tertib · **thawaf 7 putaran** · Multazam · tutup pundak · sholat di Maqam Ibrahim · istilam · zamzam |
| 5 | Mas'a | **Sa'i 7 kali** Shafa → Marwah · lari kecil di lampu hijau (pria) · dzikir di bukit · **tahallul** · doa keluar masjid |
| — | Rapor | Kesalahan fatal, pelanggaran (Dam), urutan, sunnah — bisa disalin ke grup WA |

### Aturan thawaf yang disimulasikan

- Mulai & akhiri di garis/lampu hijau **Hajar Aswad**, Ka'bah di **kiri** (berlawanan jarum jam).
- Putaran **batal** bila: berjalan terbalik (Ka'bah di kanan), masuk **Hijir Ismail**, batal wudhu, aurat terlihat.
- Sunnah: istilam di Hajar Aswad, isyarat (tanpa kecup) di Rukun Yamani, *Rabbanaa aatinaa* sebelum Hajar Aswad.
- Tata letak: Hajar Aswad → Rukun Iraqi (pintu, Multazam, Maqam Ibrahim) → Hijir Ismail → Rukun Syami → Rukun Yamani.

## Teknologi

- Web statis, tanpa build: [three.js](https://threejs.org) r160 (disertakan di `vendor/`, lisensi MIT).
- Bisa dibuka di browser HP mana pun yang mendukung WebGL.

```
index.html            # kerangka & HUD
src/main.js           # alur bab → rapor
src/engine.js         # renderer, kamera orang ketiga, kontrol, interaksi, peta mini
src/models.js         # model low-poly (jamaah, Ka'bah, Masjidil Haram, Mas'a, masjid miqat, hotel, bus)
src/ui.js             # HUD, soal, ruang ganti, rapor
src/data.js           # bank soal dari materi manasik
src/levels/*.js       # tiap bab
concept/              # sumber render referensi visual
docs/referensi-visual # papan referensi visual (arah kamera A dipilih)
```

### Menjalankan di komputer

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

### Menyalakan GitHub Pages

Settings → Pages → *Build and deployment* → Source: **Deploy from a branch** → Branch: **main** / **(root)** → Save.

---
*Alat latihan. Bangunan disederhanakan (skematis). Di Tanah Suci, tetap ikuti arahan pembimbing/muthawwif.*
