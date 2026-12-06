/* =====================================================================
   PRESENTASI "BIKIN GAME EDUKASI": pengaturan bersama
   Isi menu "Atur acara" disimpan di Spreadsheet ini (lembar "Pengaturan"),
   sehingga berlaku di semua perangkat yang membuka presentasi.

   Pemasangan (sekali saja, lihat backend/PASANG.md):
   1. Buat Google Spreadsheet baru, lalu Ekstensi > Apps Script.
   2. Hapus isi Kode.gs, tempel seluruh berkas ini, simpan.
   3. Pilih fungsi  pasang  lalu klik Jalankan (izinkan akses bila diminta).
   4. Terapkan > Deployment baru > Jenis: Aplikasi web
      Jalankan sebagai: Saya · Yang memiliki akses: Siapa saja > Terapkan.
   5. Salin URL aplikasi web (berakhiran /exec) dan kirim ke pembuat presentasi.

   Keamanan:
   - Siapa pun hanya bisa MEMBACA nama acara, nama, peran, angka, situs,
     dan sidik kode Boss (bukan kodenya).
   - MENGUBAH pengaturan dan melihat kode Boss perlu kata sandi Atur acara.
     Yang disimpan di sini hanya sidik (SHA-256) kata sandinya.
   ===================================================================== */

var SANDI_HASH = 'fb661b2987b2b7d7817d90b61cfb3d4b5e236d150385eaafb162df943f98d571';
var KUNCI = ['ev', 'nm', 'nick', 'roles', 'stats', 'site'];
var NAMA_LEMBAR = 'Pengaturan';

function doGet() {
  return jawab_(publik_(baca_()));
}

function doPost(e) {
  var m;
  try { m = JSON.parse(e.postData.contents); } catch (x) { return jawab_({ ok: false, pesan: 'Permintaan tidak terbaca.' }); }
  if (!m || sidik_(String(m.sandi || '')) !== SANDI_HASH) {
    Utilities.sleep(1000); // memperlambat tebak-tebakan kata sandi
    return jawab_({ ok: false, pesan: 'Kata sandi salah.' });
  }
  var o = baca_();
  if (m.aksi === 'masuk') return jawab_({ ok: true, code: o.code || '' });
  if (m.aksi === 'simpan') {
    var d = m.data || {};
    var kunci = LockService.getScriptLock();
    kunci.waitLock(10000);
    try {
      o = baca_();
      KUNCI.forEach(function (k) { if (typeof d[k] === 'string') o[k] = d[k].slice(0, 3000); });
      if (typeof d.code === 'string' && d.code.trim()) o.code = d.code.trim().slice(0, 100);
      o.diubah = new Date().toISOString();
      tulis_(o);
    } finally { kunci.releaseLock(); }
    var p = publik_(o); p.code = o.code || '';
    return jawab_(p);
  }
  return jawab_({ ok: false, pesan: 'Aksi tidak dikenal.' });
}

/* Jalankan sekali dari editor untuk menyiapkan lembar. */
function pasang() {
  lembar_();
  Logger.log('Lembar "' + NAMA_LEMBAR + '" siap. Lanjutkan: Terapkan > Deployment baru > Aplikasi web.');
}

function publik_(o) {
  var p = { ok: true, diubah: o.diubah || '' };
  KUNCI.forEach(function (k) { if (o[k] !== undefined && o[k] !== '') p[k] = String(o[k]); });
  p.codeHash = o.code ? sidik_(String(o.code).trim().toLowerCase()) : '';
  return p;
}

function lembar_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(NAMA_LEMBAR);
  if (!sh) {
    sh = ss.insertSheet(NAMA_LEMBAR);
    sh.getRange('A:B').setNumberFormat('@');
    sh.getRange(1, 1, 1, 2).setValues([['kunci', 'isi']]).setFontWeight('bold');
    sh.setColumnWidth(2, 480);
  }
  return sh;
}

function baca_() {
  var v = lembar_().getDataRange().getDisplayValues(), o = {};
  for (var i = 1; i < v.length; i++) if (v[i][0]) o[String(v[i][0])] = String(v[i][1]);
  return o;
}

function tulis_(o) {
  var sh = lembar_(), baris = [['kunci', 'isi']];
  Object.keys(o).forEach(function (k) {
    var isi = String(o[k]);
    if (/^[=+\-@]/.test(isi)) isi = "'" + isi; // cegah isian dibaca sebagai rumus
    baris.push([k, isi]);
  });
  sh.clearContents();
  sh.getRange('A:B').setNumberFormat('@');
  sh.getRange(1, 1, baris.length, 2).setValues(baris);
  sh.getRange(1, 1, 1, 2).setFontWeight('bold');
}

function sidik_(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)
    .map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}

function jawab_(isi) {
  return ContentService.createTextOutput(JSON.stringify(isi)).setMimeType(ContentService.MimeType.JSON);
}
