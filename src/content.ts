import type { ChoiceType, Goal, Reflection } from './types';

export const APP_META = {
  name: 'MindMate',
  tagline: "You don't have to keep up with everything to keep growing.",
  supportButtonLabel: 'Need More Support?',
};

export type OnboardingHighlightTone = 'butter' | 'mint' | 'blush' | 'lavender';
export type OnboardingMood = 'wave' | 'think' | 'listen' | 'grow';

export interface OnboardingStep {
  id: string;
  badge: string;
  titleLead: string;
  titleHighlight: string;
  highlightTone: OnboardingHighlightTone;
  body: string;
  note?: string;
  stages?: { name: string; desc: string }[];
  checkboxLabel?: string;
  ctaLabel?: string;
  mood: OnboardingMood;
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'purpose',
    badge: 'Langkah 1 dari 4',
    titleLead: 'Ruang tenang saat',
    titleHighlight: 'merasa tertinggal',
    highlightTone: 'butter' as const,
    body: 'MindMate adalah teman refleksi singkat saat kamu mengalami FoMO setelah melihat pengalaman digital orang lain. Kamu tidak harus mengejar semuanya untuk tetap bertumbuh.',
    note: 'Just-in-time reflection companion untuk Gen Z.',
    mood: 'wave' as const,
  },
  {
    id: 'how',
    badge: 'Langkah 2 dari 4',
    titleLead: 'Cara kerja yang',
    titleHighlight: 'pelan & terarah',
    highlightTone: 'mint' as const,
    body: 'Setiap sesi refleksi berjalan melalui 4 tahap sederhana:',
    stages: [
      { name: 'Notice', desc: 'Kenali apa yang baru kamu lihat dan rasakan.' },
      { name: 'Validate', desc: 'Beri ruang untuk perasaanmu tanpa menghakimi.' },
      { name: 'Reframe', desc: 'Tinjau ulang pemaknaan dengan 3 pertanyaan singkat.' },
      { name: 'Redirect', desc: 'Pilih sendiri langkahmu: GROW, PAUSE, atau LET GO.' },
    ],
    mood: 'think' as const,
  },
  {
    id: 'limits',
    badge: 'Langkah 3 dari 4',
    titleLead: 'Bukan alat',
    titleHighlight: 'klinis atau penilai',
    highlightTone: 'blush' as const,
    body: 'MindMate bekerja dengan aturan tetap (bukan AI atau chatbot), tidak memberi skor FoMO, diagnosis, terapi, maupun target harian. Setiap pertanyaan boleh kamu lewati dan refleksi bisa diakhiri kapan saja.',
    note: 'Jika kamu butuh dukungan lebih lanjut, tombol Need More Support? selalu tersedia di bagian atas setiap layar.',
    mood: 'listen' as const,
  },
  {
    id: 'privacy',
    badge: 'Langkah 4 dari 4',
    titleLead: 'Datamu tetap',
    titleHighlight: 'di perangkatmu',
    highlightTone: 'lavender' as const,
    body: 'Tidak ada akun, server, atau analitik. Semua refleksi dan tujuan hanya disimpan secara lokal di browser perangkat ini dan bisa kamu hapus kapan saja melalui halaman Privasi & Batasan.',
    checkboxLabel: 'Aku mengerti',
    ctaLabel: 'Mulai',
    mood: 'grow' as const,
  },
];

export const HOME_COPY = {
  greeting: 'Hai, apa kabar hari ini?',
  subGreeting: 'Tidak perlu buru-buru. Kamu boleh mulai dari yang terasa paling pas.',
  primaryCta: 'Lagi merasa tertinggal? Buka My Mate',
  reflectionCardTitle: 'My Reflection',
  reflectionCardDesc: 'Lihat kembali catatan refleksimu',
  growthCardTitle: 'My Growth',
  growthCardDesc: 'Tujuan kecil yang kamu pilih sendiri',
  privacyLink: 'Privasi & Batasan',
};

export const MATE_STAGES = ['Notice', 'Validate', 'Reframe', 'Redirect'] as const;

export const MATE_UI = {
  back: 'Kembali',
  skip: 'Lewati',
  next: 'Lanjut',
  end: 'Akhiri',
  endTitle: 'Akhiri sesi refleksi ini?',
  endBody: 'Kalau kamu mengakhiri sekarang, jawaban di sesi ini tidak akan disimpan. Tidak apa-apa kalau kamu mau berhenti sebentar.',
  endConfirm: 'Ya, akhiri',
  endCancel: 'Tetap di sini',
  saveReflection: 'Simpan refleksi',
  finishWithoutSaving: 'Selesai tanpa menyimpan',
};

