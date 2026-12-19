export const POSTS_COLLECTION = 'posts';
export const TITLE_MIN_LENGTH = 1;
export const TITLE_MAX_LENGTH = 100;
export const AUTHOR_MIN_LENGTH = 1;
export const AUTHOR_MAX_LENGTH = 40;
export const CONTENT_MIN_LENGTH = 1;
export const CONTENT_MAX_LENGTH = 3000;
export const POSTS_PAGE_LIMIT = 50;

export interface BoardPost {
  id: string;
  title: string;
  name: string;
  content: string;
  createdAt: Date;
}

export function formatPostDate(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${year}-${month}-${day} ${hours}:${minutes}`;
}
