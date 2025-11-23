
import { 
  ShoppingBag, 
  UserCircle, 
  Users, 
  HeartHandshake, 
  Puzzle, 
  Pickaxe, 
  Wallet,
  Zap,
  Trophy,
  ArrowRightLeft,
  Gift,
  Gamepad2,
  Gem,
  Sparkles,
  ShieldCheck,
  Plane,
  Car,
  Crown
} from 'lucide-react';
import { MenuItem } from './types';

export const MAIN_SERVICES: MenuItem[] = [
  {
    id: 'store',
    title: 'فروشگاه', // Store
    icon: ShoppingBag,
    bgGradient: 'from-red-400 to-pink-500'
  },
  {
    id: 'account', // Was Tourism -> Account
    title: 'حساب کاربری', // User Account
    icon: UserCircle,
    bgGradient: 'from-cyan-400 to-blue-500'
  },
  {
    id: 'cooperation', // Was Check -> Cooperation
    title: 'همکاری', // Cooperation
    icon: Users,
    bgGradient: 'from-orange-400 to-red-500'
  },
  {
    id: 'game', // CHANGED: Was Balance -> Game
    title: 'بازی', // Game
    icon: Gamepad2,
    bgGradient: 'from-purple-500 to-indigo-600'
  },
  {
    id: 'charity',
    title: 'نیکوکاری', // Charity
    icon: HeartHandshake,
    bgGradient: 'from-red-400 to-orange-500'
  },
  {
    id: 'puzzle', // Was Car -> Puzzle
    title: 'پازل کارت', // Card Puzzle
    icon: Puzzle,
    bgGradient: 'from-purple-400 to-indigo-500'
  },
  {
    id: 'investment',
    title: 'سرمایه گذاری', // Investment
    icon: ArrowRightLeft, // Placeholder for custom logic
    badge: 'جدید', 
    bgGradient: 'from-yellow-400 to-yellow-600'
  },
  {
    id: 'mine', // Was Insurance -> Mine
    title: 'معدن وین', // Win Mine
    icon: Pickaxe,
    bgGradient: 'from-blue-500 to-blue-700'
  },
  // --- NEW ITEMS ADDED BELOW ---
  {
    id: 'insurance',
    title: 'بیمه',
    icon: ShieldCheck,
    bgGradient: 'from-green-500 to-emerald-700'
  },
  {
    id: 'travel',
    title: 'سفر',
    icon: Plane,
    bgGradient: 'from-sky-400 to-blue-500'
  },
  {
    id: 'car',
    title: 'خدمات خودرو',
    icon: Car,
    bgGradient: 'from-slate-500 to-slate-700'
  },
  {
    id: 'club',
    title: 'باشگاه',
    icon: Crown,
    bgGradient: 'from-amber-400 to-yellow-600'
  }
];

export const BOTTOM_SERVICES: MenuItem[] = [
  {
    id: 'my_wallet', // Was Bills -> My Wallet
    title: 'کیف پول', // CHANGED from 'والت من' to 'کیف پول'
    icon: Wallet,
    bgGradient: 'from-orange-300 to-orange-500'
  },
  {
    id: 'upgrade', // Was Internet -> Upgrade
    title: 'ارتقا حساب', // Upgrade Account
    icon: Zap,
    bgGradient: 'from-red-500 to-red-700'
  },
  {
    id: 'winwin', // Was Charge -> WinWin
    title: 'وین وین', // Win Win
    icon: Trophy,
    bgGradient: 'from-pink-400 to-rose-500'
  },
  {
    id: 'ai', // CHANGED from 'c2c' to 'ai'
    title: 'هوش مصنوعی', // CHANGED from 'کارت به کارت' to 'هوش مصنوعی'
    icon: Sparkles, // CHANGED icon
    bgGradient: 'from-purple-500 to-indigo-600' // Updated gradient for AI
  }
];

export const BANNERS = [
  {
    id: 1,
    title: 'بازی با وین وین',
    subtitle: 'سرگرم شو و لذت ببر',
    icon: Gamepad2,
    bg: 'from-purple-900 to-indigo-900',
    accent: '#A855F7'
  },
  {
    id: 2,
    title: 'کسب سکه',
    subtitle: 'سکه جمع کن، پولدار شو',
    icon: Gem, 
    bg: 'from-yellow-700 to-amber-900',
    accent: '#FBBF24'
  },
  {
    id: 3,
    title: 'دریافت جایزه',
    subtitle: 'جوایز ویژه منتظرته',
    icon: Gift,
    bg: 'from-red-900 to-rose-900',
    accent: '#F43F5E'
  }
];
