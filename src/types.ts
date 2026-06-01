export interface Job {
  id: string;
  title: string;
  category: string;
  location: string;
  price: string;
  priceType: 'harian' | 'borongan' | 'nego';
  rating?: number;
  isNew?: boolean;
  employer?: {
    name: string;
    verified: boolean;
    rating: number;
    reviews: number;
    memberSince: string;
    avatar: string;
  };
  description?: string;
  deadline?: string;
}

export interface Review {
  id: string;
  author: string;
  avatarInitial: string;
  timeAgo: string;
  rating: number;
  text: string;
}

export interface Message {
  id: string;
  sender: 'me' | 'other';
  text?: string;
  time: string;
  type?: 'text' | 'offer';
  offerDetails?: {
    price: string;
    originalPrice: string;
    note: string;
    status: 'Menunggu Respons' | 'Diterima' | 'Ditolak';
  };
}

export interface ChatPreview {
  id: string;
  name: string;
  avatar: string;
  jobTitle: string;
  lastMessage: string;
  time: string;
  unread: boolean;
  active?: boolean;
}
