// Only real, named projects already present in the codebase/images.
// No invented metrics, clients or results.
export const PROJECTS = [
  {
    slug: 'padhaixpress',
    title: 'PadhaiXpress',
    category: 'E-commerce / Student Platform',
    tags: ['E-commerce', 'Web App'],
    description:
      'An online platform for students with product listings, cart and checkout, built as a full-stack web application with payment integration.',
    detail:
      'PadhaiXpress combines a storefront with student-focused services. The build covers the React frontend, backend APIs, database-backed catalogue and Razorpay payment flow, deployed for real orders.',
    points: [
      'Product catalogue with cart and checkout flow',
      'Razorpay online payment integration',
      'Admin-managed pricing and order handling',
      'Mobile-first storefront for student customers',
    ],
    technologies: ['React', 'Node.js', 'Express', 'Razorpay', 'Hosting'],
    image: '/images/padhaixpress.jpg',
    site: 'https://padhaixpress.in',
  },
  {
    slug: 'innovience',
    title: 'Innovience',
    category: 'Educational Platform',
    tags: ['Platform', 'Web App'],
    description:
      'An internship and learning platform helping students build industry-ready skills through programs and hackathons.',
    detail:
      'Innovience is an educational platform with program listings and student-facing pages, built with a modern React stack, Supabase-backed data and payment integration.',
    points: [
      'Program and internship listings for students',
      'Supabase-backed data with REST APIs',
      'Authentication and session management',
      'Responsive React component library',
    ],
    technologies: ['React', 'Supabase', 'REST APIs', 'Payment integration'],
    image: '/images/innovience.jpg',
    site: 'https://innovience.in',
  },
  {
    slug: 'rapidstack',
    title: 'RapidStack',
    category: 'Business Website',
    tags: ['Website'],
    description:
      'Our own agency website — the one you are looking at — with animated canvas scenes, service pages and a quote-request flow.',
    detail:
      "RapidStack's own site is built with React and Vite: a procedural canvas garden hero, crowd intro, holo card, service and training pages, and a contact flow that emails quote requests to the team.",
    points: [
      'Procedural Canvas 2D garden hero scene',
      'Dark and light themes with CSS variables',
      'Quote builder and contact form with email delivery',
      'Mobile-first, reduced-motion friendly',
    ],
    technologies: ['React', 'Vite', 'Canvas 2D', 'Node.js', 'Vercel'],
    image: '/images/image.png',
    site: 'https://rapidstack.vercel.app',
  },
];
