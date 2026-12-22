/* Isi presentasi. Ubah teks di sini tanpa menyentuh logika. */
window.GE = window.GE || {};
GE.data = {
 SL: [
  {id:'mulai',tab:'Mulai',n:'',card:'Mulai',lv:'Layar judul'},
  {id:'lobby',tab:'Lobby',n:'',card:'Lobby',lv:'Kenalan dulu'},
  {id:'cv',tab:'CV',n:'',card:'Profil pemain',lv:'CV narasumber'},
  {id:'yukmain',tab:'YukMain.id',n:'',card:'Markas',lv:'Portal YukMain.id'},
  {id:'taneyan',tab:'Taneyan',n:'',card:'Markas 2',lv:'Taneyan, karya guru Sampang'},
  {id:'main',tab:'Main dulu',n:'1',card:'Level 1',lv:'Main dulu: duel dua layar'},
  {id:'misi',tab:'Misi hari ini',n:'',card:'Misi',lv:'Yang akan kita pelajari'},
  {id:'unsur',tab:'Ciri game',n:'2',card:'Level 2',lv:'Apa yang membuatnya game?'},
  {id:'menu',tab:'Jenis game',n:'3',card:'Level 3',lv:'Jenis game'},
  {id:'manfaat',tab:'Kenapa game',n:'4',card:'Level 4',lv:'Kenapa game? Mitos atau fakta'},
  {id:'bloom',tab:'Tujuan & mekanik',n:'5',card:'Level 5',lv:'Dari tujuan ke mekanik'},
  {id:'flow',tab:'Seimbang & seru',n:'6',card:'Level 6',lv:'Zona flow dan juice'},
  {id:'motiv',tab:'Motivasi',n:'7',card:'Level 7',lv:'Tiga bahan bakar motivasi'},
  {id:'umpan',tab:'Umpan balik',n:'8',card:'Level 8',lv:'Umpan balik yang mendidik'},
  {id:'refleksi',tab:'Refleksi',n:'9',card:'Level 9',lv:'Main, lalu refleksi'},
  {id:'prompt',tab:'Resep prompt',n:'10',card:'Level 10',lv:'Resep prompt'},
  {id:'alur',tab:'Alur kerja',n:'11',card:'Level 11',lv:'Alur kerja bersama AI'},
  {id:'cek',tab:'Cek & perbaiki',n:'12',card:'Level 12',lv:'Cek dan perbaiki'},
  {id:'boss',tab:'Boss',n:'',card:'Boss',lv:'Rancang game-mu'},
  {id:'pakai',tab:'Pakai prompt',n:'',card:'Pakai prompt',lv:'Dari prompt menjadi game'},
  {id:'kirim',tab:'Kirim karya',n:'',card:'Kirim karya',lv:'Kirim game ke Taneyan'},
  {id:'selesai',tab:'Selesai',n:'',card:'Selesai',lv:'Level selesai'}
 ],
 BD: [
  {k:'start',n:'Pemain baru',d:'Menekan tombol mulai'},
  {k:'poll',n:'Kenal tim',d:'Menghitung pengalaman AI peserta'},
  {k:'quiz',n:'Juara duel',d:'Menuntaskan duel dua layar Level 1'},
  {k:'chest',n:'Pembuka peti',d:'Membuka empat ciri game'},
  {k:'menu',n:'Pencicip game',d:'Mencoba lima jenis game'},
  {k:'mitos',n:'Pemburu mitos',d:'Menjawab enam pernyataan mitos atau fakta'},
  {k:'bloom',n:'Perancang tujuan',d:'Membuka tiga tingkat tujuan'},
  {k:'flow',n:'Penjaga flow',d:'Menemukan zona flow'},
  {k:'motiv',n:'Pengisi semangat',d:'Memasang sembilan fitur motivasi'},
  {k:'umpan',n:'Pemberi arah',d:'Membandingkan tiga tingkat umpan balik'},
  {k:'refleksi',n:'Pemandu refleksi',d:'Membuka empat langkah refleksi'},
  {k:'prompt',n:'Peracik prompt',d:'Memakai tujuh bahan prompt'},
  {k:'road',n:'Penjelajah pos',d:'Sampai di pos terakhir'},
  {k:'fix',n:'Tukang servis',d:'Menyalin prompt perbaikan'},
  {k:'boss',n:'Penakluk boss',d:'Menyalin prompt game sendiri'}
 ],
 POLL: [
  {n:'Belum pernah',d:'Hari ini pertama kali mencoba.',ic:'p-tunas'},
  {n:'Pernah bertanya',d:'Memakai AI untuk mencari info atau ide.',ic:'p-tanya'},
  {n:'Pernah membuat materi',d:'Soal, modul, atau RPP dengan bantuan AI.',ic:'p-materi'},
  {n:'Pernah membuat game',d:'Sudah mencoba membuat media interaktif.',ic:'p-gamepad'}
 ],
 /* Kuis tim Level 1: contoh game mode proyektor. a = indeks jawaban benar. */
 Q: [
  {t:'Ibu kota Provinsi Jawa Timur adalah ...',o:['Malang','Surabaya','Madiun','Kediri'],a:1},
  {t:'7 × 8 = ...',o:['54','56','58','64'],a:1},
  {t:'Bahasa Inggris dari "perpustakaan" adalah ...',o:['bookstore','classroom','library','laboratory'],a:2},
  {t:'Hewan yang hanya memakan tumbuhan disebut ...',o:['karnivora','omnivora','insektivora','herbivora'],a:3},
  {t:'Sila ketiga Pancasila berbunyi ...',o:['Persatuan Indonesia','Ketuhanan Yang Maha Esa','Kemanusiaan yang adil dan beradab','Keadilan sosial bagi seluruh rakyat Indonesia'],a:0}
 ],
 TEAMS: ['Tim Merah','Tim Biru'],
 CH: [
  {n:'Tujuan',ic:'c-tujuan',c:'red',t:'Hasil yang ingin dicapai pemain. Memberi arah dan alasan untuk mencoba.',e:'Bersihkan halaman sekolah: 12 sampah masuk ke tong yang benar.'},
  {n:'Aturan',ic:'c-aturan',c:'blue',t:'Batasan cara mencapai tujuan. Di sinilah materi pelajaran tinggal.',e:'Sampah organik ke tong hijau, anorganik ke tong kuning.'},
  {n:'Umpan balik',ic:'c-umpan',c:'gold',t:'Tanda seberapa dekat pemain dengan tujuan: skor, suara, perubahan di layar.',e:'Tong berbunyi, skor naik, alasan muncul saat salah.'},
  {n:'Sukarela',ic:'c-sukarela',c:'green',t:'Pemain mau ikut dan menerima aturannya. Ancaman nilai membuat game terasa seperti ulangan.',e:'Boleh main ulang tanpa memengaruhi nilai rapor.'}
 ],
 LP: [
  {n:'Tantangan',t:'Sebuah benda muncul: kulit pisang.'},
  {n:'Aksi',t:'Murid mengetuk tong hijau atau tong kuning.'},
  {n:'Umpan balik',t:'Benar: tong berbunyi dan skor naik. Salah: muncul alasan satu kalimat.'},
  {n:'Kemajuan',t:'Skor bertambah, benda turun makin cepat, lalu level berikutnya terbuka.'}
 ],
 G: [
  {id:'kuis',n:'Kuis adu cepat',cara:'Soal pilihan ganda muncul satu per satu dengan batas waktu. Jawaban benar menambah skor.',cocok:'Hafalan dan pemahaman dasar di semua mapel.',contoh:'IPS: ibu kota provinsi.',kelas:'Seru di proyektor sebagai adu cepat antartim.',kunci:'kuis pilihan ganda 4 opsi, 10 soal, batas waktu 15 detik per soal'},
  {id:'memori',n:'Kartu memori',cara:'Kartu tertutup dibalik dua-dua. Pasangan yang cocok tetap terbuka.',cocok:'Kosakata, istilah dan artinya, gambar dan namanya.',contoh:'Bahasa Inggris: kata dan artinya.',kelas:'Pas untuk berpasangan atau main sendiri di HP.',kunci:'permainan kartu memori 12 kartu (6 pasang) yang dibalik dua-dua'},
  {id:'sortir',n:'Sortir ke keranjang',cara:'Benda muncul satu per satu, murid memasukkannya ke kelompok yang tepat.',cocok:'Klasifikasi: jenis sampah, jenis hewan, fakta atau opini.',contoh:'IPAS: sampah organik dan anorganik.',kelas:'Di proyektor, murid maju bergantian mengetuk tong.',kunci:'game sortir: benda muncul satu per satu, pemain mengetuk keranjang yang tepat'},
  {id:'urutan',n:'Susun urutan',cara:'Potongan diacak, murid mengetuknya sesuai urutan yang benar.',cocok:'Proses, langkah kerja, kronologi peristiwa.',contoh:'IPAS: tahap siklus air.',kelas:'Cocok untuk diskusi kelompok sebelum menjawab.',kunci:'game menyusun urutan: kartu diacak, pemain mengetuk sesuai urutan yang benar'},
  {id:'tebak',n:'Tebak kata',cara:'Ada petunjuk, murid menebak huruf demi huruf dengan nyawa terbatas.',cocok:'Kosakata, istilah, nama tokoh atau tempat.',contoh:'Bahasa Inggris: nama buah.',kelas:'Satu kelas menebak bersama, guru mengetuk huruf.',kunci:'game tebak kata dengan petunjuk, tombol huruf, dan 5 nyawa'},
  {id:'benar',n:'Benar atau salah',cara:'Pernyataan muncul, murid memilih Benar atau Salah secepat mungkin.',cocok:'Fakta dan miskonsepsi di semua mapel.',contoh:'IPAS: matahari adalah bintang.',kelas:'Di proyektor: berdiri untuk Benar, duduk untuk Salah.',kunci:'game benar atau salah: pernyataan muncul satu per satu, pemain memilih Benar atau Salah sebelum waktu habis'},
  {id:'jodoh',n:'Jodohkan',cara:'Dua kolom: ketuk kata di kiri, lalu pasangannya di kanan.',cocok:'Istilah dan arti, negara dan ibu kota, sebab dan akibat.',contoh:'Bahasa Inggris: kata dan artinya.',kelas:'Berpasangan: satu memilih, satu memeriksa.',kunci:'game menjodohkan dua kolom: ketuk item kiri lalu pasangannya di kanan, pasangan benar terkunci dengan garis'},
  {id:'isian',n:'Lengkapi kalimat',cara:'Kalimat rumpang, murid memilih kata yang tepat untuk mengisinya.',cocok:'Tata bahasa, rumus, konsep kunci.',contoh:'Bahasa Inggris: She ___ to school.',kelas:'Main sendiri di HP sebagai latihan.',kunci:'game melengkapi kalimat rumpang: pilih kata yang tepat dari 3 pilihan'},
  {id:'hitung',n:'Hitung cepat',cara:'Soal hitungan muncul beruntun. Jawaban benar beruntun membuat combo.',cocok:'Operasi hitung, konversi satuan, pecahan.',contoh:'Matematika: perkalian 6 sampai 9.',kelas:'Adu cepat dua murid di depan kelas.',kunci:'game hitung cepat: soal hitungan muncul beruntun dengan batas waktu 60 detik dan combo untuk jawaban beruntun'},
  {id:'pukul',n:'Pukul yang benar',cara:'Karakter muncul dari lubang membawa kata. Ketuk hanya yang sesuai perintah.',cocok:'Klasifikasi cepat dan kosakata.',contoh:'IPAS: ketuk semua hewan herbivora.',kelas:'Seru di papan interaktif, murid maju bergiliran.',kunci:'game pukul tikus (whack-a-mole): karakter membawa kata muncul dari 9 lubang, pemain hanya mengetuk yang sesuai perintah'},
  {id:'roda',n:'Roda putar',cara:'Roda diputar untuk memilih topik, lalu soal dari topik itu dijawab.',cocok:'Review akhir bab dengan banyak topik.',contoh:'Campuran: Matematika, IPAS, Bahasa Inggris, Pancasila.',kelas:'Di proyektor: tim bergiliran memutar roda.',kunci:'game roda putar: roda beranimasi memilih kategori soal secara acak, lalu tim menjawab untuk poin'},
  {id:'kunci',n:'Kode rahasia',cara:'Setiap jawaban benar memberi satu angka. Kumpulkan angkanya untuk membuka gembok.',cocok:'Penutup pelajaran dan tantangan kelompok.',contoh:'Matematika: hasil hitungan menjadi angka kode.',kelas:'Kelompok kecil berlomba membuka gembok pertama.',kunci:'mini escape room: 3 sampai 4 teka-teki materi, tiap jawaban benar memberi satu digit kode untuk membuka gembok'},
  {id:'balap',n:'Balapan kuis',cara:'Jawaban benar membuat mobilmu melaju. Siapa duluan sampai finis?',cocok:'Latihan berulang yang butuh semangat bersaing.',contoh:'Bahasa Inggris: arti kata kerja.',kelas:'Mode dua tim: dua mobil, dua warna.',kunci:'game balapan kuis: mobil pemain maju setiap jawaban benar, mobil lawan maju otomatis, siapa duluan sampai garis finis'},
  {id:'cerita',n:'Cerita bercabang',cara:'Murid membaca situasi dan memilih tindakan. Tiap pilihan membawa akibat.',cocok:'Sikap, nilai, dan pemecahan masalah sehari-hari.',contoh:'Pendidikan Pancasila: menemukan dompet di kantin.',kelas:'Kelas memilih lewat voting angkat tangan.',kunci:'cerita bercabang dengan 3 situasi, tiap situasi punya 2 sampai 3 pilihan beserta akibatnya'}
 ],
 MODES: [
  {id:'hp',n:'Murid main sendiri',d:'Di HP atau laptop masing-masing, misalnya untuk latihan atau tugas rumah.',p:'Game dimainkan murid sendiri-sendiri di HP atau laptop. Di HP, game dimainkan dengan layar dimiringkan (landscape 16:9): tampilkan ajakan memutar HP bila layar masih tegak, letakkan tombol sentuh besar di jangkauan jempol kiri dan kanan, dan simpan progres di perangkat.'},
  {id:'proyektor',n:'Guru di proyektor',d:'Satu layar untuk satu kelas. Kelas dibagi tim, guru yang mengklik.',p:'Game ditampilkan di proyektor dan dikendalikan guru dengan mouse atau keyboard. Kelas dibagi menjadi 2 tim (nama tim bisa diubah sebelum main) yang bergiliran; papan skor kedua tim selalu tampil besar di bagian atas, giliran tim aktif disorot, dan ada tombol tambah/kurangi skor manual untuk guru. Semua teks sangat besar agar terbaca dari belakang kelas.'},
  {id:'pasangan',n:'Berpasangan',d:'Dua murid bergantian di satu perangkat. Cocok bila HP terbatas.',p:'Game dimainkan dua murid di satu perangkat, bergantian atau berhadapan dengan layar dibagi kiri dan kanan. Tampilkan giliran siapa, skor masing-masing pemain, dan layar pemenang di akhir.'}
 ],
 ING: [
  {n:'Format',c:'#2f6bff',t:'Buatkan game edukasi dalam satu file HTML tanpa library luar, dengan panggung 16:9 (1920×1080) yang menyesuaikan ukuran layar, siap dimainkan tanpa instalasi.',m:'AI bisa memberi kode terpisah yang tidak langsung jalan, atau ukuran asal yang terpotong di proyektor dan HP.'},
  {n:'Sasaran',c:'#e23d3d',t:'Untuk murid kelas 4 SD, mata pelajaran IPAS.',m:'Bahasa dan tingkat kesulitan bisa tidak cocok dengan murid.'},
  {n:'Tujuan',c:'#1f9d48',t:'Tujuannya: murid dapat membedakan sampah organik dan anorganik.',m:'Game jadi tidak fokus dan sulit dinilai berhasil atau tidak.'},
  {n:'Jenis game',c:'#c9803f',t:'Jenis game: sortir. Sampah muncul satu per satu, pemain mengetuk tong yang tepat.',m:'AI memilih sendiri, biasanya kuis pilihan ganda biasa.'},
  {n:'Materi',c:'#8a5530',t:'Gunakan benda berikut: kulit pisang, daun kering, sisa nasi (organik); botol plastik, kaleng, kantong kresek (anorganik).',m:'AI mengarang materi sendiri. Wajib diperiksa satu per satu.'},
  {n:'Cara main di kelas',c:'#7b4fd6',t:'Game dimainkan bersama di proyektor: kelas dibagi 2 tim yang bergiliran, guru yang mengklik, tampilkan skor kedua tim.',m:'AI tidak tahu game dipakai di HP murid atau di proyektor, sehingga ukuran dan alur mainnya bisa tidak cocok.'},
  {n:'Kualitas',c:'#d99200',t:'Kualitas setara studio: grafis vektor dan animasi halus, efek suara, layar judul, tutorial singkat, alasan saat salah, dan layar akhir berisi bintang, skor, serta tombol main lagi.',m:'Hasilnya polos seperti formulir: tanpa animasi, suara, atau layar judul, dan murid tidak tahu kenapa jawabannya salah.'}
 ],
 ROAD: [
  {n:'Rencanakan',t:'5 menit',d:'Tulis satu tujuan pembelajaran, pilih satu jenis game, dan tentukan cara mainnya di kelas.',h:'Satu tujuan, satu jenis game, satu cara main.',tip:'Game kecil yang selesai lebih berguna daripada game besar yang tertunda.'},
  {n:'Tulis prompt',t:'5–10 menit',d:'Gunakan tujuh bahan dari Level 10. Tempelkan materi Anda sendiri bila ada.',h:'Satu prompt lengkap.',tip:'Formulir di babak Boss bisa menyusun prompt ini untuk Anda.'},
  {n:'Minta ke AI',t:'2–5 menit',d:'Tempel prompt di asisten AI, lalu tunggu sampai kode selesai ditulis dan game tampil.',h:'Versi pertama game.',tip:'Kode game kelas studio panjang. Bila terpotong, ketik: lanjutkan tepat dari baris terakhir.',ai:true},
  {n:'Coba main',t:'10 menit',d:'Mainkan sampai selesai. Periksa kunci jawaban, ejaan, dan tampilannya di layar yang akan dipakai.',h:'Daftar hal yang perlu diperbaiki.',tip:'AI bisa salah. Guru tetap pemeriksa isi materi.'},
  {n:'Minta perbaikan',t:'5–10 menit',d:'Sampaikan satu perbaikan per pesan dengan bahasa sehari-hari. Lihat Level 12.',h:'Game yang sudah dirapikan.',tip:'Sebut letak masalahnya: soal nomor berapa, tombol yang mana.'},
  {n:'Pakai di kelas',t:'5 menit',d:'Untuk proyektor, buka game di laptop guru. Untuk HP murid, kirim tautan gamenya ke grup kelas, misalnya dari Taneyan setelah karyanya terbit.',h:'Game yang dimainkan murid.',tip:'Uji tautannya di HP sendiri sebelum dikirim ke grup kelas.'}
 ],
 AIS: [
  ['Claude','game tampil sebagai Artifact di samping obrolan.'],
  ['Gemini','pilih Canvas agar game tampil dan bisa dicoba langsung.'],
  ['ChatGPT','klik Preview di kotak kode untuk mencoba game.']
 ],
 CR: [
  {n:'Isi materi dan kunci jawaban benar',f:'Periksa setiap soal. Tunjukkan nomor yang salah ke AI beserta jawaban yang benar.'},
  {n:'Lancar di layar yang dipakai (HP atau proyektor)',f:'Minta AI memperbesar tombol dan tulisan, dan memastikan tidak ada bagian yang terpotong.'},
  {n:'Aturan dipahami tanpa penjelasan panjang',f:'Minta level pertama yang sangat mudah sebagai latihan, dan pangkas teks petunjuk.'},
  {n:'Umpan balik jelas saat benar dan salah',f:'Minta alasan satu kalimat setiap kali jawaban salah.'},
  {n:'Selesai dalam 10–15 menit',f:'Kurangi jumlah soal atau level, sisakan waktu untuk diskusi.'}
 ],
 FX: [
  {n:'Layar kosong atau tombol tidak jalan',t:'Game tidak berjalan: setelah tombol Mulai ditekan, tidak terjadi apa-apa. Periksa dan perbaiki kodenya, lalu kirim ulang file HTML lengkap.'},
  {n:'Ada kunci jawaban yang salah',t:'Soal nomor 4 kuncinya salah. Jawaban yang benar adalah "kaleng: anorganik". Perbaiki, lalu periksa ulang semua kunci jawaban yang lain.'},
  {n:'Tulisan kecil di proyektor',t:'Game ini akan ditampilkan di proyektor. Perbesar semua tulisan dan tombol sekitar dua kali lipat agar terbaca dari belakang kelas.'},
  {n:'Terlalu kecil di HP',t:'Perbesar tombol dan tulisan agar nyaman dimainkan di HP 6 inci. Pastikan tidak ada bagian yang terpotong atau perlu digeser ke samping.'},
  {n:'Terlalu sulit untuk murid',t:'Buat level 1 lebih mudah, cukup 3 soal sebagai latihan, lalu naikkan kesulitan sedikit demi sedikit.'},
  {n:'Ingin ganti materi',t:'Ganti semua materi dengan daftar berikut tanpa mengubah tampilan dan aturan main:\n(tempel daftar materi di sini)'},
  {n:'Terpotong di layar',t:'Sebagian game terpotong atau ada yang perlu digeser. Jadikan panggung 1920×1080 (16:9) yang diskalakan otomatis agar pas di layar mana pun, dengan letterbox di sisi yang kosong.'},
  {n:'Kode terpotong',t:'Kodenya terpotong. Lanjutkan tepat dari baris terakhir yang kamu tulis, tanpa mengulang dari awal.'},
  {n:'Ingin lebih seru',t:'Tambahkan juice: tombol memantul saat ditekan, partikel dan konfeti saat benar, getar layar ringan saat salah, angka skor melayang, combo, dan efek suara Web Audio. Jangan ubah materi dan aturan main.'}
 ],
 TEMA: ['Petugas kebersihan sekolah','Pasar tradisional','Kapal nelayan Madura','Detektif kelas','Kebun sekolah','Stasiun luar angkasa','Kerajaan Nusantara','Warung makan','Kebun binatang','Lomba karapan sapi','Perpustakaan ajaib'],
 UMPAN: ['Skor dan 3 nyawa','Bintang 1 sampai 3 di setiap akhir level','Skor dengan batas waktu per tantangan','Tanpa skor: hanya umpan balik benar atau salah (ramah pemula)'],
 TIPS: ['Satu game, satu tujuan belajar. Sisanya bisa jadi sekuel.','Minta panggung 16:9 agar game pas di proyektor dan HP yang dimiringkan.','AI bisa salah. Guru tetap pemeriksa materinya.','Untuk proyektor, minta tulisan yang sangat besar.','Petunjuk terbaik adalah level pertama yang sangat mudah.','Jawaban salah juga butuh umpan balik yang ramah.','Satu permintaan perbaikan per pesan. AI lebih teliti begitu.','Uji tautan game di HP sendiri sebelum dibagikan.'],
 DS: {ev:'Diklat Inovasi Pembelajaran Berbasis Game Edukasi',nm:'Jamaluddin',nick:'Tretan Jamal',roles:'Guru Bahasa Inggris, SMPN 2 Robatal, Sampang\nFasilitator digitalisasi pembelajaran, Direktorat SD Kemendikdasmen\nKontributor Sumber Belajar Ruang Murid\nKetua Komunitas Belajar Bersama',stats:'65 karya tayang\n13 kreator\n8 sekolah\n10 mata pelajaran',site:'yukmain.id',
  /* tautan daftar hadir untuk kode QR di tab Selesai; bisa diganti di Atur acara, kosong = disembunyikan */
  presensi:'https://docs.google.com/forms/d/e/1FAIpQLScQx3f-BdCuXo-tejHVJXVWuQViIKiwDhDEren36mCSs4Pr1g/viewform',
  codeHash:'0f8a724ac7e1d091d5660715f251a9d1ba76766e9779741b789bf5ce1ce4df88',
  /* URL aplikasi web Apps Script (backend/Pengaturan.gs). Kosong = pengaturan hanya tersimpan di browser. */
  /* kontak di tab Lobby dan Selesai */
  kontak:[
   {id:'ig',nm:'Instagram',h:'@tretanjamal',url:'https://www.instagram.com/tretanjamal/'},
   {id:'wa',nm:'WhatsApp',h:'0823-3273-4002',url:'https://wa.me/6282332734002'},
   {id:'yt',nm:'YouTube',h:'@tretanjamalkbb',url:'https://www.youtube.com/@tretanjamalkbb'},
   {id:'ln',nm:'Lynk.id',h:'lynk.id/tretanjamal',url:'https://lynk.id/tretanjamal'}],
  api:'https://script.google.com/macros/s/AKfycbwvieFkwQEE0QR81bC9oEosrfdNqbx9xPWEQdMY2UBIczq-VIgMGR3-awfr32KDQ-k/exec'},
 /* Tab Pakai prompt. Nama tombol dicek di halaman bantuan resmi ketiganya, 22 Desember 2026. */
 PAKAI: [
  {n:'Gemini',u:'gemini.google.com',k:'gem',a:'Akun Google atau belajar.id',
   l:['Klik tanda <b>+</b> di kotak pesan, lalu pilih <b>Canvas</b>.','Tempel prompt dengan <b>Ctrl + V</b>, lalu kirim.','Game muncul di panel kanan. Mainkan sampai selesai.','Kirim pesan <b>minta file</b> di bawah, lalu klik <b>Unduh</b>.'],
   c:'Tautan dari tombol Bagikan dibuka lewat browser, bukan aplikasi Gemini.'},
  {n:'ChatGPT',u:'chatgpt.com',k:'gpt',a:'Akun ChatGPT atau Google',
   l:['Mulai obrolan baru, tempel prompt, lalu kirim.','Tunggu sampai kotak kode HTML selesai ditulis.','Klik <b>Preview</b> di kotak kode, lalu mainkan sampai selesai.','Kirim pesan <b>minta file</b> di bawah, lalu klik <b>Unduh</b>.'],
   c:'Tidak perlu mencari Canvas. Pratinjaunya sekarang ada di kotak kode.'},
  {n:'Claude',u:'claude.ai',k:'cla',a:'Akun Claude atau Google',
   l:['Mulai obrolan baru di claude.ai.','Tempel prompt dengan <b>Ctrl + V</b>, lalu kirim.','Game terbuka sebagai <b>Artifact</b>. Mainkan sampai selesai.','Kirim pesan <b>minta file</b> di bawah, lalu klik <b>Unduh</b>.'],
   c:'Akun gratis belum bisa membagikan tautan game. Bagikan filenya.'}
 ],
 MINTA:'Berikan game ini sebagai file bernama game.html yang bisa langsung saya unduh.',
 /* Tab Kirim karya. t = detik mulai bagian itu di video tutor; tanpa t = tidak ada di video. */
 KIRIM: [
  {n:'Siapkan filenya',d:'Game dalam satu file .html, paling besar 15 MB, dan tangkapan layar game yang mendatar untuk sampul.'},
  {n:'Masuk ke taneyan.com',d:'Klik Akun, lalu Lanjutkan dengan Google. Pakai email belajar.id.',t:53.7},
  {n:'Lengkapi data diri',d:'Foto, sekolah, WhatsApp, dan NIP atau NUPTK. Cukup sekali untuk semua kiriman.',t:89.3},
  {n:'Isi identitas karya',d:'Klik Kirim, pilih Media Pembelajaran Interaktif. Isi judul, fase, mapel, topik, dan sampul.',t:104.9},
  {n:'Unggah file HTML',d:'Pilih Unggah berkas, lalu coba gamenya di pratinjau.',t:127.4},
  {n:'Periksa, lalu kirim',d:'Centang empat pernyataan, klik Kirim karya, lalu simpan kode lacaknya.',t:141.5}
 ],
 F0: {mapel:'IPAS',kelas:'Kelas 4 SD',tp:'Murid dapat membedakan sampah organik dan anorganik.',jenis:'tangkap',tema:'Petugas kebersihan sekolah',gaya:0,level:0,fit:[0,1,2],custom:'',materi:'',tambah:false,mode:1,umpan:0},
 /* Tab CV, diringkas dari yukmain.id/cv. */
 CV: {
  url:'https://yukmain.id/cv',
  dampak:[['75.000+','guru terjangkau pelatihan, 2024–2025'],['16.500+','anggota Komunitas Belajar Bersama'],['12.000+','anggota channel WhatsApp komunitas']],
  jalan:[
   [2011,'Jadi mahasiswa',['Tadris Bahasa Inggris, STAIN Pamekasan (2011–2015)','Penulis konten di Parapenulis (2012–2013)']],
   [2014,'Masuk dunia jurnalistik',['Reporter dan layouter Majalah WARTA IAIN Madura (2014–2017)','Sekretaris Umum LPM Activita','Relawan Kelas Inspirasi Sampang']],
   [2015,'Mulai mengajar',['Guru Bahasa Inggris SMP Al-Hamidiyah Al-Islamiyah dan SMP Bahrul Ulum','Tulisan dimuat di Kompas dan Surya']],
   [2018,'Guru profesional',['Pendidikan Profesi Guru, Universitas Muhammadiyah Jember','Tim penyusun buku Madrasah Diniyah, Dinas Pendidikan Sumenep']],
   [2021,'SMPN 2 Robatal',['Guru Bahasa Inggris, 2021 sampai sekarang','Ikut menulis buku Guru Limited Edition']],
   [2022,'Mulai melatih guru',['Pelatih Satu Guru Satu Blog, Ikatan Guru Indonesia','Narasumber pengimbasan Google Master Trainer','Pengimbasan akun belajar.id terbanyak nasional']],
   [2023,'Guru Penggerak',['Guru Penggerak, Kemendikdasmen','Google Certified Trainer','Apresiasi GTK Inovatif SMP, BBGP Jawa Timur']],
   [2024,'Membesarkan komunitas',['Ketua Komunitas Belajar Bersama','Komunitas Belajar Terbaik se-Indonesia','Wayground Super Trainer']],
   [2025,'Magister Pendidikan',['Magister Teknologi Pendidikan, Universitas Dr. Soetomo','Guru Pejuang Digital, Pusdatin Kemendikdasmen','Gemini Certified Educator']],
   [2026,'Mendampingi guru',['Fasilitator digitalisasi pembelajaran, Direktorat SD','Microcredential Teaching Readiness with AI, Ohio State University','Mentor Inspiratif, Gemini Academy Impact Awards','Kontributor Sumber Belajar Ruang Murid','Mengembangkan yukmain.id','Mengembangkan taneyan.com']]
  ],
  ahli:[
   ['Teknologi pendidikan','Desain instruksional, media interaktif, Google Workspace, LMS'],
   ['Kecerdasan artifisial','Prompt untuk guru, konten dengan AI, Gemini dan Canva AI di kelas'],
   ['Desain dan kreatif','Canva, Adobe, UI/UX dasar, tata letak majalah'],
   ['Penulisan dan literasi','Jurnalistik, copywriting, praktik baik, kurasi konten'],
   ['Pengembangan web','WordPress, Blogger, Google Sites, portal yukmain.id'],
   ['Kepemimpinan','Mengelola komunitas, public speaking, mentoring dan coaching']
  ],
  juara:[
   [2026,'Juara 1 Inovasi Guru Jenjang SMP','Pemkab Sampang'],
   [2026,'Juara 1 Guru Inspiratif Jenjang SMP','Cendekiawan Muda Sampang'],
   [2026,'Karya Terpilih, Gelar Karya Inovasi Pejuang Digital','Pusdatin Kemendikdasmen'],
   [2026,'Mentor Inspiratif, Gemini Academy Impact Awards','Refo dan Google Indonesia'],
   [2024,'Komunitas Belajar Terbaik se-Indonesia','BLPT Kemendikdasmen'],
   [2024,'Juara 3 Inovasi Pendidikan','Dinas Pendidikan Sampang'],
   [2023,'Apresiasi GTK, GTK Inovatif SMP','BBGP Jawa Timur'],
   [2023,'Kontributor Rekor MURI Pelatihan Literasi','Nyalanesia'],
   [2022,'Pengimbasan Akun belajar.id Terbanyak Nasional','Google for Education dan REFO']
  ],
  sert:[
   [2025,'Gemini Certified Educator','Google'],[2025,'Google Certified Educator','Google'],[2024,'Wayground Super Trainer','Wayground'],
   [2024,'Versant 4 Skill, CEFR B2+','Pearson'],[2024,'Pengajar Praktik','Kemendikdasmen'],[2023,'Google Certified Trainer','Google'],
   [2023,'Guru Penggerak','Kemendikdasmen'],[2023,'Microsoft Certified Educator','Microsoft'],[2018,'Pendidikan Profesi Guru','Univ. Muhammadiyah Jember']
  ],
  tulis:[
   ['Mendesain Media Pembelajaran Koding & KA dengan Canva AI','2025'],['Sampang: Tradisi, Kuliner, dan Budaya','2025'],['Membangun Masa Depan','2023'],
   ['Ribuan Tangan Pembawa Perubahan','2023'],['Tentang Kamu (antologi puisi)','2023'],['Menanam Pelukan (antologi puisi)','2023'],['Guru Limited Edition','2021']
  ],
  tulis2:'Ditambah 1 artikel jurnal dan 9 tulisan di Kompas, Surya, Kabar Madura, dan Majalah Activita.'
 },
 /* Portal YukMain.id (angka dilihat 6 Desember 2026). */
 YM: {
  url:'https://yukmain.id',
  stats:[['64','karya tayang'],['11','kreator'],['11','mapel'],['450','pengunjung unik']],
  games:[
   {n:'Pawai Anti Luntur',k:'Lab Maya',f:'Fase C',x:66,img:'assets/img/ym/anti-luntur.webp'},
   {n:'Tara Siaga',k:'Gim Edukasi',f:'Fase A',x:55,img:'assets/img/ym/tara-siaga.webp'},
   {n:'Reporter Mading',k:'Gim Edukasi',f:'Fase C',x:24,img:'assets/img/ym/reporter-mading.webp'},
   {n:'Teater Kaus Kaki',k:'Gim Edukasi',f:'Fase C',x:18,img:'assets/img/ym/kaus-kaki.webp'},
   {n:'JALIN dan Tikar Panen',k:'Gim Edukasi',f:'Fase C',x:17,img:'assets/img/ym/jalin-tikar.webp'},
   {n:'Ding Dong Delivery!',k:'Gim Edukasi',f:'Fase B',x:15,img:'assets/img/ym/ding-dong.webp'}
  ],
  fit:[
   ['g-kuis','Alat Kelas','Undian nama, bagi kelompok, timer, dadu, papan skor.'],
   ['m-proyektor','Mode Kelas','Tampilan besar untuk proyektor dan papan interaktif.'],
   ['m-hp','QR per game','Murid memindai dan bermain dari HP masing-masing.'],
   ['p-materi','Paket Kelas','Beberapa game favorit dalam satu tautan atau QR.']
  ]
 },
 /* Level 4: mitos atau fakta. f = true bila fakta. */
 MITOS: [
  {t:'Game edukasi harus rumit dan mahal dibuat.',f:false,w:'Dengan AI, satu prompt yang lengkap bisa menghasilkan game dalam hitungan menit, tanpa biaya.'},
  {t:'Umpan balik instan membantu murid belajar.',f:true,w:'Murid langsung tahu benar atau salah beserta alasannya, saat ingatannya masih segar.'},
  {t:'Kalau main game, murid hanya bermain, tidak belajar.',f:false,w:'Itu terjadi bila materi hanya ditempel. Bila materi menjadi aturan main, bermain berarti berlatih.'},
  {t:'Di game, gagal terasa aman.',f:true,w:'Murid bisa mencoba lagi tanpa takut nilai turun, sehingga berani bereksperimen.'},
  {t:'Game menggantikan peran guru.',f:false,w:'Guru tetap merancang tujuan, memeriksa materi, memandu permainan, dan mengajak refleksi sesudahnya.'},
  {t:'Game bisa dipakai di hampir semua mapel.',f:true,w:'Kuncinya memilih mekanik yang sesuai dengan tujuan pembelajaran. Lihat Level 5.'}
 ],
 /* Level 5: taksonomi Bloom revisi (Anderson dan Krathwohl, 2001) ke mekanik game. */
 BLOOM: [
  {k:'C1',n:'Mengingat',c:'#2f9bff',v:'menyebutkan, mengenali, menghafal',m:['Kuis game show','Kartu memori','Tebak kata','Balapan kuis'],tp:'Murid dapat menyebutkan ibu kota provinsi di Pulau Jawa.',g:'Balapan kuis: mobil melaju setiap ibu kota dijawab benar.'},
  {k:'C2',n:'Memahami',c:'#22b14c',v:'menjelaskan, mengelompokkan, mencontohkan',m:['Sortir seret-lepas','Jodohkan','Benar atau salah','Tangkap yang benar'],tp:'Murid dapat mengelompokkan sampah organik dan anorganik.',g:'Tangkap yang benar: tong menangkap sampah sesuai jenisnya.'},
  {k:'C3',n:'Menerapkan',c:'#f6a400',v:'menghitung, menggunakan, mempraktikkan',m:['Simulasi toko','Hitung cepat','Platformer gerbang jawaban'],tp:'Murid dapat menghitung uang kembalian dalam jual beli.',g:'Simulasi warung: layani pembeli dan beri kembalian yang tepat.'},
  {k:'C4',n:'Menganalisis',c:'#ec3b4b',v:'membedakan, menguraikan, menemukan sebab',m:['Detektif kelas','Susun linimasa','Escape room'],tp:'Murid dapat menentukan penyebab banjir di lingkungan sekitar.',g:'Detektif kelas: kumpulkan petunjuk dan singkirkan petunjuk palsu.'},
  {k:'C5',n:'Mengevaluasi',c:'#8b5cf6',v:'menilai, memilih, memutuskan dengan alasan',m:['Cerita bercabang','Dilema berkonsekuensi'],tp:'Murid dapat memilih tindakan jujur dan menjelaskan alasannya.',g:'Cerita bercabang: setiap pilihan membawa akibat yang berbeda.'},
  {k:'C6',n:'Mencipta',c:'#20b8c8',v:'merancang, menyusun, membangun',m:['Bangun dan kelola','Rancang level sendiri'],tp:'Murid dapat merancang taman sekolah yang ramah lingkungan.',g:'Bangun dan kelola: susun taman, lalu lihat dampaknya pada lingkungan.'}
 ],
 /* Level 6: juice, efek kecil yang membuat game terasa hidup. */
 JUICE: ['Tombol memantul saat ditekan','Partikel dan konfeti saat benar','Angka skor melayang','Getar layar ringan saat salah','Efek suara Web Audio','Combo untuk jawaban beruntun'],
 /* Portal Taneyan (taneyan.com, angka dilihat 6 Desember 2026). */
 TN: {
  url:'https://taneyan.com',
  stats:[['107','karya terbit'],['75','guru kontributor'],['61','kali karya dipakai'],['336','pengunjung']],
  jenis:[['jenis-gim','Media Pembelajaran Interaktif','94 karya terbit'],['jenis-rpm','Perencanaan Pembelajaran','13 karya terbit'],['jenis-video','Video Pembelajaran','menunggu karya pertama']],
  mapel:[['IPAS',50],['Matematika',27],['Pendidikan Pancasila',14],['Bahasa Indonesia',6],['PJOK',4],['Pendidikan Agama',3],['Bahasa Inggris',2],['Koding dan KA',1]],
  baru:[['Petualangan Bilangan Cacah sampai 100.000','Matematika','Fase C','g-hitung','#2f9bff'],['Petualangan Rantai Makanan','IPAS','Fase C','g-sortir','#22b14c'],['Mengamalkan Pancasila untuk Kebahagiaan Bersama','Pendidikan Pancasila','Fase C','c-sukarela','#ec3b4b'],['Mengetahui Sinonim dan Antonim','Bahasa Indonesia','Fase C','g-jodoh','#f6a400']],
  alur:[['p-tunas','Buat akun guru','Sekali daftar, bisa dengan akun Google.'],['p-materi','Kirim karya','Isi formulir, unggah berkas atau tautan.'],['c-aturan','Diperiksa kurator','Dinilai dengan rubrik, diberi catatan bila perlu revisi.'],['trophy','Terbit dan dipakai','Dipakai guru lain, lengkap dengan nama pembuatnya.']]
 },
 /* Misi hari ini: tujuan pembelajaran peserta. a/b = rentang id slide yang menuntaskan misi. */
 MISI: {
  utama:'Membuat satu game edukasi 16:9 dengan bantuan AI yang siap dimainkan murid di kelas.',
  hadiah:['Satu game edukasi siap main','Satu prompt yang bisa dipakai ulang untuk materi lain'],
  sub:[
   {ic:'g-kuis',n:'Mengenali',t:'Menjelaskan ciri game edukasi dan memilih jenis game yang cocok untuk kelas.',a:'unsur',b:'manfaat'},
   {ic:'c-tujuan',n:'Merancang',t:'Memadukan tujuan pembelajaran dengan mekanik, tantangan, motivasi, umpan balik, dan refleksi.',a:'bloom',b:'refleksi'},
   {ic:'p-tanya',n:'Meracik',t:'Menyusun prompt lengkap dan bekerja bersama AI langkah demi langkah.',a:'prompt',b:'alur'},
   {ic:'trophy',n:'Menguji',t:'Menguji, memperbaiki, lalu membuat game sendiri di babak Boss.',a:'cek',b:'boss'}
  ],
  bekal:[['m-hp','HP atau laptop dengan internet'],['p-tanya','Akun asisten AI: Claude, Gemini, ChatGPT, atau Canva AI'],['p-materi','Satu topik dan tujuan pembelajaran Anda']]
 },
 /* Level 7: teori determinasi diri (Ryan dan Deci, 2000). k = indeks kebutuhan. */
 NEED: [
  {n:'Otonomi',d:'Murid merasa memegang kendali dan punya pilihan.',c:'#8b5cf6',ic:'g-roda'},
  {n:'Kompetensi',d:'Murid merasa makin mampu dan melihat kemajuannya.',c:'#f6a400',ic:'star'},
  {n:'Keterhubungan',d:'Murid merasa menjadi bagian dari kelompok.',c:'#22b14c',ic:'m-pasangan'}
 ],
 MOTIV: [
  {n:'Pilih tokoh atau tema sendiri',k:0},{n:'Level naik sedikit demi sedikit',k:1},{n:'Main berpasangan atau dalam tim',k:2},
  {n:'Pilih jalur atau tingkat kesulitan',k:0},{n:'Bintang dan umpan balik langsung',k:1},{n:'Misi bersama untuk satu kelas',k:2},
  {n:'Boleh mencoba lagi tanpa hukuman',k:0},{n:'Bar kemajuan dan lencana',k:1},{n:'Cerita dengan tokoh dari daerah murid',k:2}
 ],
 /* Level 8: tingkat umpan balik (Shute, 2008). */
 FB: {
  q:'Kaleng minuman termasuk sampah ...',
  a:'Organik',
  lv:[
   {n:'Verifikasi',t:'Salah!',m:20,w:'Murid tahu salah, tapi tidak tahu kenapa dan apa yang benar. Sering berujung menebak-nebak.'},
   {n:'Jawaban benar',t:'Salah. Jawabannya: anorganik.',m:55,w:'Murid tahu jawabannya, tapi belum paham alasannya. Bisa salah lagi untuk benda lain.'},
   {n:'Elaboratif',t:'Belum tepat. Kaleng terbuat dari logam dan tidak bisa membusuk, jadi termasuk anorganik. Coba lagi!',m:95,w:'Murid paham alasannya dan bisa memakainya untuk benda lain. Inilah umpan balik yang mendidik.'}
  ],
  ciri:[['Segera','Muncul tepat setelah murid menjawab.'],['Spesifik','Menyebut alasan, bukan sekadar benar atau salah.'],['Ramah','Bahasa yang menyemangati, bukan menghukum.'],['Beri kesempatan','Murid boleh mencoba lagi setelah paham.']],
  prompt:'Setiap kali jawaban salah, tampilkan alasan singkat satu kalimat dengan bahasa yang ramah, lalu beri kesempatan mencoba lagi. Saat benar, beri pujian singkat yang menyebut alasannya.'
 },
 /* Level 9: studi kasus refleksi untuk satu game. */
 KASUS: {
  g:'Pilah Sampah Sekolah',ic:'g-sortir',m:'IPAS kelas 4 SD',k:'Mode proyektor, 28 murid dibagi Tim Merah dan Tim Biru, 15 menit bermain.',
  s:[
   [['Kelas','Kedua tim bergantian menyeret 12 sampah ke tong organik atau anorganik. Skor akhir 90 : 80.'],['Catatan guru','Paling sering salah: tisu bekas dan kulit telur. Keduanya organik.']],
   [['Guru','Sampah mana yang paling membuat timmu ragu?'],['Murid','Tisu bekas, Bu. Kami kira plastik karena bungkusnya plastik.'],['Murid','Kulit telur keras, jadi kami kira tidak bisa membusuk.']],
   [['Guru','Jadi, apa yang menentukan sampah itu organik?'],['Murid','Berasal dari makhluk hidup dan bisa membusuk.'],['Guru','Bagus. Aturan ini ditulis di papan: asal dan bisa membusuk, bukan keras atau lunaknya.']],
   [['Tugas','Periksa tempat sampah kelas. Foto 3 sampah, tentukan jenisnya, beri alasan.'],['Aksi kelas','Kelas sepakat membawa botol minum sendiri agar sampah botol plastik berkurang.']]
  ]
 },
 /* Level 9: siklus belajar dari pengalaman (Kolb, 1984) untuk refleksi sesudah bermain. */
 REFL: [
  {n:'Main',s:'Alami',c:'#2a6dff',ic:'p-gamepad',d:'Murid bermain dan mengalami sendiri materinya.',q:['Mainkan sampai selesai bersama tim.','Catat satu momen yang paling seru atau paling sulit.']},
  {n:'Ceritakan',s:'Apa yang terjadi?',c:'#ec3b4b',ic:'p-tanya',d:'Murid menceritakan pengalamannya saat bermain.',q:['Soal mana yang paling sulit? Kenapa?','Strategi apa yang dipakai timmu?','Apa yang kamu rasakan saat salah?']},
  {n:'Kaitkan',s:'Apa hubungannya?',c:'#f6a400',ic:'p-materi',d:'Murid menghubungkan pengalaman main dengan materi.',q:['Aturan apa yang kamu temukan dari permainan tadi?','Konsep apa yang dipakai untuk menjawab?','Bagaimana kamu membedakan jawaban yang benar?']},
  {n:'Terapkan',s:'Lalu apa?',c:'#22b14c',ic:'p-tunas',d:'Murid membawa pelajarannya ke kehidupan nyata.',q:['Di mana kamu menemukan ini di rumah atau sekolah?','Apa yang akan kamu lakukan berbeda besok?','Buat satu soal baru untuk teman sekelas.']}
 ],
 /* Genre untuk babak Boss. p = uraian mekanik yang masuk ke prompt. */
 GEN: [
  {id:'kuis',g:'Kuis dan arena',n:'Kuis game show',p:'Kuis bergaya acara TV: pembawa acara animasi, panggung dengan lampu sorot, pilihan ganda 4 opsi, dan satu soal bonus istimewa di akhir setiap level.',
   t:'{P} bergiliran menjawab. Bila salah, {P} lawan boleh merebut soal itu satu kali.',
   w:'50:50 (dua pilihan salah hilang), tambah waktu, dan ganti soal',
   k:'angka 1 sampai 4 untuk memilih, Enter untuk lanjut'},
  {id:'roda',g:'Kuis dan arena',n:'Papan permainan berdadu',p:'Board game: pion berjalan di papan berpetak setelah melempar dadu animasi. Petak berisi tantangan materi, petak bonus maju 2, dan petak jebakan mundur 1. Yang pertama sampai finis menang.',
   t:'Setiap {P} punya pion sendiri di papan yang sama dan bergiliran melempar dadu.',
   w:'lempar ulang dadu, perisai jebakan, dan maju satu petak',
   k:'Spasi untuk melempar dadu, angka 1 sampai 4 untuk menjawab',
   s:'Lawan adalah satu pion yang dijalankan komputer.',
   u:'papan',tamat:1},
  {id:'tembak',g:'Kuis dan arena',n:'Tembak jawaban',p:'Shooter: soal tampil di atas, pilihan jawaban melayang sebagai target (balon, meteor, atau perahu). Pemain membidik dan menembak jawaban yang benar; menembak target yang salah dihitung sebagai kesalahan.',
   t:'{P} bermain bergantian dalam ronde 45 detik dengan soal yang setara, lalu hasil keduanya dibandingkan.',
   w:'gerak lambat 5 detik, perisai satu kesalahan, dan satu target salah meletus',
   k:'panah untuk membidik, Spasi untuk menembak',rt:1},
  {id:'tikus',g:'Kuis dan arena',n:'Pukul yang benar',p:'Whack-a-mole: 9 lubang, karakter muncul sebentar membawa gambar, kata, atau angka. Pemain mengetuk hanya yang sesuai soal.',
   t:'{P} bermain bergantian dalam ronde 30 detik dengan kemunculan yang setara, lalu hasil keduanya dibandingkan.',
   w:'waktu lebih lambat 5 detik, perisai satu kesalahan, dan tambah waktu',
   k:'tombol angka 1 sampai 9 sesuai letak lubang',rt:1},
  {id:'balap',g:'Kuis dan arena',n:'Balapan kuis',p:'Balapan: mobil atau perahu melaju di lintasan bergulir. Setiap jawaban benar memberi turbo, jawaban salah membuat tergelincir sebentar.',
   t:'Dua kendaraan melaju di dua lintasan sejajar. {P} bergiliran menjawab dan setiap jawaban benar memajukan kendaraannya sendiri.',
   w:'turbo ganda, ban anti selip, dan 50:50',
   k:'angka 1 sampai 4 untuk menjawab',
   s:'Lawan dikendalikan komputer dengan kecepatan yang tetap terkejar.',
   u:'sirkuit',rt:1},
  {id:'tower',g:'Kuis dan arena',n:'Pertahanan menara',p:'Tower defense: musuh berjalan di jalur menuju markas. Menjawab benar memberi koin untuk membangun atau meningkatkan menara; gelombang musuh makin kuat.',
   t:'Kedua {P} menjaga satu markas bersama dan bergiliran menjawab. Koin yang dikumpulkan setiap {P} dicatat untuk dibandingkan di akhir.',
   w:'bekukan musuh 5 detik, perbaiki markas, dan koin ganda satu soal',
   k:'angka 1 sampai 4 untuk menjawab, panah dan Enter untuk menaruh menara',
   u:'gelombang',
   nv:'Markas punya 3 hati. Musuh yang lolos mengurangi 1 hati; jawaban salah hanya tidak memberi koin.',rt:1},
  {id:'platform',g:'Aksi dan arkade',n:'Platformer gerbang jawaban',p:'Platformer samping: karakter berlari dan melompat di dunia bergulir, mengumpulkan koin, lalu melewati gerbang jawaban yang benar. Gerbang salah tertutup dan dihitung sebagai kesalahan.',
   t:'{P} bergantian setiap kali melewati satu gerbang. Gerbang benar dan koin dicatat untuk {P} yang sedang bermain.',
   w:'lompat ganda, perisai satu kesalahan, dan magnet koin',
   k:'panah untuk bergerak, Spasi untuk melompat',rt:1},
  {id:'runner',g:'Aksi dan arkade',n:'Lari pilih jalur',p:'Lari 3 jalur: karakter berlari otomatis, pemain pindah jalur menuju jawaban yang benar sambil menghindari rintangan. Pilihan jawaban terlihat jauh sebelum sampai agar sempat dibaca.',
   t:'{P} bermain bergantian dalam ronde 45 detik dengan soal yang setara, lalu hasil keduanya dibandingkan.',
   w:'gerak lambat 5 detik, perisai satu tabrakan, dan magnet koin',
   k:'panah kiri dan kanan untuk pindah jalur, panah atas untuk melompat',rt:1},
  {id:'tangkap',g:'Aksi dan arkade',n:'Tangkap yang benar',p:'Tangkap benda jatuh: benda turun dari atas dan pemain menggeser wadah untuk menangkapnya. Perintah di atas layar menyebut kelompok yang harus ditangkap (berganti setiap beberapa benda); benda kelompok lain dibiarkan lewat. Menangkap yang salah dihitung sebagai kesalahan, melewatkan yang benar tidak dihukum.',
   t:'{P} bermain bergantian dalam ronde 45 detik dengan daftar benda yang setara. Wadah berganti warna sesuai {P} yang bermain, lalu hasil keduanya dibandingkan.',
   w:'gerak lambat 5 detik, wadah lebar 8 detik, dan perisai satu kesalahan',
   k:'panah kiri dan kanan untuk menggeser wadah',rt:1},
  {id:'labirin',g:'Aksi dan arkade',n:'Labirin pengumpul',p:'Labirin dilihat dari atas: pemain menjelajah dan mengumpulkan kunci jawaban yang benar sambil menghindari penjaga yang berpatroli. Pintu keluar terbuka setelah semua kunci benar terkumpul.',
   t:'{P} bergantian mengambil satu kunci di labirin yang sama. Kunci benar dicatat untuk {P} yang mengambilnya.',
   w:'penjaga berhenti 5 detik, perisai satu tabrakan, dan sorot satu kunci benar',
   k:'tombol panah untuk berjalan',
   u:'labirin',rt:1},
  {id:'luar',g:'Aksi dan arkade',n:'Misi luar angkasa',p:'Space shooter vertikal: pesawat pemain menembaki asteroid berlabel. Hanya asteroid yang sesuai soal yang boleh ditembak; menembak yang salah dihitung sebagai kesalahan.',
   t:'{P} bermain bergantian dalam ronde 45 detik dengan soal yang setara, lalu hasil keduanya dibandingkan.',
   w:'perisai satu kesalahan, tembakan ganda, dan gerak lambat 5 detik',
   k:'panah untuk bergerak, Spasi untuk menembak',
   u:'sektor',rt:1},
  {id:'sortir',g:'Puzzle dan logika',n:'Sortir seret-lepas',p:'Seret dan lepas: kartu benda muncul di tengah, pemain menyeretnya ke 2 sampai 4 kelompok yang tepat. Kartu kembali ke tengah bila salah, disertai alasan singkat.',
   t:'{P} bergiliran menyortir satu kartu. Kartu benar dicatat untuk {P} yang menyortirnya.',
   w:'sorot satu kelompok yang salah, lewati kartu, dan nilai kartu ini ganda',
   k:'angka 1 sampai 4 untuk memilih kelompok'},
  {id:'memori',g:'Puzzle dan logika',n:'Kartu memori',p:'Kartu memori dengan animasi balik 3D: pasangkan istilah dengan artinya atau gambar dengan namanya. Jumlah kartu bertambah bertahap.',
   t:'{P} bergiliran membuka 2 kartu. Pasangan yang cocok menjadi milik {P} itu dan memberi giliran tambahan.',
   w:'intip semua kartu 2 detik, sorot satu pasangan, dan bekukan waktu',
   k:'panah untuk berpindah kartu, Enter untuk membuka',
   u:'papan kartu',
   nv:'Tidak ada nyawa: membuka kartu yang belum cocok adalah bagian dari permainan. Pakai jumlah langkah sebagai tantangan.'},
  {id:'urutan',g:'Puzzle dan logika',n:'Susun linimasa',p:'Pemain menyeret kartu acak ke slot linimasa sesuai urutan proses atau kronologi. Slot yang benar mengunci dan berpendar; ada tombol Periksa.',
   t:'{P} bergiliran menaruh satu kartu. Kartu yang tepat dicatat untuk {P} itu; bila salah, giliran berpindah.',
   w:'kunci satu slot yang benar, sorot satu kartu yang salah letak, dan petunjuk urutan',
   k:'panah untuk memilih kartu, angka untuk memilih slot, Enter untuk memeriksa',
   u:'linimasa'},
  {id:'garis',g:'Puzzle dan logika',n:'Hubungkan garis',p:'Dua kolom, kiri dan kanan: pemain menarik garis untuk menjodohkan pasangan yang tepat. Garis benar menyala, garis salah putus dengan animasi.',
   t:'{P} bergiliran menarik satu garis dengan warna masing-masing. Garis benar dicatat untuk {P} itu.',
   w:'sorot satu pasangan, hilangkan satu pilihan salah, dan bekukan waktu',
   k:'angka untuk memilih kolom kiri, huruf untuk memilih kolom kanan'},
  {id:'kata',g:'Puzzle dan logika',n:'Tebak kata dan cari kata',p:'Tebak kata dengan petunjuk dan keyboard huruf di layar (kesempatan salah terbatas), diselingi babak cari kata pada kisi huruf 10×10 dengan seret untuk menandai.',
   t:'{P} bergiliran menebak huruf. Tebakan benar melanjutkan giliran, tebakan salah memindahkan giliran.',
   w:'buka satu huruf, buang 3 huruf yang salah, dan petunjuk tambahan',
   k:'ketik huruf langsung dari keyboard'},
  {id:'escape',g:'Puzzle dan logika',n:'Escape room',p:'Escape room: ruangan ilustrasi dengan benda yang bisa diklik. Setiap benda menyimpan teka-teki materi yang memberi angka atau kunci. Kumpulkan semuanya untuk membuka gembok pintu.',
   t:'Kedua {P} bekerja sama membuka satu pintu. {P} bergiliran memilih benda, dan teka-teki yang dipecahkan setiap {P} dicatat.',
   w:'petunjuk benda berikutnya, buka satu angka gembok, dan tambah waktu',
   k:'Tab untuk berpindah benda, Enter untuk memeriksa, angka untuk mengisi gembok',
   u:'ruangan',tamat:1},
  {id:'cerita',g:'Cerita dan simulasi',n:'Cerita bercabang',p:'Visual novel: tokoh berekspresi dan kotak dialog dengan efek mengetik. Pemain memilih tindakan di setiap situasi; pilihan mengubah jalan cerita dan membawa ke salah satu dari 3 akhir cerita.',
   t:'{P} bergiliran memutuskan pilihan di setiap situasi, setelah diberi waktu 20 detik untuk berdiskusi.',
   w:'lihat akibat satu pilihan, minta saran tokoh bijak, dan ulangi satu keputusan',
   k:'angka 1 sampai 3 untuk memilih, Spasi untuk lanjut',
   u:'bab',
   nv:'Tidak ada nyawa: pilihan yang kurang tepat menunjukkan akibatnya di cerita, lalu tokoh memberi kesempatan memperbaiki.',tamat:1},
  {id:'detektif',g:'Cerita dan simulasi',n:'Detektif kelas',p:'Investigasi: pemain memeriksa lokasi, mengumpulkan petunjuk berisi fakta materi ke buku catatan, lalu menyusun kesimpulan untuk memecahkan kasus. Petunjuk palsu harus disingkirkan.',
   t:'{P} bergiliran memeriksa satu lokasi dan berbagi buku catatan. Di akhir, setiap {P} mengajukan kesimpulannya sendiri.',
   w:'kaca pembesar (menandai satu petunjuk palsu), petunjuk lokasi, dan periksa ulang',
   k:'angka untuk memilih lokasi, Enter untuk memeriksa',
   u:'kasus',tamat:1},
  {id:'toko',g:'Cerita dan simulasi',n:'Simulasi toko',p:'Simulasi toko atau warung: pembeli datang dengan permintaan, pemain menyiapkan barang, menghitung harga, dan memberi kembalian dengan benar.',
   t:'{P} bergiliran melayani satu pembeli. Pendapatan setiap {P} dicatat terpisah.',
   w:'pembeli lebih sabar, kalkulator satu kali, dan barang tersusun otomatis',
   k:'angka untuk mengisi jumlah, Enter untuk menyerahkan',
   u:'hari buka toko'},
  {id:'peta',g:'Cerita dan simulasi',n:'Petualangan peta',p:'Petualangan RPG ringan: peta dunia dengan beberapa wilayah. Di setiap wilayah, tokoh bertemu karakter yang memberi misi materi; menang membuka wilayah berikutnya dan menambah barang di tas.',
   t:'{P} bergiliran mengambil misi. Misi yang selesai menancapkan bendera warna {P} itu di peta.',
   w:'petunjuk dari teman seperjalanan, 50:50, dan ulangi satu misi',
   k:'panah untuk berjalan, Enter untuk berbicara, angka untuk menjawab',
   u:'wilayah'},
  {id:'kebun',g:'Cerita dan simulasi',n:'Bangun dan kelola',p:'Simulasi membangun: pemain mengelola kebun, kota, atau kapal. Setiap tantangan materi yang dijawab benar memberi bahan untuk membangun dan meningkatkan bangunan yang tampil beranimasi.',
   t:'Setiap {P} punya lahan sendiri di kiri dan kanan layar dan bergiliran menjawab untuk membangunnya.',
   w:'bahan ganda satu soal, 50:50, dan ganti soal',
   k:'angka 1 sampai 4 untuk menjawab, panah dan Enter untuk memilih bangunan',
   u:'tahap pembangunan'}
 ],
 GAYA: [
  {n:'Kartun 2D cerah',p:'Kartun 2D cerah ala game mobile. Warna: langit #7FD3FF, hijau #6CC24A, aksen kuning #FFB703, merah #EF476F, garis tepi #22305B setebal 6 px dengan ujung membulat. Cahaya dari kiri atas: setiap benda punya satu bidang bayangan dan satu kilap. Bentuk gemuk dan membulat.'},
  {n:'Flat modern',p:'Flat modern tanpa garis tepi. Warna: latar #E8F1F2, biru tua #13293D, biru #247BA0, kuning #FFC145, koral #FF6B6C. Benda disusun dari bentuk geometris sederhana dengan dua tingkat warna (terang dan gelap), tanpa gradien. Ruang kosong lega dan susunan rapi pada kisi.'},
  {n:'Buku cerita',p:'Ilustrasi buku cerita cat air. Warna: kertas #FBF3E0, hijau lumut #7A9E5F, biru langit #9CC5D3, bata #C8643C, garis pensil cokelat #5B4636 yang tebalnya tidak rata. Warna sedikit keluar garis, tepi latar memudar ke warna kertas, dan panel seperti sobekan kertas.'},
  {n:'Nuansa Nusantara',p:'Nuansa Nusantara. Warna: nila #1F2A52, sogan #8A4B22, kunyit #E9A820, merah bata #B5382A, gading #FFF4DC. Motif kawung atau mega mendung menghias bingkai panel dan latar dengan kontras rendah agar teks tetap jelas; siluet gunungan dipakai untuk perpindahan layar.'},
  {n:'Arkade neon',p:'Arkade neon. Warna: latar #0B0F2B, sian #2DE2E6, magenta #FF3D9A, kuning #F9F871. Benda berupa garis 5 px dengan pendaran berlapis di atas lantai kisi perspektif yang bergerak pelan. Teks putih polos tanpa pendaran agar mudah dibaca.'},
  {n:'Pixel art HD',p:'Pixel art. Gambar dunia game pada kanvas 480×270 lalu perbesar tepat 4 kali tanpa penghalusan (imageSmoothingEnabled = false). Palet terbatas 24 warna, benda 32×32 piksel dengan garis tepi gelap dan animasi 2 sampai 4 frame. Teks memakai font biasa yang tajam, bukan piksel.'},
  {n:'Clay 3D lembut',p:'Clay 3D lembut seperti mainan plastisin. Warna: latar #FDE8D7, biru #6FA8DC, hijau #8CC084, kuning #F6C85F, merah muda #EE8FA0. Tanpa garis tepi: volume dibentuk gradien radial, kilap lembut di kiri atas, dan bayangan kontak di lantai. Semua sudut sangat membulat.'}
 ],
 LEVELS: [
  {n:'3 level, ±10 menit',l:3,b:12,m:10,j:'multi'},
  {n:'5 level + boss, ±15 menit',l:5,b:20,m:15,j:'multi',boss:1},
  {n:'1 babak cepat, ±5 menit',l:1,b:8,m:5,j:'satu'},
  {n:'Tanpa akhir, kejar skor',l:0,b:15,m:0,j:'terus'}
 ],
 FIT: [
  {id:'power',n:'Power-up',p:'Power-up terbatas yang menyesuaikan genre game.'},
  {id:'lencana',n:'Lencana prestasi',p:'Lencana prestasi yang muncul dengan animasi, misalnya 5 benar beruntun, tanpa salah, dan tercepat.'},
  {id:'papan',n:'Papan skor',p:'Papan skor 5 besar tersimpan di localStorage, dengan isian nama pemain atau tim.'},
  {id:'boss',n:'Pertarungan boss',p:'Pertarungan boss di akhir: boss punya bar nyawa yang berkurang setiap jawaban benar dan menyerang balik saat salah.'},
  {n:'Narator suara',p:'Tombol pembaca soal memakai speechSynthesis berbahasa Indonesia (id-ID).'},
  {n:'Pilih karakter',p:'Pemain memilih 1 dari 3 karakter sebelum main; karakter tampil di sepanjang permainan.'},
  {n:'Cerita pembuka',p:'Cutscene pembuka singkat 3 panel yang memperkenalkan misi dan tokoh, bisa dilewati.'},
  {id:'latihan',n:'Mode latihan',p:'Mode latihan tanpa waktu dan tanpa nyawa untuk murid yang perlu belajar pelan.'},
  {n:'Panel guru',p:'Panel guru tersembunyi (tekan tombol G) untuk mengedit materi langsung di layar dan menyimpannya di localStorage.'},
  {n:'Unduh hasil',p:'Tombol unduh hasil main (nama, hasil akhir, butir yang salah) sebagai file CSV untuk guru.'}
 ]
};
