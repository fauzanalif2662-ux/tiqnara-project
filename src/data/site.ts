// Semua naskah dan kontak situs. Jangan menulis naskah langsung di komponen.
// \u00A0 = spasi tak terputus, mencegah satu kata tersisa di baris terakhir.

export const site = {
  name: 'TIQNARA Technologies',
  tagline: 'Technology with Purpose.',
  title: 'TIQNARA Technologies | Technology with Purpose.',
  description:
    'Solusi digital untuk pesantren, lembaga tahfizh, dan masjid. Kami berupaya memahami alur kerja lembaga Anda sebelum menentukan solusi.',
  lang: 'id',
  locale: 'id_ID',
};

// Jangan mengarang nomor atau email. Jika keduanya terisi, WhatsApp yang dipakai.
export const contact: {
  whatsapp: string | null;
  email: string | null;
} = {
  whatsapp: null, // TODO: format internasional tanpa tanda, diawali 62
  email: 'tiqnara@gmail.com',
};

export const cta = {
  label: 'Konsultasikan kebutuhan',
  href: '#kontak',
};

export const nav = {
  label: 'Navigasi utama',
  menuLabel: 'Menu',
  closeLabel: 'Tutup menu',
  links: [
    { label: 'Solusi', href: '#solusi' },
    { label: 'Tentang', href: '#siapa-tiqnara' },
    { label: 'Cara Kerja', href: '#cara-kerja' },
  ],
};

export const hero = {
  // \n = pindah baris.
  title: 'Teknologi tertata,\nlembaga bermakna.',
  text: 'TIQNARA mengembangkan solusi digital untuk pesantren, lembaga tahfizh, dan masjid, dimulai dengan memahami cara kerja\u00A0Anda.',
  button: { label: 'Hubungi kami', href: '#kontak' },
};

export const about = {
  label: 'Siapa TIQNARA?',
  // \n = pindah baris.
  title: 'Teknologi adalah keahlian\u00A0kami.\nManfaat adalah\u00A0tujuannya.',
  text: 'TIQNARA adalah perusahaan teknologi yang berkarya dengan amanah dan ketelitian. Kami memulai dari ekosistem Muslim, dan terbuka bagi organisasi serta bisnis yang lebih\u00A0luas.',
  facts: [
    { name: 'Fokus awal', text: 'Pesantren, lembaga tahfizh, dan\u00A0masjid' },
    { name: 'Layanan', text: 'SaaS, pengembangan software, dan solusi digital sesuai kebutuhan' },
  ],
};

export const solutions = {
  title: 'Solusi',
  items: [
    { name: 'Manajemen Pesantren', text: 'Mendukung kebutuhan administrasi dan operasional pesantren.' },
    { name: 'Manajemen Tahfizh', text: "Mendukung pengelolaan program tahfizh dan pendidikan Al-Qur'an." },
    { name: 'Meeting Management', text: 'Mendukung pengelolaan dan koordinasi kegiatan pertemuan.', lang: 'en' },
    { name: 'Adzan Cloud', text: 'Untuk kebutuhan digital masjid dan lingkungan Muslim.' },
    { name: 'Toko Online', text: 'Mendukung aktivitas penjualan dan perdagangan daring.' },
    { name: 'Custom Software\u00A0Development', text: 'Pengembangan perangkat lunak sesuai kebutuhan organisasi Anda.', lang: 'en' },
  ],
};

export const philosophy = {
  title: 'Makna di\u00A0balik nama\u00A0TIQNARA',
  items: [
    {
      name: 'Tiqniyyah',
      meaning: 'Teknologi',
      text: 'Teknologi adalah alat untuk menyelesaikan masalah, menghubungkan proses, dan membantu pekerjaan manusia.',
    },
    {
      name: 'Itqan',
      meaning: 'Ketelitian dan kualitas',
      text: 'Kesungguhan dalam berkarya tercermin pada kualitas produk, desain, dokumentasi, serta pelayanan.',
    },
    {
      name: 'Naf’',
      meaning: 'Kebermanfaatan',
      text: 'Setiap inovasi seharusnya memberi manfaat nyata. Kualitas diukur dari relevansi terhadap kebutuhan, bukan kerumitan teknologi.',
    },
  ],
};

export const process = {
  title: 'Cara kerja',
  steps: [
    { name: 'Pahami kebutuhan', text: 'Kami mulai dengan mendengarkan alur kerja lembaga Anda.' },
    { name: 'Rancang solusi', text: 'Kami menyusun rancangan berdasarkan kebutuhan tersebut.' },
    { name: 'Kembangkan', text: 'Kami membangun solusi sesuai rancangan yang disepakati.' },
    { name: 'Tinjau bersama', text: 'Kami meninjau hasilnya bersama tim Anda.' },
  ],
};

export const contactSection = {
  title: 'Pintu kami selalu\u00A0terbuka.',
  text: 'Ceritakan kebutuhan lembaga Anda atau diskusikan ide kolaborasi bersama kami. Kami menyambut siapa saja yang ingin bertumbuh\u00A0bersama.',
  optionalLabel: 'opsional',
  fields: [
    { name: 'nama', label: 'Nama', type: 'text', autocomplete: 'name', required: true },
    { name: 'lembaga', label: 'Nama lembaga', type: 'text', autocomplete: 'organization', required: true },
    {
      name: 'whatsapp',
      label: 'Nomor WhatsApp',
      type: 'tel',
      autocomplete: 'tel',
      required: true,
      pattern: '[0-9+\\-\\s]{9,20}',
      hint: 'Contoh: 0812 3456 7890',
    },
    { name: 'email', label: 'Email', type: 'email', autocomplete: 'email', required: false },
    { name: 'kebutuhan', label: 'Kebutuhan', multiline: true, required: true },
  ] as {
    name: string;
    label: string;
    required: boolean;
    type?: 'text' | 'tel' | 'email';
    autocomplete?: 'name' | 'organization' | 'tel' | 'email';
    pattern?: string;
    hint?: string;
    multiline?: boolean;
  }[],
  subject: 'Konsultasi kebutuhan lembaga',
  submitEmail: 'Kirim lewat email',
  submitWhatsapp: 'Kirim lewat WhatsApp',
  noteEmail: 'Aplikasi email Anda akan terbuka dengan pesan yang sudah\u00A0terisi.',
  noteWhatsapp: 'WhatsApp akan terbuka dengan pesan yang sudah\u00A0terisi.',
  sentEmail: 'Pesan sudah disiapkan. Tekan kirim di aplikasi email Anda. Jika tidak terbuka,',
  sentWhatsapp: 'Pesan sudah disiapkan. Tekan kirim di WhatsApp.',
  gmailLabel: 'buka lewat Gmail.',
  // Tampil selama `contact` di atas masih kosong.
  pendingLabel: 'Kontak segera tersedia',
};

export const footer = {
  navLabel: 'Navigasi footer',
  handle: '@tiqnara',
};
