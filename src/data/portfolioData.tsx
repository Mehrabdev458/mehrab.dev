import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaGithub, FaMobileAlt, FaCode, FaPaintBrush, FaRedo,
  FaCheckCircle, FaCloudSun, FaShoppingCart, FaCar, FaChartPie,
  FaLinkedin, FaEnvelope
} from 'react-icons/fa';
import { SiTailwindcss, SiTypescript, SiFramer } from 'react-icons/si';

export const navigationLinks = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Services', href: '#services', id: 'services' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Testimonials', href: '#testimonials', id: 'testimonials' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export const skillsData = [
  { name: 'React.js', percentage: 90, icon: FaReact, color: 'text-cyan-400', barColor: 'bg-cyan-400' },
  { name: 'JavaScript (ES6+)', percentage: 85, icon: FaJs, color: 'text-yellow-400', barColor: 'bg-yellow-400' },
  { name: 'Tailwind CSS', percentage: 90, icon: SiTailwindcss, color: 'text-sky-400', barColor: 'bg-sky-400' },
  { name: 'HTML5', percentage: 95, icon: FaHtml5, color: 'text-orange-500', barColor: 'bg-orange-500' },
  { name: 'CSS3', percentage: 88, icon: FaCss3Alt, color: 'text-blue-500', barColor: 'bg-blue-500' },
  { name: 'Responsive Design', percentage: 95, icon: FaMobileAlt, color: 'text-purple-400', barColor: 'bg-purple-400' },
  { name: 'GitHub & Git', percentage: 80, icon: FaGithub, color: 'text-gray-400', barColor: 'bg-gray-400' },
  { name: 'TypeScript', percentage: 75, icon: SiTypescript, color: 'text-blue-400', barColor: 'bg-blue-400' },
  { name: 'Booststrap', percentage: 75, icon: SiFramer, color: 'text-pink-500', barColor: 'bg-pink-500' }
];

export const servicesData = [
  {
    icon: FaPaintBrush,
    title: 'Frontend Website Design',
    description: 'Creating stunning, modern, and pixel-perfect UI designs that grab user attention and build strong brand identity. Focus on typography, layout, and visual hierarchy.',
    gradient: 'from-blue-500 to-indigo-600'
  },
  {
    icon: FaReact,
    title: 'React Web Apps',
    description: 'Building fast, scalable, and dynamic single-page applications (SPAs) with React.js. Implementing state management, API integrations, and reusable components.',
    gradient: 'from-cyan-400 to-blue-500'
  },
  {
    icon: FaMobileAlt,
    title: 'Responsive Landing Pages',
    description: 'Developing mobile-first, ultra-responsive landing pages that adapt perfectly to all screen sizes. Optimized for speed, SEO, and high conversion rates.',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: FaRedo,
    title: 'UI/UX Redesign',
    description: 'Revamping outdated websites with modern design trends, improving usability, and enhancing the overall user experience. Breathing new life into old interfaces.',
    gradient: 'from-orange-400 to-red-500'
  }
];

export const experiencesData = [
  {
    id: 1,
    title: 'Self-Taught Developer',
    subtitle: 'My Journey',
    date: '2023 - Present',
    description: 'Started my web development journey out of pure passion. Spent countless hours reading documentation, taking courses, and building real-world projects to hone my frontend skills.',
    tags: ['Self-Learning', 'Dedication', 'Problem Solving']
  },
  {
    id: 2,
    title: 'Building Real Projects',
    subtitle: 'Practical Application',
    date: 'Continuous',
    description: 'Developed and deployed multiple personal projects ranging from simple utilities to complex web applications. Mastered version control with Git and GitHub, deployment with Netlify/Vercel, and project organization.',
    tags: ['React', 'API Integration', 'Portfolio', 'Git']
  },
  {
    id: 3,
    title: 'Continuous Improvement',
    subtitle: 'Looking Ahead',
    date: 'Future Goal',
    description: 'Constantly learning new technologies and best practices. Currently expanding knowledge into Full Stack development (Node.js, Express, MongoDB) to build end-to-end applications and solve larger problems.',
    tags: ['MERN Stack', 'Node.js', 'Next.js', 'Database']
  }
];

