import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { projectWorks } from '../data/portfolio';

export default function FeaturedWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.section
      id="works"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24"
    >
      {/* Section Title */}
      <motion.div variants={itemVariants} className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Project Work
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Work from Hitori Tech and Rowth Tech, plus personal projects in analytics, automation, and real-time collaboration.
        </p>
      </motion.div>

      {/* Works Grid */}
      <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectWorks.map((work) => (
          <motion.div
            key={work.id}
            variants={itemVariants}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-shadow duration-200 p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  {work.title}
                </h3>
                {work.company ? (
                  <p className="mt-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
                    {work.company}
                  </p>
                ) : null}
              </div>
              <span className="shrink-0 inline-block bg-gray-900 dark:bg-gray-700 text-white dark:text-gray-100 px-3 py-1 rounded-full text-sm font-semibold">
                {work.year}
              </span>
            </div>

            <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">
              {work.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {work.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-3 py-1 text-xs font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>

            {work.link ? (
              <motion.a
                href={work.link}
                whileHover={{ x: 4 }}
                className="mt-5 inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition-colors duration-200"
                aria-label={`View ${work.title} project`}
              >
                View project
                <ExternalLink size={18} />
              </motion.a>
            ) : null}
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
