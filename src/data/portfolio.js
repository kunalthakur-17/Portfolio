// Portfolio data - posts, works, and contact information
export const recentPosts = [
  {
    id: 1,
    title: 'Building Scalable React Applications with TypeScript',
    date: '15 Nov 2024',
    category: 'React, TypeScript',
    description: 'Learn best practices for building large-scale React applications with TypeScript. We explore component architecture, type safety, and performance optimization techniques.',
    slug: 'scalable-react-typescript',
  },
  {
    id: 2,
    title: 'Modern CSS Grid Layouts: A Comprehensive Guide',
    date: '10 Nov 2024',
    category: 'CSS, Web Design',
    description: 'Master CSS Grid with practical examples. From basic layouts to complex responsive designs, discover how to create modern web layouts efficiently.',
    slug: 'css-grid-guide',
  },
];

export const featuredWorks = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    year: '2024',
    category: 'Full-Stack',
    description: 'A modern e-commerce platform built with React, Node.js, and MongoDB. Features include real-time inventory management, secure payment processing, and an intuitive admin dashboard.',
    image: '/image/FaceApp_1688199475730_1.jpg',
    link: '#',
  },
  {
    id: 2,
    title: 'Project Management Dashboard',
    year: '2024',
    category: 'Web Application',
    description: 'Collaborative project management tool with real-time updates, team collaboration features, and advanced analytics. Built with React, Firebase, and Tailwind CSS.',
    image: '/image/FaceApp_1688199475730_1.jpg',
    link: '#',
  },
  {
    id: 3,
    title: 'AI-Powered Content Generator',
    year: '2023',
    category: 'AI/ML Integration',
    description: 'Intelligent content generation tool leveraging OpenAI APIs. Features include batch processing, customizable templates, and export to multiple formats.',
    image: '/image/FaceApp_1688199475730_1.jpg',
    link: '#',
  },
];

export const projectWorks = [
  {
    id: 1,
    title: 'FitBit – Hospital Smartwatch Monitoring System',
    year: '2025',
    description:
      'Developed a real-time hospital dashboard to track patient health vitals such as heart rate, steps, and water intake. Integrated live charts with WebSocket and implemented alerts for abnormal readings. Built secure patient login and automated smartwatch data sync.',
    technologies: ['React.js', 'Redux Toolkit', 'Bootstrap', 'REST API', 'Chart.js', 'WebSocket'],
    link: '',
  },
  {
    id: 2,
    title: 'Event Management Platform',
    year: '2025',
    description:
      'Developed a platform for managing events, including wedding, corporate, and personal events. Implemented event creation, guest management, RSVP tracking, and real-time updates for organizers. Built dashboards for analytics and notifications to keep users informed.',
    technologies: ['React.js', 'Redux-Saga', 'Bootstrap', 'REST API', 'JWT Authentication'],
    link: '',
  },
  {
    id: 3,
    title: 'Shivaay – Advanced Admin Panel',
    year: '2025',
    description:
      'Built a scalable admin platform with role-based access control, dashboards, activity logs, and data visualization charts. Optimized performance and automated report generation for admin efficiency.',
    technologies: ['React.js', 'Redux-Saga', 'Material UI', 'REST API', 'JWT Authentication', 'Chart.js'],
    link: '',
  },
  {
    id: 4,
    title: 'Africa Buy – Custom E-commerce Platform',
    year: '2025',
    description:
      'Developed customer and admin modules with product discovery, cart/checkout, Stripe payments, AI-based recommendations, and job management features.',
    technologies: ['React.js', 'Redux-Saga', 'Stripe', 'REST API', 'AI-based Recommendations', 'JWT Authentication'],
    link: '',
  },
  {
    id: 5,
    title: 'StayMate – Property Rental & Booking System',
    year: '2025',
    description:
      'Created a responsive platform for property listing, search, booking, and management. Implemented admin dashboards, secure authentication, and search/filter features.',
    technologies: ['React.js', 'Redux Toolkit', 'Bootstrap', 'REST API', 'JWT Authentication'],
    link: '',
  },
  {
    id: 6,
    title: 'BayMetal – Inventory Management System',
    year: '2024',
    description:
      'Developed a full-featured inventory system with CRUD operations, real-time stock tracking, dashboards, and automated stock reconciliation.',
    technologies: ['React.js', 'Redux Toolkit', 'Bootstrap', 'REST API'],
    link: '',
  },
  {
    id: 7,
    title: 'Matchacha Padel – Court Booking Platform',
    year: '2024',
    description:
      'Built booking flows, calendar UI, conflict handling, user profiles, and booking history for courts. Implemented admin scheduling and automated confirmations.',
    technologies: ['React.js', 'Redux-Saga', 'Bootstrap', 'REST API', 'JWT Authentication'],
    link: '',
  },
  {
    id: 8,
    title: 'SpiffPaper – E-Commerce Platform & Admin Dashboard',
    year: '2024',
    description:
      'Developed customer and admin apps with product CRUD, bulk uploads, dashboards, search/filter functionality, and role-based access control.',
    technologies: ['React.js', 'TypeScript', 'Redux-Saga / Redux Toolkit', 'Material UI', 'REST API'],
    link: '',
  },
];

export const allBlogPosts = [
  ...recentPosts,
  {
    id: 3,
    title: 'Advanced React Patterns: Render Props and Custom Hooks',
    date: '5 Nov 2024',
    category: 'React',
    description: 'Explore advanced React patterns that improve code reusability and maintainability.',
    slug: 'react-advanced-patterns',
  },
  {
    id: 4,
    title: 'Web Performance Optimization Techniques',
    date: '28 Oct 2024',
    category: 'Performance',
    description: 'Comprehensive guide to optimizing web application performance for better user experience.',
    slug: 'web-performance-optimization',
  },
  {
    id: 5,
    title: 'Getting Started with Next.js 14',
    date: '20 Oct 2024',
    category: 'Next.js',
    description: 'Learn the latest features in Next.js 14 and how to build full-stack applications.',
    slug: 'nextjs-14-guide',
  },
];

export const socialLinks = [
  {
    name: 'LinkedIn',
    icon: 'Linkedin',
    url: 'https://linkedin.com',
    ariaLabel: 'Visit LinkedIn profile',
  },
  {
    name: 'Twitter',
    icon: 'Twitter',
    url: 'https://twitter.com',
    ariaLabel: 'Visit Twitter profile',
  },
  {
    name: 'GitHub',
    icon: 'Github',
    url: 'https://github.com',
    ariaLabel: 'Visit GitHub profile',
  },
  {
    name: 'Instagram',
    icon: 'Instagram',
    url: 'https://instagram.com',
    ariaLabel: 'Visit Instagram profile',
  },
];
