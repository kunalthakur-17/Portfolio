import { motion } from 'framer-motion';
import { education, experience } from '../data/portfolio';

export default function ExperienceSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.section
      id="experience"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24"
    >
      <motion.div variants={itemVariants} className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Experience
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl">
          Five years shipping dashboards, operational platforms, and production APIs.
        </p>
      </motion.div>

      <div className="space-y-6">
        {experience.map((job) => (
          <motion.article
            key={job.id}
            variants={itemVariants}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 md:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {job.role}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-semibold mt-1">
                  {job.company}
                  <span className="text-gray-500 dark:text-gray-400 font-medium"> · {job.location}</span>
                </p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full w-fit">
                {job.period}
              </span>
            </div>
            <ul className="mt-4 space-y-2">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3 text-gray-600 dark:text-gray-300 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <motion.article
        variants={itemVariants}
        className="mt-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-6 md:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {education.degree}
            </h3>
            <p className="text-blue-600 dark:text-blue-400 font-semibold mt-1">
              {education.school}
              <span className="text-gray-500 dark:text-gray-400 font-medium"> · {education.location}</span>
            </p>
          </div>
          <span className="shrink-0 text-sm font-semibold text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 px-3 py-1 rounded-full w-fit">
            {education.year} · GPA {education.gpa}
          </span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {education.extras.map((item) => (
            <span
              key={item}
              className="inline-flex items-center rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-3 py-1 text-xs font-semibold border border-gray-200 dark:border-gray-700"
            >
              {item}
            </span>
          ))}
        </div>
      </motion.article>
    </motion.section>
  );
}
