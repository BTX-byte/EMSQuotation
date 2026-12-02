# NotaRapat — Aplikasi iOS (Capacitor)

Proyek ini membungkus web app di `../notulen` menjadi aplikasi iOS asli.
Kode aplikasinya tetap satu: ubah `notulen/index.html`, lalu jalankan `npm run sync`.

## Yang dibutuhkan

- Mac dengan **Xcode 16+** (gratis dari App Store)
- **Node.js 22+** dan **CocoaPods** (`brew install cocoapods`)
- Untuk tes di iPhone: Apple ID biasa sudah cukup
- Untuk rilis di App Store: **Apple Developer Program** (USD 99/tahun)

## Menjalankan pertama kali

```bash
cd ios-app
npm install
npm run ios        # salin web app → pod install → buka Xcode
```

Di Xcode:

1. Pilih target **App** → tab **Signing & Capabilities** → pilih **Team** (Apple ID Anda).
2. Kalau Bundle Identifier `id.notarapat.app` sudah dipakai orang lain, ganti dengan milik Anda
   (ubah juga `appId` di `capacitor.config.json`).
3. Colokkan iPhone (atau pilih Simulator), lalu tekan ▶︎ **Run**.
4. Di iPhone pertama kali: **Pengaturan › Umum › VPN & Manajemen Perangkat** → percayai developer Anda.

## Setelah mengubah web app

```bash
npm run sync       # salin ulang ../notulen ke aplikasi
```

## Perbedaan versi aplikasi iOS dengan versi web

| Fitur | Web / PWA | Aplikasi iOS |
|---|---|---|
| Transkripsi live | Web Speech API (terbaik di Chrome) | Pengenalan ucapan **native iOS** (plugin `@capacitor-community/speech-recognition`) |
| Rekaman audio disimpan | Ya | Belum: saat merekam, mikrofon dipakai oleh pengenalan ucapan |
| Upload file audio/transkrip | Ya | Ya (dari Files / iCloud Drive) |
| Ekspor Word / Markdown | Download file | Lewat **share sheet** iOS (simpan ke Files, kirim via WhatsApp/Email, dll.) |
| Cetak PDF | Ya | Disembunyikan (pakai ekspor Word lalu simpan sebagai PDF) |

Izin yang diminta (sudah diisi di `ios/App/App/Info.plist`): Mikrofon dan Pengenalan Ucapan.

## Rilis ke App Store (ringkas)

1. Buat app baru di [App Store Connect](https://appstoreconnect.apple.com) dengan Bundle ID yang sama.
2. Di Xcode: **Product › Archive** → **Distribute App** → **App Store Connect**.
3. Lengkapi screenshot, deskripsi, dan **Privacy Policy URL**, lalu kirim untuk review.

> **Penting sebelum rilis publik:** versi sekarang meminta pengguna mengisi API key sendiri
> (disimpan di perangkat). Untuk aplikasi publik di App Store, sebaiknya tambahkan backend
> (login + server yang menyimpan API key + pembayaran/langganan lewat In-App Purchase).
> Apple juga cenderung menolak aplikasi yang hanya "membungkus website", jadi fitur native
> (pengenalan suara, share sheet) membantu, dan backend + akun pengguna akan memperkuatnya.

## Build otomatis

Workflow `.github/workflows/ios-build.yml` mem-build proyek ini di Mac milik GitHub
(Simulator, tanpa signing) setiap ada perubahan di `ios-app/` atau `notulen/`,
untuk memastikan proyek Xcode tetap bisa di-compile.
