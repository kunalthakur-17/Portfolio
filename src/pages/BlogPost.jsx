import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { allBlogPosts } from '../data/portfolio';

export default function BlogPost() {
  const { slug } = useParams();

  const post = allBlogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Post not found
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            The article you’re looking for doesn’t exist.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition-colors duration-200"
          >
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24"
      >
        <Link
          to="/blog"
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition-colors duration-200"
        >
          ← Back to Blog
        </Link>

        <div className="mt-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            {post.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <span className="text-gray-500 dark:text-gray-400">{post.date}</span>
            <span className="text-blue-600 dark:text-blue-400 font-semibold">
              {post.category}
            </span>
          </div>

          <div className="mt-8 prose prose-gray dark:prose-invert max-w-none">
            <p>{post.description}</p>
            <p>
              This article page is wired to your existing blog data (`slug`) so you can
              later expand it with full content, screenshots, or code snippets.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
