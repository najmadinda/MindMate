# PRD: Prototype MindMate

## 0. Instruksi untuk agen
- Dokumen ini adalah sumber kebenaran. Kerjakan seluruh cakupan dalam satu kali jalan.
- Jangan bertanya. Jika ada detail yang belum diatur, pilih opsi paling sederhana yang sesuai bagian 2, lalu catat di laporan akhir.
- Jangan menambah fitur di luar dokumen ini.
- Semua teks UI berbahasa Indonesia. Nama fitur, tahapan, dan pesan berbahasa Inggris yang tertulis di sini dipertahankan.

## 1. Produk
MindMate adalah *just-in-time reflection companion* untuk Gen Z yang mengalami FoMO setelah melihat pengalaman digital orang lain. Pengguna mengenali emosi, meninjau ulang pemaknaan, lalu memilih sendiri responsnya.

- Landasan: *Cognitive Reappraisal* (tahap Reframe) dan *Hope Theory* (My Growth).
- Tagline: "You don't have to keep up with everything to keep growing."
- Tujuan prototype: alur bisa dicoba penuh untuk demo dan usability testing.

## 2. Aturan yang tidak boleh dilanggar
1. **Rule-based.** Tanpa AI, LLM, chatbot, atau API eksternal. Semua respons berasal dari aturan di bagian 6.
2. **Bukan alat klinis.** Tanpa diagnosis, skrining, terapi, skor, tingkat FoMO, kategori kepribadian, atau deteksi krisis otomatis.
3. **Tanpa tekanan.** Tanpa streak, poin, badge, target harian, persentase pencapaian, grafik mood, atau notifikasi pengingat.
4. **Pengguna memutuskan.** GROW, PAUSE, dan LET GO tampil setara, tanpa label "disarankan" dan tanpa pilihan awal.
5. **Aman secara psikologis.** Setiap pertanyaan bisa dilewati, refleksi bisa diakhiri kapan saja, tidak ada paksaan berpikir positif.
6. **Data minimal.** Tanpa akun, server, atau analitik. Data hanya di localStorage dan bisa dihapus pengguna.

## 3. Teknologi
- React, Vite, TypeScript, Tailwind CSS, React Router (HashRouter).
- Mobile-first (390 px). Di desktop, tampilkan dalam bingkai ponsel di tengah.
- Semua teks pertanyaan, pilihan, dan respons disimpan di `src/content.ts` agar mudah ditinjau ahli.
- Jika localStorage gagal, aplikasi tetap berjalan dengan state sementara.

## 4. Desain
- Desain **colorful pastel** dan memiliki **maskot lucu**.
- Ikuti moodboard di folder `moodboard/` sebagai acuan visual utama. Jika moodboard tidak ada, tetap lanjutkan dengan arahan di atas.
- Maskot harus orisinal dan konsisten, muncul minimal di onboarding, Home, Validate, dan empty state. Jika moodboard tidak menyediakannya, buat sendiri (SVG).
- Maskot hanya menemani: tidak membuat pengguna merasa bersalah dan bukan chatbot.
- Teks tetap mudah dibaca.

## 5. Layar

| Route | Layar | Isi dan perilaku |
|---|---|---|
| `/onboarding` | Onboarding | 4 langkah: tujuan; cara kerja (Notice, Validate, Reframe, Redirect); batasan; privasi. Centang "Aku mengerti" sebelum "Mulai". Hanya muncul pertama kali. |
| `/` | Home | Sapaan "Hai, apa kabar hari ini?", tombol besar "Lagi merasa tertinggal? Buka My Mate", kartu My Reflection dan My Growth, tautan Privasi & Batasan. |
| `/mate/notice` | Notice | Pemicu (chip, pilih 1), emosi (chip, pilih 1), catatan singkat opsional. |
| `/mate/validate` | Validate | Respons empatik sesuai emosi. Tombol "Lanjut". |
| `/mate/reframe` | Reframe | 3 pertanyaan, satu per tampilan. |
| `/mate/insight` | Ringkasan | Kartu: yang kamu lihat, rasakan, pikirkan, anggap penting, plus respons aturan. |
| `/mate/redirect` | Redirect | Tiga kartu setara: GROW, PAUSE, LET GO. |
| `/mate/grow` | GROW | Pesan, lalu "Susun langkahku" ke form tujuan. |
| `/mate/pause` | PAUSE | Pesan, lalu opsi jeda. |
| `/mate/letgo` | LET GO | Pesan, kolom opsional "Hal yang lebih bermakna buatku". |
| `/reflections` | My Reflection | Daftar terbaru di atas, filter emosi, empty state. |
| `/reflections/:id` | Detail | Seluruh jawaban dan pilihan; hapus dengan konfirmasi. |
| `/growth` | My Growth | Daftar tujuan (Aktif/Ditunda), tombol tambah, empty state. |
| `/growth/new`, `/growth/:id/edit` | Form tujuan | 3 bagian: Goals, Pathways, Agency. |
| `/growth/:id` | Detail tujuan | Centang langkah, tambah catatan kemajuan, ubah, tunda, hapus. |
| `/support` | Need More Support? | Lihat bagian 8. |
| `/privacy` | Privasi & Batasan | Penjelasan, "Hapus semua data", "Isi data contoh" (untuk demo). |

