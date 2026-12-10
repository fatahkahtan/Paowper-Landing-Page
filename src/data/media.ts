export type PortfolioCategory = 'bride' | 'maids' | 'rame';

export interface MediaAsset {
  id: string;
  cloudinaryPublicId: string;
  localSourcePath: string;
  alt: string;
  width: number;
  height: number;
  category?: PortfolioCategory;
  categoryLabel?: string;
  layoutVariant?: 'featured' | 'wide' | 'standard';
  ariaLabel?: string;
}

const CLOUDINARY_CLOUD_NAME =
  import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() || 'k5v8m17d';

export function isCloudinaryConfigured(): boolean {
  return CLOUDINARY_CLOUD_NAME.length > 0;
}

/**
 * Builds a public Cloudinary delivery URL with automatic format & quality optimization.
 * Never includes API keys or private credentials.
 */
export function getCloudinaryUrl(publicId: string, width = 1200): string {
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto,w_${width}/${publicId}`;
}

export const BRAND_LOGOS = {
  iconNavy: '/logos/logo-icon-biru.svg',
  iconCream: '/logos/logo-icon-cream.svg',
} as const;

export const HERO_MEDIA: Record<'main' | 'secondary' | 'accent', MediaAsset> = {
  main: {
    id: 'HERO_MAIN_01',
    cloudinaryPublicId: '1',
    localSourcePath: 'UI Photo/1.webp',
    alt: 'Pengantin berpose ceria dengan busana putih di depan dinding hijau',
    width: 1200,
    height: 800,
  },
  secondary: {
    id: 'HERO_COLLAGE_02',
    cloudinaryPublicId: '2',
    localSourcePath: 'UI Photo/2.webp',
    alt: 'Kru acara dan pasangan pengantin tersenyum akrab saat senja',
    width: 1200,
    height: 800,
  },
  accent: {
    id: 'HERO_COLLAGE_03',
    cloudinaryPublicId: '3',
    localSourcePath: 'UI Photo/3.webp',
    alt: 'Pengantin wanita dan para bridesmaids berpose di bawah tirai taman putih',
    width: 1200,
    height: 800,
  },
};

export const SERVICE_MEDIA: Record<'classic' | 'mingle', MediaAsset> = {
  classic: {
    id: 'CLASSIC_SERVICE_01',
    cloudinaryPublicId: '4',
    localSourcePath: 'UI Photo/4.webp',
    alt: 'Box Paowper Classic Photobooth beraksi saat para tamu berpose',
    width: 900,
    height: 1600,
  },
  mingle: {
    id: 'MINGLE_SERVICE_01',
    cloudinaryPublicId: '5',
    localSourcePath: 'UI Photo/5.webp',
    alt: 'Kamera DSLR Canon genggam dengan flash Godox untuk layanan Mingle Photobooth',
    width: 900,
    height: 1600,
  },
};

export interface ExperienceItem {
  tag: string;
  title: string;
  description: string;
  isWide?: boolean;
  isPortrait?: boolean;
  media: MediaAsset;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    tag: '01 / Kualitas Foto',
    title: 'Ketajaman DSLR & pencahayaan flash merata',
    description: 'Warna kulit natural, fokus tajam, dan pencahayaan seimbang—di dalam ruangan, luar ruangan, maupun saat senja.',
    isWide: true,
    media: {
      id: 'EXPERIENCE_QUALITY_01',
      cloudinaryPublicId: '6',
      localSourcePath: 'UI Photo/6.webp',
      alt: 'Pasangan tersenyum di tepi laut saat senja dengan pencahayaan flash DSLR yang tajam',
      width: 1200,
      height: 800,
    },
  },
  {
    tag: '02 / Interaksi Tamu',
    title: 'Bebas pose kaku',
    description: 'Kru kami menjaga suasana tetap hangat dan akrab sehingga setiap grup pulang membawa tawa.',
    media: {
      id: 'EXPERIENCE_INTERACTION_01',
      cloudinaryPublicId: '7',
      localSourcePath: 'UI Photo/7.webp',
      alt: 'Pengantin pria dan teman-teman mengenakan kacamata warna-warni dan berpose seru',
      width: 1200,
      height: 800,
    },
  },
  {
    tag: '03 / Photo Strip',
    title: 'Thermal Print instan',
    description: 'Photo strip tajam dan tahan lama yang langsung bisa digenggam dan dibawa pulang tamu.',
    isPortrait: true,
    media: {
      id: 'EXPERIENCE_FRAME_01',
      cloudinaryPublicId: '8',
      localSourcePath: 'UI Photo/8.webp',
      alt: 'Deretan photo strip Custom Frame Paowper.Booth di acara pernikahan outdoor',
      width: 900,
      height: 1600,
    },
  },
  {
    tag: '04 / Custom Frame',
    title: 'Desain layout cetak sesuai tema',
    description: 'Custom Frame yang dirancang khusus mengikuti nama pasangan, tanggal, dan nuansa visual acara Anda.',
    isPortrait: true,
    media: {
      id: 'EXPERIENCE_PRINT_01',
      cloudinaryPublicId: '9',
      localSourcePath: 'UI Photo/9.webp',
      alt: 'Hasil cetak Custom Frame dan photo strip Paowper.Booth untuk pernikahan adat Jawa',
      width: 900,
      height: 1600,
    },
  },
  {
    tag: '05 / Akses Digital',
    title: 'Hasil cetak di tangan, file tersedia online',
    description: 'Tamu membawa pulang kenangan fisik sementara pengiriman file digital menjaga setiap momen tetap mudah diakses.',
    media: {
      id: 'EXPERIENCE_DIGITAL_01',
      cloudinaryPublicId: '10',
      localSourcePath: 'UI Photo/10.webp',
      alt: 'Keluarga tersenyum berpose bersama di depan latar belakang sequin merah berkilau',
      width: 1200,
      height: 800,
    },
  },
];

export const PORTFOLIO_MEDIA: MediaAsset[] = [
  {
    id: 'PORTFOLIO_BRIDE_01',
    cloudinaryPublicId: 'Bride1_1',
    localSourcePath: 'UI Photo/Bride1 (1).webp',
    alt: 'Pasangan pengantin berbusana adat Jawa marun membentuk simbol hati',
    width: 1200,
    height: 800,
    category: 'bride',
    categoryLabel: 'Pengantin',
    layoutVariant: 'featured',
    ariaLabel: 'Buka potret pengantin adat Jawa marun di pratinjau',
  },
  {
    id: 'PORTFOLIO_MAIDS_01',
    cloudinaryPublicId: 'Maids_1',
    localSourcePath: 'UI Photo/Maids (1).webp',
    alt: 'Lima bridesmaids berbusana cokelat berpose di depan latar sequin merah',
    width: 1200,
    height: 800,
    category: 'maids',
    categoryLabel: 'Bridesmaids',
    layoutVariant: 'standard',
    ariaLabel: 'Buka foto bridesmaids latar sequin merah di pratinjau',
  },
  {
    id: 'PORTFOLIO_RAME_01',
    cloudinaryPublicId: 'Rame_1',
    localSourcePath: 'UI Photo/Rame (1).webp',
    alt: 'Pengantin pria mencium pengantin wanita sementara para bridesmaids bereaksi ceria',
    width: 1200,
    height: 800,
    category: 'rame',
    categoryLabel: 'Rame-rame',
    layoutVariant: 'standard',
    ariaLabel: 'Buka foto reaksi candid pengantin dan bridesmaids di pratinjau',
  },
  {
    id: 'PORTFOLIO_BRIDE_02',
    cloudinaryPublicId: 'Bride1_2',
    localSourcePath: 'UI Photo/Bride1 (2).webp',
    alt: 'Pasangan pengantin berbusana putih melambaikan tangan gembira bersama tamu',
    width: 1200,
    height: 800,
    category: 'bride',
    categoryLabel: 'Pengantin',
    layoutVariant: 'wide',
    ariaLabel: 'Buka foto pengantin busana putih melambai bersama keluarga di pratinjau',
  },
  {
    id: 'PORTFOLIO_MAIDS_02',
    cloudinaryPublicId: 'Maids_2',
    localSourcePath: 'UI Photo/Maids (2).webp',
    alt: 'Delapan bridesmaids berpose dengan ekspresi ceria',
    width: 1200,
    height: 800,
    category: 'maids',
    categoryLabel: 'Bridesmaids',
    layoutVariant: 'wide',
    ariaLabel: 'Buka foto delapan bridesmaids dengan tirai di pratinjau',
  },
  {
    id: 'PORTFOLIO_RAME_02',
    cloudinaryPublicId: 'Rame_2',
    localSourcePath: 'UI Photo/Rame (2).webp',
    alt: 'Lima tamu mengenakan kebaya motif bunga dan selendang hijau zaitun',
    width: 1200,
    height: 800,
    category: 'rame',
    categoryLabel: 'Rame-rame',
    layoutVariant: 'standard',
    ariaLabel: 'Buka foto grup bridesmaids berkebaya zaitun di pratinjau',
  },
  {
    id: 'PORTFOLIO_BRIDE_03',
    cloudinaryPublicId: 'Bride1_3',
    localSourcePath: 'UI Photo/Bride1 (3).webp',
    alt: 'Pengantin pria mencium pipi pengantin wanita dengan ekspresi terkejut',
    width: 1200,
    height: 800,
    category: 'bride',
    categoryLabel: 'Pengantin',
    layoutVariant: 'standard',
    ariaLabel: 'Buka foto pose cium pipi pengantin yang terkejut di pratinjau',
  },
  {
    id: 'PORTFOLIO_MAIDS_03',
    cloudinaryPublicId: 'Maids_3',
    localSourcePath: 'UI Photo/Maids (3).webp',
    alt: 'Delapan bridesmaids tersenyum bersama di depan tirai krem',
    width: 1200,
    height: 800,
    category: 'maids',
    categoryLabel: 'Bridesmaids',
    layoutVariant: 'standard',
    ariaLabel: 'Buka foto grup bridesmaids tersenyum bersama di pratinjau',
  },
  {
    id: 'PORTFOLIO_RAME_03',
    cloudinaryPublicId: 'Rame_3',
    localSourcePath: 'UI Photo/Rame (3).webp',
    alt: 'Pasangan pengantin dan empat bridesmaids berpose seru di depan latar bunga merah muda',
    width: 1200,
    height: 800,
    category: 'rame',
    categoryLabel: 'Rame-rame',
    layoutVariant: 'standard',
    ariaLabel: 'Buka foto grup pengantin dan bridesmaids latar bunga merah muda di pratinjau',
  },
  {
    id: 'PORTFOLIO_BRIDE_04',
    cloudinaryPublicId: 'Bride1_4',
    localSourcePath: 'UI Photo/Bride1 (4).webp',
    alt: 'Pasangan pengantin berbusana adat Jawa hitam emas berpose dengan ekspresi lucu',
    width: 1200,
    height: 800,
    category: 'bride',
    categoryLabel: 'Pengantin',
    layoutVariant: 'standard',
    ariaLabel: 'Buka foto candid pengantin adat Jawa hitam emas di pratinjau',
  },
  {
    id: 'PORTFOLIO_MAIDS_04',
    cloudinaryPublicId: 'Maids_4',
    localSourcePath: 'UI Photo/Maids (4).webp',
    alt: 'Pengantin wanita dan para bridesmaids berpose di bawah lampu hias malam',
    width: 1200,
    height: 800,
    category: 'maids',
    categoryLabel: 'Bridesmaids',
    layoutVariant: 'standard',
    ariaLabel: 'Buka foto bridesmaids di bawah lampu malam di pratinjau',
  },
  {
    id: 'PORTFOLIO_BRIDE_05',
    cloudinaryPublicId: 'Bride1_5',
    localSourcePath: 'UI Photo/Bride1 (5).webp',
    alt: 'Pasangan pengantin berbusana putih membentuk pose bingkai foto dengan jari',
    width: 1200,
    height: 800,
    category: 'bride',
    categoryLabel: 'Pengantin',
    layoutVariant: 'standard',
    ariaLabel: 'Buka foto pose bingkai jari pengantin di pratinjau',
  },
  {
    id: 'PORTFOLIO_MAIDS_05',
    cloudinaryPublicId: 'Maids_5',
    localSourcePath: 'UI Photo/Maids (5).webp',
    alt: 'Para bridesmaids berpose hangat di bawah cahaya lampu taman malam',
    width: 1200,
    height: 800,
    category: 'maids',
    categoryLabel: 'Bridesmaids',
    layoutVariant: 'standard',
    ariaLabel: 'Buka foto candid bridesmaids taman malam di pratinjau',
  },
  {
    id: 'PORTFOLIO_MAIDS_06',
    cloudinaryPublicId: 'Maids_6',
    localSourcePath: 'UI Photo/Maids (6).webp',
    alt: 'Pengantin wanita dan para bridesmaids membentuk pose hati di bawah tirai taman',
    width: 1200,
    height: 800,
    category: 'maids',
    categoryLabel: 'Bridesmaids',
    layoutVariant: 'standard',
    ariaLabel: 'Buka foto pose hati bridesmaids di tirai taman di pratinjau',
  },
];
