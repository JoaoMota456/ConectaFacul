export interface User {
  id: string;
  name: string;
  username: string;
  course: string;
  avatarColor: string;
}

export interface Comment {
  id: string;
  authorName: string;
  authorUsername: string;
  text: string;
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatarColor: string;
  content: string;
  createdAt: string;
  likedBy: string[];
  comments: Comment[];
}
