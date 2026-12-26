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

// TODO: isi kontak resmi setelah tersedia. Jangan mengarang nomor atau email.
export const contact: { whatsapp: string | null; email: string | null } = {
  whatsapp: null, // TODO: format internasional tanpa tanda, diawali 62
  email: null, // TODO
};

export const cta = {
  label: 'Konsultasikan kebutuhan',
  href: '#kontak',
};

export const nav = {
  label: 'Navigasi utama',
  menuLabel: 'Menu',
  links: [
    { label: 'Solusi', href: '#solusi' },
    { label: 'Tentang', href: '#tentang' },
    { label: 'Cara Kerja', href: '#cara-kerja' },
  ],
};

export const hero = {
  title: 'Solusi digital untuk pesantren, lembaga tahfizh, dan\u00A0masjid.',
  text: 'Kami berupaya memahami alur kerja lembaga Anda sebelum menentukan\u00A0solusi.',
  secondary: { label: 'Lihat solusi', href: '#solusi' },
};

export const audience = {
  title: 'Untuk siapa',
  items: [
    { name: 'Pesantren', text: 'Pencatatan dan koordinasi administrasi yang lebih tertata.' },
    { name: 'Lembaga tahfizh', text: 'Pengelolaan program belajar dan informasi yang jelas.' },
    { name: 'Masjid', text: 'Solusi yang disesuaikan dengan kebutuhan digital pengurus masjid.' },
    { name: 'Organisasi dan bisnis', text: 'Koordinasi, pengelolaan kegiatan, aktivitas dagang, dan solusi khusus.' },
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
    { name: 'Custom Software Development', text: 'Pengembangan perangkat lunak sesuai kebutuhan organisasi Anda.', lang: 'en' },
  ],
};

export const philosophy = {
  title: 'Makna di\u00A0balik nama\u00A0TIQNARA',
  items: [
    { name: 'Tiqniyyah', text: 'Teknologi adalah alat untuk menyelesaikan masalah.', tone: 'cream' },
    { name: 'Itqan', text: 'Ketelitian dan kesungguhan dalam setiap karya.', tone: 'obsidian' },
    { name: "Naf'", text: 'Setiap inovasi seharusnya memberi manfaat nyata.', tone: 'emerald' },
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
  title: 'Ceritakan kebutuhan lembaga\u00A0Anda.',
  // Tampil selama `contact` di atas masih kosong.
  pendingLabel: 'Kontak segera tersedia',
};

export const footer = {
  navLabel: 'Navigasi footer',
  handle: '@tiqnara',
};
