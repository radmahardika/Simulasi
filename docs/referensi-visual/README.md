# Referensi Visual

Semua frame di sini adalah **render 3D sungguhan** (three.js, WebGL), bukan ilustrasi. Artinya tampilan ini memang bisa dicapai di browser.

## 1. Arah kamera: pilih satu

| | Arah | Kelebihan | Kekurangan |
|---|---|---|---|
| **A** | Orang ketiga (rekomendasi) | Pemain melihat dirinya, Ka'bah, dan jamaah sekaligus. Posisi mudah dibaca. Kontrol joystick + tombol aksi cocok di HP. | Kamera perlu diatur di keramaian. |
| **B** | Isometrik / diorama | Paling ringan, gambaran "peta" sangat jelas. | Terasa seperti menonton maket, bukan berada di sana. |
| **C** | Orang pertama | Paling imersif ("aku yang sedang thawaf"). | Mudah pusing, susah membaca posisi di keramaian. |

![A](thawaf-third-1280x720.png)
![B](thawaf-iso-1280x720.png)
![C](thawaf-fps-1280x720.png)

## 2. Lokasi (gaya A)

| Frame | Momen di manasik |
|---|---|
| ![](hotel-1280x720.png) | **Hotel Madinah**: mandi besar → wewangian di badan → pakaian ihram |
| ![](birali-1280x720.png) | **Masjid Bir Ali**: sholat sunnah ihram, niat, talbiyah |
| ![](thawaf-third-1280x720.png) | **Thawaf**: putaran 3, mendekati Hajar Aswad, Ka'bah di kiri, Maqam Ibrahim di depan |
| ![](sai-1280x720.png) | **Sa'i**: zona lampu hijau, lari kecil bagi pria |

## 3. Tampilan di HP (portrait)

<img src="thawaf-third-430x932.png" width="260"> <img src="sai-430x932.png" width="260">

## Prinsip visual

- **Low-poly hangat**: marmer putih, emas kiswah, langit malam biru tua di Masjidil Haram, siang cerah di Bir Ali.
- **Jamaah tanpa wajah**: sopan, ringan, dan fokus pada gerakan. Pria memakai ihram dengan bahu kanan terbuka saat thawaf; wanita memakai pakaian yang menutup aurat dengan beragam warna.
- **Penanda pemain**: cincin emas di kaki, agar tidak hilang di keramaian.
- **HUD**: kartu kaca gelap. Kiri atas: putaran. Tengah atas: tujuan. Kanan atas: peta mini. Bawah: bacaan doa (latin + arti). Joystick di kiri, tombol aksi kontekstual di kanan (Istilam, Doa, Niat, Lari kecil).
- **Akurasi tata letak**: Hajar Aswad → Rukun Iraqi (pintu & Maqam Ibrahim di sisi ini) → Hijir Ismail → Rukun Syami → Rukun Yamani → Hajar Aswad, berlawanan arah jarum jam.

## Catatan

- Bentuk bangunan disederhanakan (skematis), bukan replika arsitektur.
- Tidak ada foto berhak cipta di repo ini; semua visual dirender dari kode di `concept/`.
