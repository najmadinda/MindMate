# MindMate — Prototype

> *"You don't have to keep up with everything to keep growing."*

Prototype **MindMate**, *just-in-time reflection companion* berbasis aturan (*rule-based*) untuk Gen Z yang mengalami FoMO setelah melihat pengalaman digital orang lain.

## Cara Menjalankan

Pastikan **Node.js** (disarankan versi LTS 20+) dan **npm** sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat yang muncul di terminal (biasanya `http://localhost:5173`).

Untuk membangun versi produksi:

```bash
npm run build
npm run preview
```

## Struktur Utama

- `src/content.ts` — seluruh teks pertanyaan, pilihan, respons *rule-based*, dan generator data contoh (*"Contoh"*).
- `src/types.ts` — definisi tipe data `Reflection`, `Goal`, dan draft sesi.
- `src/store.tsx` — penyimpanan lokal (`localStorage`) dengan fallback state sementara jika `localStorage` gagal.
- `src/components/Mascot.tsx` — maskot orisinal MindMate (SVG) dengan beberapa ekspresi lembut.
- `src/components/AppShell.tsx` — bingkai ponsel 390 px (tengah di desktop), header dengan tombol **Need More Support?** di semua layar, dan navigasi bawah.
- `src/pages/` — seluruh layar sesuai PRD: Onboarding, Home, sesi My Mate (`Notice` → `Validate` → `Reframe` → `Insight` → `Redirect` → `GROW`/`PAUSE`/`LET GO`), My Reflection, My Growth, Need More Support?, dan Privasi & Batasan.

## Prinsip & Batasan

- **Rule-based**: tanpa AI, LLM, chatbot, backend, atau API eksternal.
- **Bukan alat klinis**: tanpa diagnosis, skor, tingkat FoMO, maupun deteksi krisis otomatis.
- **Tanpa tekanan**: tanpa streak, poin, badge, target harian, persentase pencapaian, grafik mood, atau notifikasi pengingat.
- **Data minimal**: semua data tersimpan lokal di browser (`localStorage`) dan bisa dihapus kapan saja dari menu **Privasi & Batasan**.
- Untuk kebutuhan demo, tombol **"Isi data contoh"** tersedia di halaman **Privasi & Batasan** untuk menambahkan 3 refleksi dan 1 tujuan fiktif berlabel `"Contoh"`.
