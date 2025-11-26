export interface Author {
  name: string;
  avatar: string;
}

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string; // Added field for video source
  views: string;
  date: string;
  duration: string;
  author: Author;
  category: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface GeneratedContent {
  title: string;
  description: string;
  tags: string[];
}