export const NOTICE_CONTENT = {
  triggerQuestion: 'Apa yang baru saja kamu lihat atau alami?',
  triggers: [
    'Pencapaian akademik atau karier orang lain',
    'Kegiatan, lomba, atau organisasi yang diikuti orang lain',
    'Liburan atau gaya hidup orang lain',
    'Kumpul-kumpul tanpa aku',
    'Tren atau kabar yang belum aku tahu',
    'Lainnya',
  ],
  emotionQuestion: 'Bagaimana perasaanmu setelah melihatnya?',
  emotions: ['Cemas', 'Tertinggal', 'Iri', 'Gelisah', 'Tertekan'],
  noteLabel: 'Catatan singkat (opsional)',
  notePlaceholder: 'Kalau mau, tulis sedikit tentang yang baru kamu lihat...',
};

export const VALIDATE_RESPONSES: Record<string, string> = {
  Tertinggal:
    'Melihat orang lain mengetahui atau mengalami sesuatu yang belum kamu alami terkadang dapat membuatmu merasa tertinggal. Perasaan itu valid, dan kamu tidak harus langsung menghilangkannya.',
  Cemas:
    'Wajar kalau muncul rasa cemas setelah melihat itu. Kamu boleh memberi ruang untuk perasaan ini sebelum memutuskan apa pun.',
  Iri: 'Rasa iri bisa muncul saat melihat orang lain punya sesuatu yang terasa berarti. Itu tidak membuatmu jadi orang yang buruk.',
  Gelisah:
    'Setelah melihat banyak hal sekaligus, pikiran bisa jadi sulit tenang. Kamu bisa pelan-pelan.',
  Tertekan:
    'Melihat orang lain terus bergerak bisa terasa menekan. Kamu tidak harus menyelesaikan semuanya sekarang.',
  Dilewati:
    'Tidak apa-apa kalau belum bisa menamai perasaanmu. Kamu tetap boleh lanjut pelan-pelan.',
};

export const REFRAME_QUESTIONS = {
  q1: {
    label: 'Q1',
    text: 'Q1. Apakah melihat orang lain mengalami sesuatu berarti kamu benar-benar tertinggal?',
    options: ['Rasanya iya', 'Belum tentu', 'Tidak'],
  },
  q2: {
    label: 'Q2',
    text: 'Q2. Apakah hal tersebut memang sesuatu yang kamu inginkan?',
    options: ['Iya', 'Belum yakin', 'Tidak'],
  },
  q3: {
    label: 'Q3',
    text: 'Q3. Apa yang sebenarnya penting bagimu saat ini?',
    options: [
      'Kuliah atau belajar',
      'Kesehatan dan istirahat',
      'Keluarga dan relasi',
      'Mengembangkan skill',
      'Karier',
      'Belum tahu',
    ],
    noteLabel: 'Catatan (opsional)',
    notePlaceholder: 'Boleh tambah sedikit konteks kalau membantu...',
  },
};

export function buildInsightSentences(draft: {
  q1?: string;
  q2?: string;
  q3?: string;
}): string[] {
  const sentences: string[] = [];

  if (draft.q1 === 'Rasanya iya') {
    sentences.push(
      'Rasa tertinggal itu terasa nyata. Yang kamu lihat mungkin hanya sebagian dari perjalanan orang lain.',
    );
  } else if (draft.q1 === 'Belum tentu' || draft.q1 === 'Tidak') {
    sentences.push(
      'Kamu sudah melihat bahwa perjalanan orang lain tidak otomatis menentukan posisimu.',
    );
  }

  if (draft.q2 === 'Iya') {
    sentences.push(
      'Ini memang sesuatu yang kamu inginkan. Itu informasi yang berguna, bukan bukti bahwa kamu terlambat.',
    );
  } else if (draft.q2 === 'Belum yakin') {
    sentences.push(
      'Belum yakin juga sebuah jawaban. Kamu tidak perlu memutuskannya sekarang.',
    );
  } else if (draft.q2 === 'Tidak') {
    sentences.push('Kamu boleh melihatnya tanpa harus ikut mengejar.');
  }

  if (draft.q3) {
    if (draft.q3 === 'Belum tahu') {
      sentences.push('Kamu boleh mencari tahu pelan-pelan apa yang penting buatmu.');
    } else {
      sentences.push(`Saat ini yang penting bagimu: ${draft.q3}.`);
    }
  }

  if (sentences.length === 0) {
    sentences.push('Kamu boleh memikirkannya lagi nanti.');
  }

  return sentences;
}

