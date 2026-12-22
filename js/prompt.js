/* Pembentuk prompt di babak Boss. Isi genre, gaya, dan level ada di data.js.
   Tugas berkas ini: menyusun kalimat yang tidak saling bertabrakan untuk setiap pilihan formulir.
   build(form) = prompt utama, poles(form) = tiga prompt lanjutan, catatan(form) = pemberitahuan untuk guru. */
GE.prompt = (() => {
  const { GEN, GAYA, LEVELS, FIT, MODES } = GE.data;
  const TANPA_SKOR = 3, NYAWA = 0, BINTANG = 1, WAKTU = 2;
  const besar = t => t.charAt(0).toUpperCase() + t.slice(1);
  const butir = f => String(f.materi || '').split('\n').map(x => x.trim()).filter(Boolean);

  /* Semua keputusan diambil sekali di sini, lalu dipakai oleh build, poles, dan catatan. */
  function baca(f) {
    const g = GEN.find(x => x.id === f.jenis) || GEN[0];
    const md = MODES[+f.mode] || MODES[0];
    let lv = LEVELS[+f.level] || LEVELS[0];
    const tukarLevel = lv.j === 'terus' && !!g.tamat;
    if (tukarLevel) lv = LEVELS[2];
    const isi = butir(f), um = +f.umpan || 0;
    return {
      g, md, lv, tukarLevel, isi, um, n: isi.length, kurang: isi.length > 0 && isi.length < lv.b,
      skor: um !== TANPA_SKOR, dua: md.id !== 'hp', P: md.id === 'proyektor' ? 'tim' : 'pemain',
      gaya: GAYA[+f.gaya] || GAYA[0], unit: g.u || 'level',
      fit: (f.fit || []).map(i => FIT[i]).filter(Boolean),
      tambah: !!f.tambah, custom: String(f.custom || '').trim(),
      tema: String(f.tema || '').trim() || 'bebas, dekat dengan dunia murid Indonesia',
      kelas: String(f.kelas || '').trim() || '(isi kelas)', mapel: String(f.mapel || '').trim() || '(isi mapel)',
      tp: String(f.tp || '').trim() || '(isi tujuan pembelajaran)'
    };
  }

  function nilai(c) {
    const milik = c.dua ? ` Hasil setiap ${c.P} dihitung sendiri-sendiri.` : '';
    if (c.um === TANPA_SKOR) return `Tanpa skor, nyawa, combo, dan hitungan waktu. Kemajuan ditunjukkan dengan jumlah butir yang sudah dikuasai.${milik}`;
    if (c.um === NYAWA) {
      const ny = c.g.nv || (c.dua ? `Setiap ${c.P} punya 3 nyawa per giliran; bila habis, gilirannya selesai, bukan gamenya.` : `Pemain punya 3 nyawa. Bila habis, ulangi ${c.unit} itu saja, bukan dari awal.`);
      return `Skor bertambah setiap benar, dengan combo untuk benar beruntun. ${ny}${milik}`;
    }
    if (c.um === WAKTU) return `Skor dengan batas waktu yang longgar di setiap tantangan. Waktu habis tidak menghukum, hanya tanpa bonus. Combo untuk benar beruntun.${milik}`;
    return c.lv.j === 'terus' ? `Skor bertambah setiap benar, dan 1 sampai 3 bintang diberikan di akhir permainan menurut ketepatan jawaban.${milik}`
      : `Skor bertambah setiap benar, dan 1 sampai 3 bintang diberikan di akhir setiap ${c.unit} menurut ketepatan jawaban, bukan kecepatan.${milik}`;
  }

  function panjang(c) {
    const { lv, unit } = c;
    if (lv.j === 'terus') return 'Permainan tanpa akhir: berlangsung sampai pemain memilih Selesai atau kesempatannya habis. Tantangan bertambah sulit setiap 5 jawaban benar.';
    if (lv.j === 'satu') return `Satu ${unit} yang utuh, selesai dalam sekitar ${lv.m} menit.`;
    return `${lv.l} ${unit}, seluruhnya sekitar ${lv.m} menit.${lv.boss ? ' Setelah itu ada tantangan boss: bar nyawanya berkurang setiap jawaban benar.' : ''}`;
  }

  function sulit(c) {
    const { lv, unit } = c;
    const awal = 'Tantangan pertama sangat mudah dan sekaligus mengajarkan cara bermain, tanpa layar teks yang panjang.';
    if (c.kurang && !c.tambah) return `${awal} Butirnya sedikit, jadi kesulitan naik dari cara menampilkannya: mula-mula gambar dengan nama, lalu gambar saja, lalu nama atau ciri-cirinya saja. Butir yang sama tidak muncul dua kali berurutan.${c.g.rt ? ' Kecepatan hanya naik sedikit, paling banyak 25% dari awal.' : ''}`;
    if (lv.j === 'satu') return `${awal} Setelah itu contoh makin mirip satu sama lain sampai akhir babak.`;
    const tahap = lv.j === 'terus' ? 'Awalnya contoh yang jelas, lalu contoh yang kurang umum, lalu contoh yang mirip dan sering tertukar'
      : `${besar(unit)} pertama memakai contoh yang jelas, ${unit} berikutnya contoh yang kurang umum, dan ${unit} terakhir contoh yang mirip atau sering tertukar`;
    return `${awal} Kesulitan naik dari materinya: ${tahap}.${c.g.rt ? ' Kecepatan hanya naik sedikit, paling banyak 25% dari awal.' : ''}`;
  }

  function materi(c) {
    const { n, lv } = c;
    if (!n) return `Buat ${lv.b} butir materi yang akurat, sesuai tujuan pembelajaran dan tingkat kelas. Hindari contoh yang jawabannya masih diperdebatkan.`;
    const daftar = `(${n} butir):\n${c.isi.join('\n')}`;
    if (c.kurang && c.tambah) return `Gunakan materi berikut, lalu tambahkan contoh sejenis yang akurat sampai ${lv.b} butir. Tandai tambahanmu dengan baru: true ${daftar}`;
    return `Gunakan hanya materi berikut dan jangan menambah fakta lain ${daftar}`;
  }

  function kelas(c) {
    const { md, g, P } = c, t = (g.t || '').replace(/\{P\}/g, P);
    const papan = c.skor ? `skor kedua ${P} selalu tampil besar di atas` : `jumlah butir yang dikuasai kedua ${P} tampil di atas`;
    const akhir = c.skor ? `Layar akhir mengumumkan pemenang, atau seri bila nilainya sama.` : `Layar akhir merayakan kedua ${P} tanpa menyebut pemenang.`;
    if (md.id === 'proyektor') return `- Satu layar proyektor untuk satu kelas. Kelas dibagi 2 tim, nama tim bisa diubah sebelum mulai.
- ${besar(t)}
- Giliran tim yang aktif disorot jelas dan ${papan}.${c.skor ? ' Guru punya tombol kecil untuk menambah atau mengurangi skor.' : ''}
- ${akhir}
- Teks utama minimal 56 px pada panggung agar terbaca dari belakang kelas.`;
    if (md.id === 'pasangan') return `- Dua murid memakai satu perangkat. Nama pemain bisa diisi sebelum mulai.
- ${besar(t)}
- Giliran yang aktif disorot jelas dan ${papan}.
- ${akhir}
- Teks utama minimal 40 px pada panggung.`;
    return `- Setiap murid bermain sendiri di HP atau laptop. Di HP, tampilkan ajakan memutar layar bila masih tegak, dan letakkan tombol sentuh dalam jangkauan jempol.
${g.s ? `- ${g.s}\n` : ''}- Kemajuan tersimpan di perangkat.
- Teks utama minimal 40 px pada panggung.`;
  }

  function fitur(c) {
    return c.fit.map(x => {
      if (x.id === 'power') return `Power-up yang jumlahnya terbatas, khusus untuk game ini: ${c.g.w}.`;
      if (x.id === 'papan' && !c.skor) return 'Papan kemajuan: 5 catatan terakhir (nama dan jumlah butir yang dikuasai) tersimpan di localStorage.';
      if (x.id === 'boss') return c.lv.boss ? '' : c.lv.j === 'terus' ? 'Boss muncul setiap 10 jawaban benar; bar nyawanya berkurang setiap jawaban benar.' : 'Tantangan boss di akhir: bar nyawanya berkurang setiap jawaban benar, dan soalnya diambil dari butir yang tadi salah.';
      if (x.id === 'latihan' && !c.skor) return '';
      if (x.id === 'lencana' && !c.skor) return 'Lencana prestasi yang muncul dengan animasi, misalnya semua butir dikuasai atau berhasil memperbaiki jawaban yang salah.';
      return x.p;
    }).filter(Boolean);
  }

  function build(f) {
    const c = baca(f), { g, lv, unit } = c, ft = fitur(c);
    const hasil = lv.j === 'multi' ? `hasil setiap ${unit}` : '';
    const hud = [c.skor ? 'skor' : 'jumlah butir dikuasai', c.um === NYAWA ? (g.nv ? '' : 'nyawa') : '', c.um === WAKTU ? 'sisa waktu' : '', lv.j === 'multi' ? `${unit} ke berapa` : ''].filter(Boolean).join(', ');
    let k = 0; const S = t => `\n${++k}. ${t}\n`;
    return `Buatkan satu game edukasi lengkap dalam satu file HTML untuk murid ${c.kelas}, mata pelajaran ${c.mapel}. Game ini akan langsung dipakai di kelas, jadi harus bisa dimainkan sampai selesai begitu filenya dibuka.

Bila ada yang harus dikorbankan, dahulukan sesuai urutan ini: berjalan tanpa error, mekanik inti yang seru dan mengajarkan materi, gambar yang bagus, baru fitur lain.
${S('GAME')}- Tujuan pembelajaran: ${c.tp}
- Tema dan tokoh: ${c.tema}. Beri judul game yang menarik.
- Genre: ${g.n}. ${g.p}
- Pemain hanya bisa maju bila memahami materi. Bila materinya dihapus, game ini tidak bisa dimainkan.
- Satu putaran (tantangan, aksi, hasil) berlangsung 5 sampai 15 detik.
- Panjang: ${panjang(c)}
- Nilai: ${nilai(c)}
${S('MATERI DAN KESULITAN')}- ${materi(c)}
- ${sulit(c)}
- Acak urutan butir dan letak jawaban setiap kali bermain.
- Simpan semua materi di satu konstanta MATERI di bagian paling atas script, dengan komentar cara menggantinya. Setiap butir berisi jawaban, alasan satu kalimat, dan gambarnya.
${S('SAAT MURID SALAH')}- ${g.rt ? 'Permainan berhenti sejenak, lalu tampilkan' : 'Tampilkan'} jawaban yang benar dan alasannya dalam satu kalimat ramah. Lanjut setelah pemain menekan tombol atau setelah 4 detik.
- Butir yang salah muncul lagi beberapa tantangan kemudian sebagai kesempatan baru.
- Layar akhir menampilkan butir yang sempat salah beserta alasannya, untuk dibahas bersama.
${S('CARA MAIN DI KELAS')}${kelas(c)}
${S('TAMPILAN')}- Gaya: ${c.gaya.p}
- Gambar setiap benda materi dengan bentuk khasnya sendiri sehingga dikenali tanpa membaca namanya. Jangan memakai emoji, dan jangan mengganti gambar dengan kotak bertulisan. Bila butirnya kata, angka, atau konsep, gambarkan situasi atau contohnya.
- Tokoh utama sesuai tema, bernapas dan berkedip saat diam, serta bereaksi saat benar dan salah.
- Latar tiga lapis yang menunjukkan tempat ceritanya: jauh, tengah, dan dekat.
- Rasa bermain: tombol memantul saat ditekan, partikel saat benar, getaran ringan saat salah${c.skor ? ', angka skor melayang' : ''}. Pakai seperlunya agar materi tetap paling menonjol.
${S('LAYAR, SUARA, DAN KONTROL')}- Alur: judul, permainan, ${hasil ? hasil + ', ' : ''}lalu layar akhir dengan tombol main lagi. Ada tombol jeda, suara, dan layar penuh. Selama bermain tampil: ${hud}.
- Efek suara untuk klik, benar, salah, dan menang, serta musik latar lembut yang bisa dimatikan. Semua dibuat dengan Web Audio dan mulai setelah klik pertama.
- Semua bisa dimainkan dengan mouse, sentuhan, dan keyboard (${g.k}). Tombol minimal 120 px pada panggung.
- Benar dan salah ditandai ikon dan teks, tidak hanya warna. Bahasa Indonesia sederhana sesuai usia murid.
${ft.length ? S('FITUR TAMBAHAN') + ft.map(x => '- ' + x).join('\n') + '\n' : ''}${S('TEKNIS')}- Satu file HTML berisi HTML, CSS, dan JavaScript, tanpa library, font, gambar, atau suara dari luar. Berjalan tanpa internet di Chrome, Edge, dan Safari.
- Panggung 16:9 berukuran 1920×1080 yang diskalakan otomatis agar pas di layar mana pun, tanpa terpotong dan tanpa scroll.
- Gerakan memakai requestAnimationFrame dengan delta time. localStorage dibungkus try/catch.
${c.custom ? S('PERMINTAAN KHUSUS GURU (utamakan bila berbeda dengan poin lain)') + c.custom + '\n' : ''}${S('PERIKSA SEBELUM MENGIRIM')}Telusuri kodenya seolah-olah kamu bermain, lalu perbaiki yang belum terpenuhi:
- Dari layar judul, pemain melakukan aksi pertama dalam 10 detik.
- Setiap ${lv.j === 'multi' ? unit : 'permainan'} bisa diselesaikan, baik saat pemain selalu benar maupun sering salah, tanpa layar buntu.
- Main lagi mengembalikan semua nilai ke awal.
- Tidak ada teks yang keluar dari kotaknya atau benda yang tertutup panel atas.
- Semua kunci jawaban cocok dengan daftar materi.

Kirim file HTML lengkap dalam satu blok kode, tanpa bagian yang dikosongkan. Bila terpotong, saya akan mengetik "lanjutkan" dan kamu meneruskan tepat dari baris terakhir. Setelah kode, tulis singkat cara bermain, cara mengganti materi, dan ${c.n && !c.tambah ? 'kunci jawaban' : 'kunci jawaban, dengan tanda pada butir buatanmu,'} untuk saya periksa.`;
  }

  /* Prompt lanjutan: satu urusan per pesan, dikirim setelah game pertama jadi. */
  function poles(f) {
    const c = baca(f), akhir = '\n\nKirim ulang file HTML lengkap dalam satu blok kode, lalu sebutkan singkat apa saja yang berubah.';
    return [
      { n: 'Tampilan', t: `Game ini sudah berjalan. Sekarang poles tampilannya saja; jangan ubah materi, aturan main, dan kontrol.

Pertama, sebutkan 5 hal yang membuat tampilannya masih terlihat seadanya. Lalu perbaiki kelimanya, termasuk:
- Setiap benda materi digambar lebih rinci dengan bentuk khasnya, sehingga dikenali tanpa membaca namanya.
- Tokoh utama punya wajah, pakaian sesuai tema, dan gerakan yang berbeda saat diam, senang, dan sedih.
- Latar tiga lapis menunjukkan tempatnya dengan jelas: ${c.tema}.
- Panel, tombol, dan ikon memakai gaya yang sama. Jarak antarbagian lega dan tidak ada yang menempel ke tepi.
- Tetap pada gaya ini: ${c.gaya.p}${akhir}` },
      { n: 'Keseruan', t: `Sekarang poles keseruannya saja; jangan ubah materi, kunci jawaban, dan gaya gambar.

- 30 detik pertama: pemain langsung beraksi dan berhasil setidaknya sekali.
- Setiap aksi terasa: ada gerakan, suara, dan partikel kecil dalam sepersepuluh detik setelah pemain bertindak.
- Buat satu momen yang ditunggu di setiap ${c.lv.j === 'multi' ? c.unit : 'permainan'}, sesuai tema ${c.tema}.
- Periksa kesulitannya: murid ${c.kelas} yang paham materi seharusnya berhasil sekitar 8 dari 10 kali. Atur jarak, waktu, dan ukuran bila terlalu sulit atau terlalu mudah.
- Kurangi waktu menunggu: tidak ada animasi yang menahan pemain lebih dari 1 detik, kecuali penjelasan saat salah.${akhir}` },
      { n: 'Materi', t: `Sekarang periksa sisi belajarnya; jangan ubah gaya gambar dan kontrol.

- Buat tabel semua butir: soal atau benda, kunci jawaban, dan alasannya. Tandai yang meragukan atau bisa diperdebatkan.
- Alasan saat salah harus menjelaskan mengapa, bukan hanya menyebut jawaban. Tulis dengan kalimat yang dipahami murid ${c.kelas}.
- Cari cara menang tanpa memahami materi, misalnya asal klik atau menebak dari warna, letak, atau panjang jawaban. Tutup celah itu.
- Pastikan butir yang salah muncul lagi, dan tampil di rekap layar akhir.
- Cocokkan dengan tujuan pembelajaran: ${c.tp}${akhir}` }
    ];
  }

  /* Pemberitahuan singkat di formulir, hanya bila pilihan guru perlu disesuaikan. */
  function catatan(f) {
    const c = baca(f), a = [];
    if (c.tukarLevel) a.push(`${c.g.n} butuh akhir cerita, jadi "Tanpa akhir" diganti 1 babak.`);
    if (c.kurang) a.push(c.tambah ? `${c.n} butir dari Bapak/Ibu. AI menambah sampai ${c.lv.b}, periksa hasilnya.` : `${c.n} butir untuk pilihan panjang ini. Sebaiknya ${c.lv.b} butir agar tidak cepat berulang.`);
    if (!c.skor && c.fit.some(x => x.id === 'latihan')) a.push('Mode latihan dilewati karena game sudah tanpa skor.');
    return a;
  }

  return { build, poles, catatan, baca };
})();
