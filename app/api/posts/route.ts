import { NextRequest, NextResponse } from 'next/server';
import { getAllPosts, createPost } from '@/lib/blog';
import { BlogPost } from '@/types/blog';

export async function GET() {
  try {
    const posts = getAllPosts();
    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const post: BlogPost = {
      id: Date.now().toString(),
      ...body,
      publishedAt: body.publishedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const newPost = createPost(post);
    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}