export const INSIGHT_CONTENT = {
  title: 'Ringkasan refleksimu',
  subtitle: 'Ini rangkuman dari yang baru saja kamu bagikan.',
  cards: {
    saw: 'Yang kamu lihat',
    felt: 'Yang kamu rasakan',
    thought: 'Yang kamu pikirkan',
    matters: 'Yang kamu anggap penting',
    response: 'Pesan untukmu',
  },
  skippedLabel: 'Dilewati',
  cta: 'Pilih langkah selanjutnya',
};

export const REDIRECT_OPTIONS: {
  key: ChoiceType;
  label: string;
  description: string;
  message: string;
  route: string;
  tone: 'mint' | 'sky' | 'peach';
}[] = [
  {
    key: 'GROW',
    label: 'GROW',
    description: 'Ada yang memang ingin aku kembangkan',
    message:
      'You can grow at your own pace. Yuk, mulai dari satu langkah kecil yang berarti buatmu.',
    route: '/mate/grow',
    tone: 'mint',
  },
  {
    key: 'PAUSE',
    label: 'PAUSE',
    description: 'Aku butuh jeda dulu',
    message:
      "It's okay to take a step back. Kamu tidak harus selalu terhubung untuk tetap berkembang.",
    route: '/mate/pause',
    tone: 'sky',
  },
  {
    key: 'LETGO',
    label: 'LET GO',
    description: 'Aku tidak perlu mengejar ini',
    message:
      "You don't have to keep up with everything. Memilih apa yang penting bagimu juga merupakan sebuah kemajuan.",
    route: '/mate/letgo',
    tone: 'peach',
  },
];

export const REDIRECT_UI = {
  title: 'Langkah mana yang terasa pas sekarang?',
  subtitle: 'Ketiga pilihan ini setara. Kamu bebas memilih yang paling sesuai dengan kondisimu saat ini.',
};

export const GROW_UI = {
  cta: 'Susun langkahku',
  savePromptTitle: 'Mau menyimpan refleksi ini dulu?',
  savePromptBody: 'Kamu bisa menyimpan refleksi ini ke My Reflection atau langsung menyusun langkah tanpa menyimpannya.',
  finishHereLabel: 'Selesai di sini',
};

export const PAUSE_OPTIONS = [
  {
    id: 'breathe',
    title: 'Napas pelan 1 menit',
    subtitle: 'Ikuti animasi lingkaran napas dan timer 60 detik.',
    durationSeconds: 60,
    hasTimer: true,
    hasBreathAnimation: true,
  },
  {
    id: 'phone',
    title: 'Letakkan ponsel 10 menit',
    subtitle: 'Jeda sejenak dari layar dengan timer 10 menit.',
    durationSeconds: 600,
    hasTimer: true,
    hasBreathAnimation: false,
  },
  {
    id: 'mute',
    title: 'Senyapkan notifikasi sebentar',
    subtitle: 'Atur mode jangan ganggu atau senyapkan aplikasi yang bikin penuh.',
    hasTimer: false,
    hasBreathAnimation: false,
  },
  {
    id: 'walk',
    title: 'Minum air dan jalan sebentar',
    subtitle: 'Gerakkan badan ringan, regangkan bahu, atau minum segelas air.',
    hasTimer: false,
    hasBreathAnimation: false,
  },
] as const;

export const LETGO_UI = {
  fieldLabel: 'Hal yang lebih bermakna buatku',
  fieldPlaceholder: 'Opsional — tulis hal kecil yang ingin kamu beri ruang hari ini...',
};

export const REFLECTIONS_UI = {
  title: 'My Reflection',
  subtitle: 'Catatan perjalanan refleksimu, terbaru di atas.',
  allFilter: 'Semua',
  skippedFilter: 'Dilewati',
  emptyTitle: 'Belum ada refleksi tersimpan',
  emptyBody: 'Saat kamu siap, kamu bisa membuka My Mate untuk mulai mengenali perasaanmu.',
  emptyFilteredTitle: 'Belum ada refleksi untuk filter ini',
  emptyFilteredBody: 'Coba pilih emosi lain atau lihat semua catatan.',
  startMateCta: 'Buka My Mate',
  deleteConfirmTitle: 'Hapus refleksi ini?',
  deleteConfirmBody: 'Catatan ini akan dihapus dari perangkatmu dan tidak bisa dikembalikan.',
  deleteButton: 'Hapus refleksi',
  confirmDelete: 'Ya, hapus',
  cancel: 'Batal',
  sampleLabel: 'Contoh',
};

