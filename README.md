# Bikin Game Edukasi dengan AI

Presentasi interaktif bergaya game untuk **Diklat Inovasi Pembelajaran Berbasis Game Edukasi**, bersama Jamaluddin (Tretan Jamal).

**Buka:** https://yukmain.id/presentasi-game-edukasi/

## Cara tampil
- Buka `index.html` di Chrome atau Edge (bisa tanpa internet), atau buka alamat di atas.
- Maju/mundur: `→` / `←`, Spasi, atau clicker. Pilih **Layar penuh** di layar pembuka.
- Menu **Atur acara** dikunci kata sandi. Kode babak Boss bisa diubah di sana (berlaku di browser itu saja); kode bawaan ada di `js/data.js` (`DS.code`).

## Angka langsung
Saat ada internet, angka di tab **YukMain.id** dan **Taneyan** diambil langsung dari backend kedua situs (Google Apps Script + Spreadsheet, hanya dibaca), lalu disimpan di browser untuk dipakai saat luring. Tanpa internet dan belum pernah tersambung, dipakai angka di `js/data.js`.

## Terbit di yukmain.id
Repo `tretanjamal/yukmain` menyalin repo ini ke folder `/presentasi-game-edukasi/` setiap kali yukmain terbit: otomatis setiap hari pukul 03.00 WIB, atau segera lewat GitHub → repo yukmain → Actions → "Terbitkan Yuk Main" → Run workflow.

Setelah mengubah presentasi: commit dan push repo ini, lalu jalankan workflow di atas (atau tunggu pukul 03.00 WIB).

Server menyimpan CSS dan JS sampai 4 jam. Setiap kali mengubahnya, naikkan angka `?v=` di `index.html` supaya pengunjung langsung mendapat versi baru.

Video di tab Kirim karya (`assets/video/tutor-taneyan.mp4`) adalah salinan video panduan Taneyan. Bila videonya diganti, sesuaikan detik `t` di `KIRIM` (`js/data.js`).

## Isi
`index.html` panggung · `css/style.css` gaya · `js/engine.js` alat bantu, suara, efek · `js/data.js` isi materi · `js/prompt.js` pembentuk prompt babak Boss · `js/qr.js` pembentuk kode QR presensi (tautannya diganti di Atur acara) · `js/demos.js` contoh mini-game · `js/app.js` navigasi dan tiap level · `assets/` gambar, ikon, kode QR, suara · `tools/` pembuat aset.
