import { Category, Video } from './types';

export const CATEGORIES: Category[] = [
  { id: 'all', name: '推荐' },
  { id: 'my-works', name: '我的作品' },
  { id: 'funny', name: '搞笑' },
  { id: 'food', name: '美食' },
  { id: 'travel', name: '旅行' },
  { id: 'pets', name: '宠物' },
  { id: 'music', name: '音乐' },
  { id: 'dance', name: '舞蹈' },
  { id: 'gaming', name: '游戏' },
  { id: 'tech', name: '科技' },
  { id: 'sports', name: '体育' },
  { id: 'fashion', name: '时尚' },
  { id: 'lifestyle', name: '生活' },
];

const SAMPLE_VIDEOS = [
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
];

export const MOCK_VIDEOS: Video[] = [
  {
    id: '1',
    title: '超萌猫咪搞笑合集 - 瞬间治愈',
    thumbnail: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[0],
    views: '25.3万次观看',
    date: '2天前',
    duration: '04:20',
    author: {
      name: '喵星人日常',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80'
    },
    category: 'pets'
  },
  {
    id: '2',
    title: '5分钟懒人美食教程，简单又好吃',
    thumbnail: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[4],
    views: '18.7万次观看',
    date: '3天前',
    duration: '05:15',
    author: {
      name: '美食小当家',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80'
    },
    category: 'food'
  },
  {
    id: '3',
    title: '此生必去的10个绝美旅行地推荐',
    thumbnail: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[2],
    views: '32.1万次观看',
    date: '1周前',
    duration: '12:30',
    author: {
      name: '旅行日记',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&q=80'
    },
    category: 'travel'
  },
  {
    id: '4',
    title: '2024最火舞蹈挑战，你能跟上节奏吗？',
    thumbnail: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[3],
    views: '45.6万次观看',
    date: '4天前',
    duration: '03:45',
    author: {
      name: '舞动青春',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80'
    },
    category: 'dance'
  },
  {
    id: '5',
    title: '游戏大神进阶攻略：如何快速上分',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[6],
    views: '67.8万次观看',
    date: '2天前',
    duration: '15:00',
    author: {
      name: '游戏达人',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80'
    },
    category: 'gaming'
  },
  {
    id: '6',
    title: '最新科技数码产品开箱测评',
    thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[5],
    views: '29.4万次观看',
    date: '5天前',
    duration: '08:20',
    author: {
      name: '科技前沿',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80'
    },
    category: 'tech'
  },
  {
    id: '7',
    title: '挑战24小时不玩手机，结果出乎意料',
    thumbnail: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[1],
    views: '120万次观看',
    date: '3天前',
    duration: '24:05',
    author: {
      name: '生活实验室',
      avatar: 'https://images.unsplash.com/photo-1520813792240-56fc4a3721a7?w=100&q=80'
    },
    category: 'lifestyle'
  },
  {
    id: '8',
    title: '街头采访：你最受不了的坏习惯是什么？',
    thumbnail: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[7],
    views: '96.3万次观看',
    date: '1周前',
    duration: '06:10',
    author: {
      name: '街头之声',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80'
    },
    category: 'funny'
  },
  {
    id: '9',
    title: '深夜吉他弹唱，这嗓音太迷人了',
    thumbnail: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[2],
    views: '45万次观看',
    date: '5小时前',
    duration: '03:12',
    author: {
      name: '音乐诗人',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80'
    },
    category: 'music'
  },
  {
    id: '10',
    title: '极限运动：跑酷大神的城市穿梭',
    thumbnail: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[3],
    views: '102万次观看',
    date: '1天前',
    duration: '04:45',
    author: {
      name: '极限挑战',
      avatar: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=100&q=80'
    },
    category: 'sports'
  },
  {
    id: '11',
    title: '2024 春季穿搭指南，显高又显瘦',
    thumbnail: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[5],
    views: '33万次观看',
    date: '2天前',
    duration: '06:30',
    author: {
      name: '时尚芭莎',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80'
    },
    category: 'fashion'
  },
  {
    id: '12',
    title: '人类迷惑行为大赏，笑出腹肌',
    thumbnail: 'https://images.unsplash.com/photo-1523380744952-b7e00e6e2ffa?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[1],
    views: '88万次观看',
    date: '1周前',
    duration: '05:50',
    author: {
      name: '搞笑君',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&q=80'
    },
    category: 'funny'
  },
  {
    id: '13',
    title: 'VR 游戏体验：仿佛置身另一个世界',
    thumbnail: 'https://images.unsplash.com/photo-1592478411213-61535f944886?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[6],
    views: '41.2万次观看',
    date: '3天前',
    duration: '10:22',
    author: {
      name: 'VR玩家',
      avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=100&q=80'
    },
    category: 'gaming'
  },
  {
    id: '14',
    title: '未来城市：赛博朋克风格建筑欣赏',
    thumbnail: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[5],
    views: '56.7万次观看',
    date: '4天前',
    duration: '02:15',
    author: {
      name: '视觉艺术',
      avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&q=80'
    },
    category: 'tech'
  },
  {
    id: '15',
    title: '米其林大厨教你煎出完美牛排',
    thumbnail: 'https://images.unsplash.com/photo-1544025162-d76690b68f11?w=640&q=80',
    videoUrl: SAMPLE_VIDEOS[4],
    views: '72.5万次观看',
    date: '6天前',
    duration: '08:12',
    author: {
      name: '味蕾探险',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80'
    },
    category: 'food'
  }
];