export interface Idea {
  id: string;
  authorName: string;
  title: string;
  description: string;
  createdAt: number;
  votes: number;
  status: 'submitted' | 'selected' | 'trash';
}
