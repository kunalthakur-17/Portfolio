import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { allBlogPosts } from '../data/portfolio';

export default function BlogPost() {
  const { slug } = useParams();
  const post = allBlogPosts.find((item) => item.slug === slug);
  const related = allBlogPosts.filter((item) => item.slug !== slug).slice(0, 3);

  if (!post) {
    return (
      <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Post not found
          </h1>
          <p className="text-gray-700 dark:text-gray-200 mb-8">
            The article you’re looking for doesn’t exist.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center text-blue-700 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 font-semibold"
          >
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <motion.article
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24"
      >
        <Link
          to="/blog"
          className="inline-flex items-center text-blue-700 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 font-semibold"
        >
          ← Back to Blog
        </Link>

        <header className="mt-8 border-b border-gray-200 dark:border-gray-800 pb-8">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
            {post.category}
          </p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-200 leading-relaxed">
            {post.description}
          </p>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
            {post.date}
            {post.readTime ? ` · ${post.readTime}` : ''}
          </p>
        </header>

        <div className="mt-10 space-y-10">
          {(post.sections ?? []).map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {(section.paragraphs ?? []).map((paragraph) => (
                  <p key={paragraph} className="text-gray-700 dark:text-gray-200 leading-relaxed text-base md:text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.points?.length ? (
                <ul className="mt-4 space-y-2">
                  {section.points.map((point) => (
                    <li key={point} className="flex gap-3 text-gray-700 dark:text-gray-200 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        {related.length > 0 && (
          <aside className="mt-16 border-t border-gray-200 dark:border-gray-800 pt-10">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              More articles
            </h2>
            <ul className="space-y-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/blog/${item.slug}`}
                    className="text-blue-700 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 font-semibold"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </motion.article>
    </div>
  );
}