**Navigasi**
- Navigasi bawah: Home, My Reflection, My Growth. Disembunyikan selama sesi My Mate.
- Header semua layar punya tombol **Need More Support?**

**Perilaku sesi My Mate**
- Indikator tahap: Notice, Validate, Reframe, Redirect.
- Tombol kembali, "Lewati" pada tiap pertanyaan, dan "Akhiri" di header.
- "Akhiri" meminta konfirmasi; jawaban tidak disimpan.
- Membuka Need More Support tidak menghapus jawaban.
- Di akhir GROW, PAUSE, atau LET GO: "Simpan refleksi" atau "Selesai tanpa menyimpan". Keduanya setara.
- Untuk GROW, penyimpanan ditanyakan sebelum pindah ke form tujuan.

## 6. Konten dan aturan percabangan

### 6.1 Notice
"Apa yang baru saja kamu lihat atau alami?"
- Pencapaian akademik atau karier orang lain
- Kegiatan, lomba, atau organisasi yang diikuti orang lain
- Liburan atau gaya hidup orang lain
- Kumpul-kumpul tanpa aku
- Tren atau kabar yang belum aku tahu
- Lainnya

"Bagaimana perasaanmu setelah melihatnya?"
Cemas, Tertinggal, Iri, Gelisah, Tertekan.

### 6.2 Validate (berdasarkan emosi)
| Emosi | Respons |
|---|---|
| Tertinggal | Melihat orang lain mengetahui atau mengalami sesuatu yang belum kamu alami terkadang dapat membuatmu merasa tertinggal. Perasaan itu valid, dan kamu tidak harus langsung menghilangkannya. |
| Cemas | Wajar kalau muncul rasa cemas setelah melihat itu. Kamu boleh memberi ruang untuk perasaan ini sebelum memutuskan apa pun. |
| Iri | Rasa iri bisa muncul saat melihat orang lain punya sesuatu yang terasa berarti. Itu tidak membuatmu jadi orang yang buruk. |
| Gelisah | Setelah melihat banyak hal sekaligus, pikiran bisa jadi sulit tenang. Kamu bisa pelan-pelan. |
| Tertekan | Melihat orang lain terus bergerak bisa terasa menekan. Kamu tidak harus menyelesaikan semuanya sekarang. |
| Dilewati | Tidak apa-apa kalau belum bisa menamai perasaanmu. Kamu tetap boleh lanjut pelan-pelan. |

### 6.3 Reframe
| Pertanyaan | Pilihan |
|---|---|
| Q1. Apakah melihat orang lain mengalami sesuatu berarti kamu benar-benar tertinggal? | Rasanya iya / Belum tentu / Tidak |
| Q2. Apakah hal tersebut memang sesuatu yang kamu inginkan? | Iya / Belum yakin / Tidak |
| Q3. Apa yang sebenarnya penting bagimu saat ini? | Kuliah atau belajar / Kesehatan dan istirahat / Keluarga dan relasi / Mengembangkan skill / Karier / Belum tahu |

Q3 punya catatan opsional.

### 6.4 Ringkasan
Gabungkan kalimat Q1, Q2, lalu Q3.

