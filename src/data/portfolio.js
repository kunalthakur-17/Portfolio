export const profile = {
  name: 'Kunal Thakur',
  title: 'Software Engineer',
  headline: 'React.js, Next.js, TypeScript, Python, FastAPI',
  location: 'Chandigarh, India',
  email: 'kunalthakur306@gmail.com',
  phone: '+91 82788 51806',
  phoneHref: 'tel:+918278851806',
  summary:
    'Software Engineer with 5+ years of experience building scalable, real-time, and data-intensive web applications. I work with React.js, Next.js, and TypeScript on the frontend, and Python (FastAPI), Node.js, and SQL on the backend — owning features from requirements through production.',
  resumeUrl: '/kunal_thakur_resume.pdf',
  resumeFileName: 'kunal_thakur_resume.pdf',
  website: 'https://kunalthakur.store',
};

export const skills = [
  {
    category: 'Frontend',
    items: [
      'React.js',
      'Next.js',
      'JavaScript',
      'TypeScript',
      'Redux',
      'React Query',
      'React Hook Form',
      'Material UI',
      'Tailwind CSS',
    ],
  },
  {
    category: 'Backend',
    items: [
      'Python',
      'FastAPI',
      'Node.js',
      'Express.js',
      'REST APIs',
      'GraphQL',
      'WebSockets',
    ],
  },
  {
    category: 'Data & Quality',
    items: [
      'PostgreSQL',
      'MongoDB',
      'SQL',
      'Jest',
      'Pytest',
      'Web Vitals',
    ],
  },
  {
    category: 'Tools',
    items: [
      'Git & GitHub',
      'Docker',
      'OAuth 2.0',
      'Stripe',
      'OpenAI API',
      'Agile Scrum',
    ],
  },
];

export const experience = [
  {
    id: 1,
    role: 'Software Engineer',
    company: 'Hitori Tech Ltd',
    location: 'Jaipur, IN',
    period: 'Jan 2024 – Oct 2026',
    points: [
      'Built and maintained production web applications with React.js, Next.js, and TypeScript, owning features from analysis through deployment.',
      'Developed FastAPI services and PostgreSQL models, and integrated REST, GraphQL, WebSockets, and OAuth 2.0 / JWT with role-based access.',
      'Shaped a reusable frontend architecture with shared components, Redux, and React Query, and improved performance with code splitting, lazy loading, and Web Vitals work.',
      'Added OpenAI-assisted workflows, wrote Jest and Pytest coverage, and shipped with designers and product in Agile sprints.',
    ],
  },
  {
    id: 2,
    role: 'Software Engineer',
    company: 'Rowth Tech',
    location: 'Chandigarh, IN',
    period: 'Jun 2022 – Jan 2024',
    points: [
      'Designed enterprise dashboards for large datasets with React.js, Redux, and REST APIs.',
      'Built inventory, supplier, stock, dispatch, and tender management platforms used across business workflows.',
      'Delivered responsive interfaces with Bootstrap and Material UI, reusable forms with React Hook Form, and auth, uploads, and reporting modules.',
    ],
  },
  {
    id: 3,
    role: 'Front-End Engineer',
    company: 'Avika Solutions',
    location: 'Pune, IN',
    period: 'Jan 2021 – Jun 2022',
    points: [
      'Refactored and enhanced 20+ reusable UI components with React.js, Redux, TypeScript, and Bootstrap.',
      'Built dynamic forms, dashboards, tables, and reporting screens, and integrated REST APIs.',
      'Improved rendering, API interactions, and state management while working through Agile release cycles.',
    ],
  },
];

export const education = {
  degree: 'Master of Computer Applications (MCA)',
  school: 'Mangalayatan University',
  location: 'Uttar Pradesh, IN',
  year: '2025',
  gpa: '7.0 / 10',
  extras: [
    '150+ DSA problems on LeetCode',
    'GitHub Copilot & AI pair programming',
    'Data Structures and Algorithms',
    'Database Management Systems',
    'Software Testing and Reuse',
    'Computer Networks',
  ],
};