export const projectsData = [
  {
    id: 1,
    title: 'Todo App',
    description: 'A premium task management app with category filtering, drag-and-drop ordering, local storage persistence, and gorgeous animations. Highly intuitive and clutter-free.',
    image: 'https://plus.unsplash.com/premium_photo-1681487867978-1b83ce2625c5?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tags: ['React', 'Tailwind CSS', 'local Storage'],
    liveLink: 'https://taskapp-xi-six.vercel.app/',
    githubLink: 'https://github.com/Mehrabdev458',
    icon: FaCheckCircle
  },
  {
    id: 2,
    title: 'Vehicle Website',
    description: 'Real-time vehicle application utilizing  API. Features , detailed brand details, automatic compare, and dynamic backgrounds based on conditions.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600',
    tags: ['React', 'API Integration', 'Tailwind CSS'],
    liveLink: 'https://vehicles-olive.vercel.app',
    githubLink: 'https://github.com/Mehrabdev458',
    icon: FaCloudSun
  },
  {
    id: 3,
    title: 'webanalytic',
    description: 'A modern, high-conversion wordscounter . Includes local storage.',
    image: 'https://images.unsplash.com/photo-1592431913823-7af6b323da9b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29yZHN8ZW58MHx8MHx8fDA%3D',
    tags: ['React', 'Context API', 'Tailwind CSS'],
    liveLink: 'https://webanalytic-eight.vercel.app',
    githubLink: 'https://github.com/Mehrabdev458',
    icon: FaShoppingCart
  },
  {
    id: 4,
    title: 'reactcounter',
    description: 'Counter to exceed the limit change its background.',
    image: 'https://images.unsplash.com/photo-1621440318464-72633426377b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y291bnR8ZW58MHx8MHx8fDA%3D',
    tags: ['javascript', 'booststrap'],
    liveLink: 'https://mehrabdev458.github.io/counterbg/',
    githubLink: 'https://github.com/Mehrabdev458',
    icon: FaCar
  },
  {
    id: 5,
    title: 'typing-speed ',
    description: 'A comprehensive management dashboard to analyze the typing speed.',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tags: ['javaScript', 'css'],
    liveLink: 'https://mehrabdev458.github.io/typing-speed/',
    githubLink: 'https://github.com/Mehrabdev458',
    icon: FaChartPie
  },
  {
    id: 6,
    title: 'Portfolio Website',
    description: 'The exact portfolio website you are viewing! Built to showcase my frontend skills, featuring complex animations, theme switching, interactive backgrounds, and modern design.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=600',
    tags: ['React', 'Tailwind CSS', 'Framer Motion'],
    liveLink: '#',
    githubLink: 'https://github.com/Mehrabdev458',
    icon: FaCode
  }
];
export const testimonialsData = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Startup Founder',
    text: 'Mehrab built our landing page from scratch. The design was modern, animations were smooth, and our conversion rate increased by 40%. His attention to detail in UI/UX is truly premium.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 2,
    name: 'David Smith',
    role: 'Agency Director',
    text: 'Working with Mehrab was a breeze. He took our rough wireframes and turned them into a stunning, responsive React web application. Clean code, professional, and delivered on time.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 3,
    name: 'Ayesha Khan',
    role: 'E-commerce Owner',
    text: 'Our old website was slow and ugly. Mehrab did a complete UI redesign, optimizing the code for React. The site now loads instantly, works beautifully on mobile, and looks incredible.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150'
  }
];



export const contactData = {
  email: 'mahijutt@gmail.com', // placeholder or specific
  phone: '+92 3224061301', // placeholder
  location: 'Pakistan',
  socials: [
    { name: 'GitHub', icon: FaGithub, url: 'https://github.com/Mehrabdev458' },
    { name: 'LinkedIn', icon: FaLinkedin, url: 'https://pk.linkedin.com/in/mehrab-zafar-2a0234395' },
    { name: 'Email', icon: FaEnvelope, url: 'mahijutt@gmail.com' }
  ]
};