export const GROWTH_UI = {
  title: 'My Growth',
  reminder: 'Tidak perlu diisi setiap hari. Tujuanmu boleh diubah atau ditunda.',
  addButton: 'Tambah tujuan',
  activeSection: 'Aktif',
  pausedSection: 'Ditunda',
  emptyTitle: 'Belum ada tujuan kecil di sini',
  emptyBody: 'Kamu boleh menulis satu hal yang memang ingin kamu kembangkan, dengan ritmemu sendiri.',
  formTitleNew: 'Tambah tujuan baru',
  formTitleEdit: 'Ubah tujuan',
  growHintLabel: 'Dari refleksimu tadi, yang penting buatmu saat ini:',
  sections: {
    goals: {
      title: 'Goals',
      titleLabel: 'Apa yang ingin kamu kembangkan?',
      titleRequired: 'Bagian ini wajib diisi ya.',
      titlePlaceholder: 'Contoh: Memperdalam dasar desain antarmuka',
      whyLabel: 'Kenapa ini penting buatmu?',
      whyPlaceholder: 'Opsional — alasan personalmu sendiri...',
    },
    pathways: {
      title: 'Pathways',
      stepsLabel: 'Langkah kecil',
      stepPlaceholder: 'Tulis satu langkah kecil yang terasa ringan...',
      addStepButton: 'Tambah langkah',
      obstacleLabel: 'Hambatan yang mungkin muncul',
      obstaclePlaceholder: 'Opsional — misalnya waktu terbatas atau cepat lelah...',
      alternativeLabel: 'Cara lain kalau terhambat',
      alternativePlaceholder: 'Opsional — rencana cadangan yang lebih ringan...',
    },
    agency: {
      title: 'Agency',
      motivationLabel: 'Apa yang membuatmu ingin mencoba?',
      motivationPlaceholder: 'Opsional — hal yang menggerakkanmu...',
      strengthsLabel: 'Kemampuan atau dukungan yang sudah kamu punya',
      strengthsPlaceholder: 'Opsional — teman, sumber belajar, atau kebiasaan baik...',
    },
  },
  saveGoal: 'Simpan tujuan',
  detail: {
    progressNotesTitle: 'Catatan kemajuan',
    progressNotePlaceholder: 'Tulis catatan kecil tentang prosesmu...',
    addNoteButton: 'Tambah catatan',
    editButton: 'Ubah',
    pauseButton: 'Tunda',
    resumeButton: 'Aktifkan',
    deleteButton: 'Hapus',
    deleteConfirmTitle: 'Hapus tujuan ini?',
    deleteConfirmBody: 'Tujuan beserta langkah dan catatannya akan dihapus dari perangkat ini.',
    confirmDelete: 'Ya, hapus',
    cancel: 'Batal',
  },
  sampleLabel: 'Contoh',
};

export const SUPPORT_CONTENT = {
  title: 'Need More Support?',
  notice:
    'MindMate bukan layanan darurat dan bukan pengganti psikolog atau psikiater. Tidak ada petugas yang memantau isi aplikasi ini.',
  callHref: 'tel:119',
  callLabel: 'Hubungi 119, lalu pilih ekstensi 8',
  websiteUrl: 'https://www.healing119.id',
  websiteLabel: 'https://www.healing119.id',
  otherServices:
    'Kamu juga bisa menghubungi psikolog, psikiater, puskesmas, atau layanan konseling kampus.',
  emergency:
    'Jika kamu atau orang lain dalam bahaya sekarang, segera ke IGD terdekat dan minta seseorang menemanimu.',
};

