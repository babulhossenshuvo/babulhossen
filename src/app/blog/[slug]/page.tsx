import type { Metadata } from 'next';
import blogs from '@/data/blog.json';
import Link from 'next/link';
import { ArrowLeft, Calendar, User, Clock, Tag } from 'lucide-react';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
    return blogs.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const post = blogs.find((p) => p.slug === params.slug);
    if (!post) {
        return { title: 'Post Not Found' };
    }
    return {
        title: post.title,
        description: post.excerpt,
    };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
    const post = blogs.find((p) => p.slug === params.slug);

    if (!post) {
        notFound();
    }

    return (
        <article className="pt-24 pb-16 bg-white dark:bg-neutral-900 min-h-screen">
            <div className="container mx-auto px-4 max-w-4xl">
                <Link
                    href="/blog"
                    className="inline-flex items-center text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Blog
                </Link>

                <header className="mb-12">
                    <div className="flex flex-wrap gap-4 items-center text-sm text-neutral-500 dark:text-neutral-400 mb-6">
                        <span className="bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full font-medium">
                            {post.category}
                        </span>
                        <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{post.publishDate}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{post.readTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            <span>{post.author}</span>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-display font-bold text-neutral-900 dark:text-white mb-6 leading-tight">
                        {post.title}
                    </h1>
                </header>

                {/* Featured Image Placeholder */}
                <div className="w-full aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-2xl mb-12 flex items-center justify-center text-neutral-400">
                    <span className="text-lg">Featured Image for {post.title}</span>
                </div>

                <div className="prose prose-lg dark:prose-invert max-w-none">
                    <p className="lead text-xl text-neutral-600 dark:text-neutral-300 mb-8">
                        {post.excerpt}
                    </p>

                    {/* Placeholder content since we don't have full article content in json */}
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>

                    <h2>Key Takeaways</h2>
                    <ul>
                        <li>Understanding the core concepts of {post.category}</li>
                        <li>Implementing best practices for scalability</li>
                        <li>Optimizing performance and user experience</li>
                    </ul>

                    <p>
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
                    </p>

                    <blockquote>
                        &quot;Innovation distinguishes between a leader and a follower.&quot; - Steve Jobs
                    </blockquote>

                    <p>
                        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
                    </p>
                </div>

                <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">
                    <div className="flex flex-wrap gap-2">
                        {post.tags.map(tag => (
                            <span key={tag} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 text-sm">
                                <Tag className="w-3 h-3" />
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    );
}
