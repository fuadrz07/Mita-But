import { Job, Review, ChatPreview } from './types';

export const DUMMY_JOBS: Job[] = [
  {
    id: '1',
    title: 'Tukang Bangunan Harian (Renovasi Atap)',
    category: 'Konstruksi',
    location: 'Jakarta Selatan',
    price: 'Rp 200.000',
    priceType: 'harian',
    rating: 4.8,
  },
  {
    id: '2',
    title: 'Instalasi Listrik Rumah Baru (Borongan)',
    category: 'Kelistrikan',
    location: 'Bandung, Jawa Barat',
    price: 'Rp 1.500.000',
    priceType: 'borongan',
    rating: 5.0,
  },
  {
    id: '3',
    title: 'Pembersihan Puing Sisa Proyek',
    category: 'Kebersihan',
    location: 'Tangerang Selatan',
    price: 'Nego',
    priceType: 'nego',
    isNew: true,
  },
  {
    id: '4',
    title: 'Perbaikan Saluran Air Mampet',
    category: 'Pipa & Air',
    location: 'Bekasi Timur',
    price: 'Rp 300.000',
    priceType: 'borongan',
    rating: 4.5,
  },
];

export const CURRENT_USER = {
  name: 'Budi Santoso',
  location: 'Jakarta Selatan, Indonesia',
  rating: 4.9,
  reviewsCount: 124,
  jobsDone: 89,
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNy6CdxbySHtvftzEXv_TmM8aB3FF4vP4crMc9i4TGRtn9v29Mxa7n1Yx1aH5-W169YRidbZN_W4xBJ29poKA_385sKArNWi-ID6xl3OQbBgFrgVzCxAmTXgzQU4P_GAQ1iExebTrgcMb1DoLO_Dxp37rT9xw7KJsz_Odw3dPveLWQkP1DK4b-e7CAx_UBetrUCrpHultD-J8mBMVqBlHIvzrj2B7OB4SwcnS-bOtpqntvcm-YKa2bFw7NZA1OC74BtHhe90-Rlfw'
};

export const DUMMY_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Andi Setiawan',
    avatarInitial: 'A',
    timeAgo: '2 hari yang lalu',
    rating: 5,
    text: 'Pekerjaan sangat rapi dan cepat. Komunikasi juga lancar. Sangat direkomendasikan untuk perbaikan kelistrikan di rumah.',
  },
  {
    id: 'r2',
    author: 'Siti Rahmawati',
    avatarInitial: 'S',
    timeAgo: '1 minggu yang lalu',
    rating: 4.5,
    text: 'Tukang datang tepat waktu dan menyelesaikan masalah pipa bocor dengan baik. Harganya juga sesuai kesepakatan awal.',
  },
];

export const DUMMY_CHATS: ChatPreview[] = [
  {
    id: 'c1',
    name: 'Budi Santoso',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjja13LNs9rgCnHJqE_nm-3Ugb3HLTP-7dW8WlHNHMJgaTFNbwyiJRUi02eDkHxk9ss8wOebsvW29TlaKFm__H2-1skOuc58m5CTRmqk_9Sq1F4QL2jCiIPhtFyEZvLyRCOwzxNprFjWvgJSLhmuFOSCEPABmPnBhlAbk2-A7YG_SVYN4wma41nx-2dIJaoN7LoWJV_XcxZH2WxwWdgJKTHILCiLw16aZwvTq4axp1BSYNMycUcLGu7eZK1CryS049SCOwsWuTuHk',
    jobTitle: 'Perbaikan Pipa Bocor',
    lastMessage: 'Saya tawarkan Rp 250.000 pak.',
    time: '10:45',
    unread: true,
    active: true,
  },
  {
    id: 'c2',
    name: 'Siti Aminah',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_JLEPs-7dnHDmuhoKQYapdTe_Ka4kPW7RAbYAZVlbT_7G2d1xN7Nlk80HDrM8aj3Zicvq84JU6MGr64xFYCYDiC34FkytucsWFM4D69eaek5pVu2aVofaMdK4KedAjz0WSJtXekjTPuSXkj83xZOLASE8RHlc40Lw3RfGj8Krh8bzYed-utn5Lmp1iQwZ1dX4ziauqs7PHiQrFGGA6UsuVg2jX1FO0aXTdHVCkLWRKt7-D3OCpvhFm2a_R_tJeQeoz74kSHVX23U',
    jobTitle: 'Pembersihan Taman',
    lastMessage: 'Baik, saya meluncur sekarang.',
    time: 'Kemarin',
    unread: false,
  }
];
