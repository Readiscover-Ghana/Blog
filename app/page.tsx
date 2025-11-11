'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BlogPost } from '@/types/blog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Logo from '@/components/Logo';
import { Calendar, User, ArrowRight, BookOpen, History, Users, Sparkles } from 'lucide-react';

export default function Home() {
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedPosts();
  }, []);

  const fetchFeaturedPosts = async () => {
    try {
      const response = await fetch('/api/posts');
      const data = await response.json();
      const publishedPosts = data
        .filter((post: BlogPost) => post.status === 'published')
        .sort((a: BlogPost, b: BlogPost) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        )
        .slice(0, 3);
      setFeaturedPosts(publishedPosts);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ghana-green/5 via-ghana-yellow/5 to-ghana-red/5">
      {/* Header */}
      <header className="border-b bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Logo />
            </Link>
            <nav className="flex gap-4">
              <Link href="/">
                <Button variant="ghost">Home</Button>
              </Link>
              <Link href="/blog">
                <Button variant="ghost">Blog</Button>
              </Link>
              <Link href="/admin">
                <Button variant="outline" size="sm">Admin</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/kente-pattern.svg')] opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="mb-8 animate-pulse-slow">
            <Logo />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-ghana-green via-ghana-yellow to-ghana-red bg-clip-text text-transparent">
            Readiscover Ghana
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Exploring Ghana's Rich Culture, Vibrant Traditions, and Fascinating History
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/blog">
              <Button size="lg" className="bg-ghana-green hover:bg-ghana-green/90 text-white">
                Explore Blog
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/admin">
              <Button size="lg" variant="outline">
                Admin Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          What We Share
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-t-4 border-t-ghana-green hover:shadow-lg transition-shadow">
            <CardHeader>
              <BookOpen className="h-12 w-12 text-ghana-green mb-4" />
              <CardTitle>Cultural Stories</CardTitle>
              <CardDescription>
                Dive deep into Ghana's rich cultural heritage and traditions that have shaped generations
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-t-4 border-t-ghana-yellow hover:shadow-lg transition-shadow">
            <CardHeader>
              <History className="h-12 w-12 text-ghana-yellow mb-4" />
              <CardTitle>Historical Insights</CardTitle>
              <CardDescription>
                Journey through time to discover the fascinating events and figures that built modern Ghana
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-t-4 border-t-ghana-red hover:shadow-lg transition-shadow">
            <CardHeader>
              <Users className="h-12 w-12 text-ghana-red mb-4" />
              <CardTitle>Community Stories</CardTitle>
              <CardDescription>
                Real stories from real people showcasing the warmth and diversity of Ghanaian communities
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-t-4 border-t-ghana-black hover:shadow-lg transition-shadow">
            <CardHeader>
              <Sparkles className="h-12 w-12 text-ghana-black mb-4" />
              <CardTitle>Modern Ghana</CardTitle>
              <CardDescription>
                Explore contemporary Ghana - innovation, technology, arts, and the vibrant present day
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Featured Posts Section */}
      {featuredPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Latest Stories</h2>
            <Link href="/blog">
              <Button variant="outline">
                View All Posts
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-xl transition-all duration-300 flex flex-col group">
                {post.featuredImage && (
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <img
                      src={post.featuredImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-ghana-green transition-colors">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="ghost" className="w-full group-hover:text-ghana-green">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <Card className="bg-gradient-to-r from-ghana-green to-ghana-yellow text-white">
          <CardContent className="py-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your Journey</h2>
            <p className="text-xl mb-8 opacity-90">
              Join us in exploring and celebrating the beauty of Ghana
            </p>
            <Link href="/blog">
              <Button size="lg" variant="secondary" className="bg-white text-ghana-green hover:bg-white/90">
                Explore All Stories
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/50 backdrop-blur-sm mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <Logo />
              <p className="text-sm text-muted-foreground mt-2">
                Celebrating Ghana's rich heritage and vibrant culture
              </p>
            </div>
            <div className="flex gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">Home</Button>
              </Link>
              <Link href="/blog">
                <Button variant="ghost" size="sm">Blog</Button>
              </Link>
              <Link href="/admin">
                <Button variant="ghost" size="sm">Admin</Button>
              </Link>
            </div>
          </div>
          <div className="text-center text-sm text-muted-foreground mt-8 pt-8 border-t">
            <p>&copy; {new Date().getFullYear()} Readiscover Ghana. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
