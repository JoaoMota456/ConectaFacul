import { Post, User } from '../models/Post';

const USER_KEY = 'conectafacul_user';
const POSTS_KEY = 'conectafacul_posts';

const AVATAR_COLORS = ['#3880ff', '#5260ff', '#2dd36f', '#eb445a', '#ffc409', '#8b5cf6'];

const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    authorId: 'u-ana',
    authorName: 'Ana Clara',
    authorUsername: 'anaclara',
    authorAvatarColor: '#8b5cf6',
    content: 'Alguém já conseguiu rodar o projeto de Mobile com Ionic + Kotlin no Android Studio? Aqui compilou de primeira!',
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    likedBy: ['u-lucas'],
    comments: [
      {
        id: 'c-1',
        authorName: 'Lucas Silva',
        authorUsername: 'lucassilva',
        text: 'Sim! O plugin nativo em Kotlin funcionou certinho no emulador.',
        createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
      },
    ],
  },
  {
    id: 'post-2',
    authorId: 'u-lucas',
    authorName: 'Lucas Silva',
    authorUsername: 'lucassilva',
    authorAvatarColor: '#2dd36f',
    content: 'Grupo de estudos para a prova de Engenharia de Software hoje às 19h na biblioteca. Quem vai?',
    createdAt: new Date(Date.now() - 1000 * 60 * 140).toISOString(),
    likedBy: ['u-ana', 'u-marina'],
    comments: [],
  },
  {
    id: 'post-3',
    authorId: 'u-marina',
    authorName: 'Marina Costa',
    authorUsername: 'marinacosta',
    authorAvatarColor: '#eb445a',
    content: 'Dica rápida: usar Capacitor facilita muito integrar código Kotlin nativo sem complicar o layout no Ionic.',
    createdAt: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
    likedBy: [],
    comments: [],
  },
];

function pickColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function getCurrentUser(): User | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function loginUser(name: string, username: string, course: string): User {
  const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '') || 'estudante';
  const user: User = {
    id: `u-${cleanUsername}`,
    name: name.trim(),
    username: cleanUsername,
    course: course.trim() || 'Ciência da Computação',
    avatarColor: pickColor(cleanUsername),
  };
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

export function logoutUser(): void {
  localStorage.removeItem(USER_KEY);
}

export function getPosts(): Post[] {
  const raw = localStorage.getItem(POSTS_KEY);
  if (!raw) {
    localStorage.setItem(POSTS_KEY, JSON.stringify(INITIAL_POSTS));
    return INITIAL_POSTS;
  }
  try {
    return JSON.parse(raw) as Post[];
  } catch {
    return INITIAL_POSTS;
  }
}

function savePosts(posts: Post[]): void {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

export function createPost(user: User, content: string): Post[] {
  const posts = getPosts();
  const newPost: Post = {
    id: `post-${Date.now()}`,
    authorId: user.id,
    authorName: user.name,
    authorUsername: user.username,
    authorAvatarColor: user.avatarColor,
    content: content.trim(),
    createdAt: new Date().toISOString(),
    likedBy: [],
    comments: [],
  };
  const updated = [newPost, ...posts];
  savePosts(updated);
  return updated;
}

export function toggleLikePost(postId: string, userId: string): Post[] {
  const posts = getPosts();
  const updated = posts.map((post) => {
    if (post.id !== postId) return post;
    const alreadyLiked = post.likedBy.includes(userId);
    return {
      ...post,
      likedBy: alreadyLiked
        ? post.likedBy.filter((id) => id !== userId)
        : [...post.likedBy, userId],
    };
  });
  savePosts(updated);
  return updated;
}

export function addCommentToPost(postId: string, user: User, text: string): Post[] {
  const posts = getPosts();
  const updated = posts.map((post) => {
    if (post.id !== postId) return post;
    return {
      ...post,
      comments: [
        ...post.comments,
        {
          id: `c-${Date.now()}`,
          authorName: user.name,
          authorUsername: user.username,
          text: text.trim(),
          createdAt: new Date().toISOString(),
        },
      ],
    };
  });
  savePosts(updated);
  return updated;
}

export function deletePost(postId: string): Post[] {
  const posts = getPosts().filter((post) => post.id !== postId);
  savePosts(posts);
  return posts;
}