export const PRIVACY_CONTENT = {
  title: 'Privasi & Batasan',
  sections: [
    {
      title: 'Data disimpan lokal di perangkatmu',
      body: 'Semua refleksi dan tujuan hanya tersimpan di localStorage browser pada perangkat ini. Tidak ada akun, server, atau pengiriman data ke mana pun.',
    },
    {
      title: 'Berbasis aturan, tanpa AI',
      body: 'MindMate tidak memakai AI, LLM, chatbot, atau API eksternal. Seluruh pertanyaan dan respons berasal dari aturan tertulis yang tetap.',
    },
    {
      title: 'Bukan alat klinis & tanpa tekanan',
      body: 'Aplikasi ini bukan alat diagnosis, skrining, atau terapi. Tidak ada skor FoMO, streak, poin, badge, target harian, grafik mood, maupun notifikasi pengingat.',
    },
    {
      title: 'Kontrol penuh di tanganmu',
      body: 'Kamu bebas melewati pertanyaan, mengakhiri sesi kapan saja, atau menghapus seluruh data dari perangkat ini.',
    },
  ],
  sampleButton: 'Isi data contoh',
  sampleDone: 'Data contoh berhasil ditambahkan.',
  sampleHint: 'Menambahkan 3 refleksi dan 1 tujuan fiktif berlabel "Contoh" untuk keperluan demo.',
  deleteAllButton: 'Hapus semua data',
  deleteConfirmTitle: 'Hapus semua data?',
  deleteConfirmBody: 'Semua refleksi, tujuan, dan status onboarding di perangkat ini akan dihapus permanen.',
  deleteConfirmYes: 'Ya, hapus semua',
  deleteConfirmNo: 'Batal',
  deleteDone: 'Semua data lokal sudah dihapus.',
};

export const CHOICE_DISPLAY: Record<ChoiceType, { label: string; description: string }> = {
  GROW: {
    label: 'GROW',
    description: 'Ada yang memang ingin aku kembangkan',
  },
  PAUSE: {
    label: 'PAUSE',
    description: 'Aku butuh jeda dulu',
  },
  LETGO: {
    label: 'LET GO',
    description: 'Aku tidak perlu mengejar ini',
  },
};

export function createSampleData(): { reflections: Reflection[]; goal: Goal } {
  const now = Date.now();
  const stamp = `${now}`;
  const iso = (daysAgo: number) =>
    new Date(now - daysAgo * 24 * 60 * 60 * 1000).toISOString();

  const reflections: Reflection[] = [
    {
      id: `contoh-ref-1-${stamp}`,
      createdAt: iso(0.2),
      trigger: 'Pencapaian akademik atau karier orang lain',
      emotion: 'Tertinggal',
      note: 'Melihat teman angkatan diterima magang di tempat yang besar.',
      q1: 'Belum tentu',
      q2: 'Iya',
      q3: 'Mengembangkan skill',
      q3Note: 'Ingin fokus belajar satu topik dulu semester ini.',
      choice: 'GROW',
    },
    {
      id: `contoh-ref-2-${stamp}`,
      createdAt: iso(1.5),
      trigger: 'Liburan atau gaya hidup orang lain',
      emotion: 'Gelisah',
      note: 'Scroll media sosial terlalu lama sebelum tidur.',
      q1: 'Rasanya iya',
      q2: 'Belum yakin',
      q3: 'Kesehatan dan istirahat',
      choice: 'PAUSE',
    },
    {
      id: `contoh-ref-3-${stamp}`,
      createdAt: iso(3),
      trigger: 'Kegiatan, lomba, atau organisasi yang diikuti orang lain',
      emotion: 'Iri',
      q1: 'Tidak',
      q2: 'Tidak',
      q3: 'Kuliah atau belajar',
      choice: 'LETGO',
      meaningfulNote: 'Menyelesaikan tugas besar dengan tenang dan makan malam bareng teman kos.',
    },
  ];

  const goal: Goal = {
    id: `contoh-goal-1-${stamp}`,
    title: 'Menyusun portofolio kecil dari tugas kuliah',
    why: 'Supaya aku bisa melihat proses belajarku sendiri tanpa harus membandingkan dengan orang lain.',
    steps: [
      { id: `contoh-step-1-${stamp}`, text: 'Pilih 2 tugas yang paling aku suka', done: true },
      { id: `contoh-step-2-${stamp}`, text: 'Rapikan ringkasan prosesnya di 1 halaman', done: false },
      { id: `contoh-step-3-${stamp}`, text: 'Minta masukan ringan dari satu teman dekat', done: false },
    ],
    obstacle: 'Sering merasa hasilnya belum cukup bagus untuk ditampilkan.',
    alternative: 'Simpan sebagai arsip pribadi dulu sampai aku merasa siap.',
    motivation: 'Ingin lebih menghargai progres kecil yang sudah kukerjakan.',
    strengths: 'Sudah punya beberapa file tugas dan teman yang mau berdiskusi.',
    progressNotes: [
      {
        id: `contoh-note-1-${stamp}`,
        date: iso(0.5),
        text: 'Sudah memilih dua tugas yang paling menyenangkan saat dikerjakan.',
      },
    ],
    status: 'active',
  };

  return { reflections, goal };
}

export function isSampleId(id: string): boolean {
  return id.startsWith('contoh-');
}
