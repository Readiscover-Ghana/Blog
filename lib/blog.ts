import fs from 'fs';
import path from 'path';
import { BlogPost, BlogCategory } from '@/types/blog';

const postsFilePath = path.join(process.cwd(), 'data', 'posts.json');
const categoriesFilePath = path.join(process.cwd(), 'data', 'categories.json');

export function getAllPosts(): BlogPost[] {
  try {
    const fileContents = fs.readFileSync(postsFilePath, 'utf8');
    return JSON.parse(fileContents);
  } catch (error) {
    return [];
  }
}

export function getPublishedPosts(): BlogPost[] {
  const allPosts = getAllPosts();
  return allPosts
    .filter(post => post.status === 'published')
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const posts = getAllPosts();
  return posts.find(post => post.slug === slug);
}

export function getPostById(id: string): BlogPost | undefined {
  const posts = getAllPosts();
  return posts.find(post => post.id === id);
}

export function createPost(post: BlogPost): BlogPost {
  const posts = getAllPosts();
  posts.push(post);
  fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2));
  return post;
}

export function updatePost(id: string, updatedPost: Partial<BlogPost>): BlogPost | null {
  const posts = getAllPosts();
  const index = posts.findIndex(post => post.id === id);

  if (index === -1) {
    return null;
  }

  posts[index] = { ...posts[index], ...updatedPost, updatedAt: new Date().toISOString() };
  fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2));
  return posts[index];
}

export function deletePost(id: string): boolean {
  const posts = getAllPosts();
  const filteredPosts = posts.filter(post => post.id !== id);

  if (posts.length === filteredPosts.length) {
    return false;
  }

  fs.writeFileSync(postsFilePath, JSON.stringify(filteredPosts, null, 2));
  return true;
}

export function getAllCategories(): BlogCategory[] {
  try {
    const fileContents = fs.readFileSync(categoriesFilePath, 'utf8');
    return JSON.parse(fileContents);
  } catch (error) {
    return [];
  }
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}
