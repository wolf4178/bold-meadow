export interface Manga {
  id: string;
  title: string;
  author: string;
  artist?: string;
  description: string;
  coverImage: string;
  genres: string[];
  status: "Ongoing" | "Completed" | "Hiatus";
  rating?: number;
  views: number;
  publisherId: string;
  publisherName: string;
  createdAt: string;
  updatedAt: string;
}

export interface Chapter {
  id: string;
  mangaId: string;
  chapterNumber: number;
  title: string;
  pages: string[]; // URLs to images
  views: number;
  publishedAt: string;
}

export interface Publisher {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  mangaIds: string[];
}
