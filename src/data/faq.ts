export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apa perbedaan antara Paowper Classic dan Mingle Photobooth?',
    answer:
      'Paowper Classic adalah layanan Setup DSLR Photobooth dengan Thermal Print, Custom Frame, serta pengiriman file digital. Sementara Mingle Photobooth tidak memerlukan booth konvensional—kru kami langsung menghampiri tamu untuk momen candid yang lebih fleksibel, lengkap dengan video pendek dan konten boomerang.',
  },
  {
    id: 'faq-2',
    question: 'Di mana lokasi Paowper.Booth?',
    answer:
      'Paowper.Booth berlokasi di Situbondo, Indonesia. Hubungi kami lewat WhatsApp dengan detail tanggal dan lokasi acara Anda untuk mengecek ketersediaan jadwal.',
  },
  {
    id: 'faq-3',
    question: 'Apa saja yang sudah termasuk dalam paket Paowper Classic?',
    answer:
      'Semua paket Paowper Classic sudah termasuk DSLR Photobooth, Thermal Print, cetak foto sepuasnya sesuai ketentuan paket yang disepakati, Custom Frame, pengiriman file foto digital, serta kru profesional di lokasi.',
  },
  {
    id: 'faq-4',
    question: 'Apakah desain frame foto bisa disesuaikan dengan tema acara?',
    answer:
      'Ya, tentu bisa. Layanan Custom Frame sudah termasuk dalam paket Paowper Classic sehingga hasil cetak selaras dengan tema, nama, dan detail acara Anda.',
  },
  {
    id: 'faq-5',
    question: 'Bagaimana cara booking Paowper.Booth untuk acara kami?',
    answer:
      'Klik tombol WhatsApp mana saja di halaman ini untuk langsung mengirim pesan berisi pilihan layanan, durasi, tanggal, dan lokasi acara Anda. Tim kami akan segera mengonfirmasi ketersediaan dan memandu langkah selanjutnya.',
  },
];