| Jawaban | Respons |
|---|---|
| Q1 Rasanya iya | Rasa tertinggal itu terasa nyata. Yang kamu lihat mungkin hanya sebagian dari perjalanan orang lain. |
| Q1 Belum tentu / Tidak | Kamu sudah melihat bahwa perjalanan orang lain tidak otomatis menentukan posisimu. |
| Q2 Iya | Ini memang sesuatu yang kamu inginkan. Itu informasi yang berguna, bukan bukti bahwa kamu terlambat. |
| Q2 Belum yakin | Belum yakin juga sebuah jawaban. Kamu tidak perlu memutuskannya sekarang. |
| Q2 Tidak | Kamu boleh melihatnya tanpa harus ikut mengejar. |
| Q3 terisi (selain Belum tahu) | Saat ini yang penting bagimu: {prioritas}. |
| Q3 Belum tahu | Kamu boleh mencari tahu pelan-pelan apa yang penting buatmu. |

Jawaban yang dilewati tidak menghasilkan kalimat. Jika semua dilewati: "Kamu boleh memikirkannya lagi nanti."

### 6.5 Redirect
| Pilihan | Deskripsi kartu | Pesan |
|---|---|---|
| GROW | Ada yang memang ingin aku kembangkan | You can grow at your own pace. Yuk, mulai dari satu langkah kecil yang berarti buatmu. |
| PAUSE | Aku butuh jeda dulu | It's okay to take a step back. Kamu tidak harus selalu terhubung untuk tetap berkembang. |
| LET GO | Aku tidak perlu mengejar ini | You don't have to keep up with everything. Memilih apa yang penting bagimu juga merupakan sebuah kemajuan. |

**Opsi PAUSE:** napas pelan 1 menit (animasi dan timer); letakkan ponsel 10 menit (timer); senyapkan notifikasi sebentar; minum air dan jalan sebentar. Semua timer bisa dihentikan.

## 7. My Growth
| Bagian | Kolom |
|---|---|
| Goals | "Apa yang ingin kamu kembangkan?" (wajib), "Kenapa ini penting buatmu?" |
| Pathways | Langkah kecil (bisa lebih dari satu), "Hambatan yang mungkin muncul", "Cara lain kalau terhambat" |
| Agency | "Apa yang membuatmu ingin mencoba?", "Kemampuan atau dukungan yang sudah kamu punya" |

- Hanya judul tujuan yang wajib.
- Dari GROW, tampilkan prioritas Q3 sebagai petunjuk di atas form, bukan mengisi judul otomatis.
- Bisa diakses langsung dari Home tanpa sesi My Mate.
- Teks pengingat: "Tidak perlu diisi setiap hari. Tujuanmu boleh diubah atau ditunda."

## 8. Need More Support?
- "MindMate bukan layanan darurat dan bukan pengganti psikolog atau psikiater. Tidak ada petugas yang memantau isi aplikasi ini."
- Tombol `tel:119` dengan label "Hubungi 119, lalu pilih ekstensi 8".
- Tautan `https://www.healing119.id`.
- "Kamu juga bisa menghubungi psikolog, psikiater, puskesmas, atau layanan konseling kampus."
- "Jika kamu atau orang lain dalam bahaya sekarang, segera ke IGD terdekat dan minta seseorang menemanimu."

## 9. Data
```ts
type Reflection = {
  id: string; createdAt: string;
  trigger?: string; emotion?: string; note?: string;
  q1?: string; q2?: string; q3?: string; q3Note?: string;
  choice: 'GROW' | 'PAUSE' | 'LETGO'; meaningfulNote?: string;
};
type Goal = {
  id: string; title: string; why?: string;
  steps: { id: string; text: string; done: boolean }[];
  obstacle?: string; alternative?: string; motivation?: string; strengths?: string;
  progressNotes: { id: string; date: string; text: string }[];
  status: 'active' | 'paused';
};
```
"Isi data contoh" menambah 3 refleksi dan 1 tujuan fiktif berlabel "Contoh".

## 10. Selesai jika
- [ ] `npm run build` tanpa error dan console browser bersih.
- [ ] Onboarding hingga GROW, PAUSE, dan LET GO berjalan dari awal sampai akhir.
- [ ] Alur dengan semua pertanyaan dilewati tidak rusak.
- [ ] Simpan, lihat, filter, dan hapus refleksi berfungsi; data bertahan setelah reload.
- [ ] Buat, ubah, tunda, dan hapus tujuan berfungsi.
- [ ] Need More Support bisa dibuka dari semua layar.
- [ ] Tidak ada tombol mati atau teks placeholder.
- [ ] Desain sesuai moodboard: colorful pastel dan maskot tampil.
- [ ] Semua aturan bagian 2 terpenuhi.
- [ ] README berisi cara menjalankan.
