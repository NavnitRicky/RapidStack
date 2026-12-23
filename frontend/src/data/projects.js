// Only real, named projects already present in the codebase/images.
// No invented metrics, clients or results.
export const PROJECTS = [
  {
    slug: 'padhaixpress',
    title: 'PadhaiXpress',
    category: 'E-commerce / Student Platform',
    description:
      'An online platform for students with product listings, cart and checkout, built as a full-stack web application with payment integration.',
    detail:
      'PadhaiXpress combines a storefront with student-focused services. The build covers the React frontend, backend APIs, database-backed catalogue and Razorpay payment flow, deployed for real orders.',
    technologies: ['React', 'Node.js', 'Express', 'Razorpay', 'Hosting'],
    image: '/images/padhaixpress.jpg',
    site: 'https://padhaixpress.in',
  },
  {
    slug: 'innovience',
    title: 'Innovience',
    category: 'Educational Platform',
    description:
      'An internship and learning platform helping students build industry-ready skills through programs and hackathons.',
    detail:
      'Innovience is an educational platform with program listings and student-facing pages, built with a modern React stack, Supabase-backed data and payment integration.',
    technologies: ['React', 'Supabase', 'REST APIs', 'Payment integration'],
    image: '/images/innovience.jpg',
    site: 'https://innovience.in',
  },
];