export const recentPosts = [
  {
    id: 1,
    title: 'Building Scalable React Applications with TypeScript',
    date: '15 Nov 2024',
    category: 'React, TypeScript',
    description: 'Learn best practices for building large-scale React applications with TypeScript. We explore component architecture, type safety, and performance optimization techniques.',
    slug: 'scalable-react-typescript',
    readTime: '8 min read',
    sections: [
      {
        heading: 'Why type safety matters on a large dashboard',
        paragraphs: [
          'A reporting screen that starts as a few cards usually grows into filters, tables, exports, and role-based views. Without shared types, every API change becomes a guessing game between the page and the backend.',
          'TypeScript pays off when the same data shape is used by a chart, a table, and an export action. One interface for the report row keeps those pieces from drifting apart.',
        ],
      },
      {
        heading: 'A folder layout that stays easy to change',
        paragraphs: [
          'I keep feature code together: the page, its hooks, and the types that describe the API response. Shared buttons, form fields, and table shells live in a component library so each app does not invent its own modal.',
        ],
        points: [
          'features/ for pages that own a workflow, such as reports or notifications',
          'components/ for typed, reusable UI with clear props',
          'hooks/ for data fetching, filters, and form state',
          'types/ for API models shared by the client',
        ],
      },
      {
        heading: 'State, data fetching, and forms',
        paragraphs: [
          'Redux is a good fit for session data, permissions, and UI state that many screens read. React Query is a better fit for server data: caching, pagination, and background refresh without copying the API into the store.',
          'Forms are where inconsistencies show up first. React Hook Form plus a typed schema keeps validation in one place, so a required field is not reimplemented in every screen.',
        ],
      },
      {
        heading: 'What I check before calling it production-ready',
        points: [
          'Props and API responses are typed, including loading and error states',
          'Heavy routes are lazy-loaded so the first paint stays small',
          'Lists and charts are memoized only where profiling shows a real cost',
          'Jest covers the hooks and form rules that break quietly',
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Modern CSS Grid Layouts: A Comprehensive Guide',
    date: '10 Nov 2024',
    category: 'CSS, Web Design',
    description: 'Master CSS Grid with practical examples. From basic layouts to complex responsive designs, discover how to create modern web layouts efficiently.',
    slug: 'css-grid-guide',
    readTime: '7 min read',
    sections: [
      {
        heading: 'When grid is the right tool',
        paragraphs: [
          'Flexbox is enough for a navbar or a row of buttons. Grid is the better choice when a page has rows and columns at the same time: a dashboard with a sidebar, a filter bar, and a chart that should span two columns on desktop and stack on a phone.',
        ],
      },
      {
        heading: 'A responsive dashboard shell',
        paragraphs: [
          'Start with a single column. At a medium breakpoint, place the sidebar beside the content. The chart and the summary cards can share a row without absolute positioning.',
        ],
        points: [
          'grid-template-columns: 1fr on small screens',
          'repeat(12, minmax(0, 1fr)) once there is room for a real layout',
          'minmax(0, 1fr) so long table text does not blow out the column',
          'gap for spacing instead of margins on every child',
        ],
      },
      {
        heading: 'Details that keep a layout from breaking',
        paragraphs: [
          'Cards inside a grid should use min-width: 0 so text and tables can shrink. Auto-fit with a minimum track size is useful for a card gallery that should wrap without a media query for every count.',
          'Material UI and Bootstrap already ship a grid. I still use CSS Grid for the page frame, and let those libraries handle form controls and dense data tables.',
        ],
      },
    ],
  },
];

export const projectWorks = [
  {
    id: 1,
    title: 'Enterprise Analytics & Reporting Platform',
    year: '2024–2026',
    company: 'Hitori Tech Ltd',
    category: 'Work',
    description:
      'SSR analytics dashboard with interactive charts, filters, and exportable reports. FastAPI endpoints backed by optimized SQL (joins, aggregations, indexing), plus role-based access, query caching, and pagination for large datasets.',
    technologies: ['Next.js', 'TypeScript', 'GraphQL', 'Python', 'FastAPI', 'SQL'],
    link: '',
  },
  {
    id: 2,
    title: 'Real-time Notifications & Activity Tracking',
    year: '2024–2026',
    company: 'Hitori Tech Ltd',
    category: 'Work',
    description:
      'Live notification and activity feed that pushes instant updates across sessions through FastAPI WebSocket endpoints. Activity history is stored and filtered in PostgreSQL, with client state shaped to avoid extra re-renders.',
    technologies: ['React.js', 'Python', 'FastAPI', 'WebSockets', 'PostgreSQL'],
    link: '',
  },
  {
    id: 3,
    title: 'Shared UI Component Library',
    year: '2024–2026',
    company: 'Hitori Tech Ltd',
    category: 'Work',
    description:
      'Typed component library — forms, tables, modals, and layouts — adopted across internal apps. Shared validation and form patterns with React Hook Form cut duplicated UI code.',
    technologies: ['React.js', 'TypeScript', 'Material UI', 'Storybook', 'React Hook Form'],
    link: '',
  },
  {
    id: 4,
    title: 'Inventory, Supplier & Dispatch Platforms',
    year: '2022–2024',
    company: 'Rowth Tech',
    category: 'Work',
    description:
      'Enterprise dashboards and workflow apps for inventory, supplier management, stock, dispatch tracking, and tenders. Included role-based access, image uploads, analytics, and reporting on top of SQL-backed APIs.',
    technologies: ['React.js', 'Redux', 'React Query', 'Bootstrap', 'Material UI', 'REST API'],
    link: '',
  },
  {
    id: 5,
    title: 'AI Social Media Automation Agent',
    year: 'Personal',
    company: 'Personal project',
    category: 'Personal',
    description:
      'Content automation workflow that generates and schedules social posts with the OpenAI API and a FastAPI backend. Posts, schedules, and publishing history live in PostgreSQL.',
    technologies: ['React.js', 'Python', 'FastAPI', 'OpenAI API', 'PostgreSQL'],
    link: '',
  },
  {
    id: 6,
    title: 'Scalable Analytics Dashboard',
    year: 'Personal',
    company: 'Personal project',
    category: 'Personal',
    description:
      'SSR analytics dashboard with Next.js and GraphQL, backed by FastAPI services and SQL aggregations. Includes authentication, caching, and tuned client state.',
    technologies: ['Next.js', 'GraphQL', 'Python', 'FastAPI', 'SQL'],
    link: '',
  },
  {
    id: 7,
    title: 'Real-time Collaboration App',
    year: 'Personal',
    company: 'Personal project',
    category: 'Personal',
    description:
      'Multi-user collaboration platform with live editing and synchronization over WebSockets, plus JWT authentication and role management.',
    technologies: ['React.js', 'WebSockets', 'Node.js', 'JWT'],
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
    readTime: '6 min read',
    sections: [
      {
        heading: 'Prefer a hook over a wrapper component',
        paragraphs: [
          'Render props were a solid way to share behavior before hooks. Today, a custom hook is easier to read: the component stays in charge of the markup, and the hook returns state and actions.',
          'A live notification feed is a good example. The socket connection, the list of events, and the “mark as read” action do not belong inside the list component. A useActivityFeed hook can own that, and the list only renders what it is given.',
        ],
      },
      {
        heading: 'Patterns I still use',
        points: [
          'Custom hooks for data, filters, and subscriptions',
          'Compound components when a widget has several pieces, such as a modal with a header, body, and footer',
          'A small render prop only when the caller must control the markup and a hook would force an awkward API',
          'Context for theme, auth, and permissions — not for every piece of server data',
        ],
      },
      {
        heading: 'Keeping hooks predictable',
        paragraphs: [
          'A hook should do one job. If it fetches data, filters it, and also writes to local storage, split it. Return stable callbacks with useCallback when a child is memoized and the profiler shows extra renders.',
          'Name the return value. An object like { items, isLoading, markRead } is clearer than a tuple once the hook grows past two values.',
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'Web Performance Optimization Techniques',
    date: '28 Oct 2024',
    category: 'Performance',
    description: 'Comprehensive guide to optimizing web application performance for better user experience.',
    slug: 'web-performance-optimization',
    readTime: '7 min read',
    sections: [
      {
        heading: 'Measure before you memoize',
        paragraphs: [
          'A slow dashboard is rarely “React is slow.” It is usually a large bundle, a query that returns too many rows, or a chart that re-renders on every keystroke in a filter.',
          'I look at Web Vitals in the browser first: Largest Contentful Paint for the first useful screen, Interaction to Next Paint for filters and tabs, and Cumulative Layout Shift for charts that pop in late.',
        ],
      },
      {
        heading: 'Fixes that move the numbers',
        points: [
          'Code-split routes and heavy chart libraries with lazy loading',
          'Cache API responses and paginate tables instead of rendering thousands of rows',
          'Debounce filters so one request goes out, not one per keypress',
          'Memoize a row or a chart only after the profiler shows it re-rendering for no reason',
          'Send aggregated SQL from the API so the browser is not summing a huge list',
        ],
      },
      {
        heading: 'Real-time updates without a stutter',
        paragraphs: [
          'WebSocket messages should update the smallest piece of state possible. Replacing the entire page state on every event forces every chart to reconcile. Keep the feed in its own slice, and let the rest of the page subscribe only to what it displays.',
        ],
      },
    ],
  },
  {
    id: 5,
    title: 'Getting Started with Next.js 14',
    date: '20 Oct 2024',
    category: 'Next.js',
    description: 'Learn the latest features in Next.js 14 and how to build full-stack applications.',
    slug: 'nextjs-14-guide',
    readTime: '8 min read',
    sections: [
      {
        heading: 'What Next.js is doing for you',
        paragraphs: [
          'Next.js is useful when the first screen should be ready before the browser runs much JavaScript. An analytics dashboard with filters still needs a client, but the shell, the title, and the first report can be rendered on the server.',
          'The App Router splits the page into server and client parts. Data fetching and layout stay on the server. Charts, filters, and anything with useState stay in client components.',
        ],
      },
      {
        heading: 'A practical shape for a report page',
        points: [
          'A server layout for the nav, auth check, and page frame',
          'A client filter bar that updates the query string',
          'A server or route handler that reads those params and calls the API',
          'GraphQL or REST on the frontend, with FastAPI and SQL doing the aggregation',
        ],
      },
      {
        heading: 'Auth, caching, and what to avoid',
        paragraphs: [
          'Role-based pages should fail on the server, not after a flash of the wrong screen. Cache report queries that are expensive and identical for many users, and skip the cache when the filter set is unique.',
          'Do not move every component into the client to “make it easier.” That throws away the reason to use Next.js. Keep interactive islands small, and let the rest of the page stay simple.',
        ],
      },
    ],
  },
];

export const socialLinks = [
  {
    name: 'LinkedIn',
    icon: 'Linkedin',
    url: 'https://www.linkedin.com/in/kunalthakur306',
    ariaLabel: 'Visit LinkedIn profile',
  },
  {
    name: 'GitHub',
    icon: 'Github',
    url: 'https://github.com/kunalthakur-17',
    ariaLabel: 'Visit GitHub profile',
  },
  {
    name: 'Website',
    icon: 'Globe',
    url: 'https://kunalthakur.store',
    ariaLabel: 'Visit personal website',
  },
];
