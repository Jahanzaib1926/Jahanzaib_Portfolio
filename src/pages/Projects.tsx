import { useState } from 'react';
import { ExternalLink, Github, X, Calendar, User, ArrowRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  details: string;
  duration?: string;
  role?: string;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: 'Halal Table',
    description: 'UK-based restaurant management system for Halal-certified restaurants with dual Admin and Vendor panels.',
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&q=80',
    tech: ['React.js', 'React Hook Form', 'Material UI', 'JWT', 'Firebase', 'TypeScript'],
    liveUrl: '#',
    githubUrl: '#',
    duration: 'Jan 2025 – July 2025',
    role: 'Developer',
    details: 'Developed and maintained a robust restaurant management system specifically designed for UK-based Halal-certified restaurants. Built dual panels for Admin and Vendors with comprehensive features. Admin Panel: Oversee restaurant approvals, handle reviews, manage payments, and manage Help Center support tickets. Vendor Panel: Manage restaurant profiles, define opening and closing time slots, and create dynamic menus and cuisines with seamless CRUD functionality. Implemented JWT authentication for secure user access, integrated Firebase for real-time chat and push notifications. Built modular architecture with optimized code structure under features/admin and features/vendor for better maintainability and clear separation of concerns. Ensured responsive UI and consistent state management with scalable performance.',
  },
  {
    id: 2,
    title: 'Learn Local',
    description: 'Comprehensive school management platform enabling seamless interaction between ambassadors, attendees, and parents.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
    tech: ['React.js', 'TypeScript', 'JWT', 'React Hooks'],
    liveUrl: '#',
    githubUrl: '#',
    duration: 'August 2024 - Present',
    role: 'Front-End Developer',
    details: 'Developed a comprehensive school management platform with multiple modules including profiles, family details, experiences, wallet, and resource library. Implemented scalable architecture using React.js and TypeScript. Integrated JWT authentication with complete auth flow (login, signup, OTP verification, password reset) for secure user sessions. Designed dynamic role-based dashboards for Ambassador and Attendee panels, featuring modular navigation, reusable components, and custom hooks for shared logic. Focused on performance optimization through lazy loading, code splitting, and custom React hooks for API interactions. Delivered a responsive, accessible, and maintainable frontend aligned with modern UX standards.',
  },
  {
    id: 3,
    title: 'Lotus Pro',
    description: 'Modern E-commerce platform for furniture sales with Admin, Vendor, and User panels, plus dedicated mobile app.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    tech: ['React.js', 'Firebase', 'Payment Gateways', 'TypeScript'],
    liveUrl: '#',
    githubUrl: '#',
    duration: 'April 2024 - September 2024',
    role: 'Front-End Developer',
    details: 'Built a modern E-commerce platform for furniture sales with Admin, Vendor, and User panels, along with a dedicated user-side mobile app for seamless shopping experiences. Designed and implemented dynamic booking and pricing flows, integrated secure payment gateways, and enhanced usability through real-time availability checks and product comparisons. Developed an intuitive Admin Panel for managing products, vendors, orders, inventory, and reports, with full content and settings control. Designed a dedicated Vendor Dashboard to manage listings, orders, and shipping, featuring real-time customer communication via Firebase chat.',
  },
  {
    id: 4,
    title: 'UMS - University Management System',
    description: 'Comprehensive University Management App with role-based system for Super Admin, Organization, and Student portal.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
    tech: ['React.js', 'TypeScript', 'Date-fns', 'Styled Components'],
    liveUrl: '#',
    githubUrl: '#',
    details: 'Developed a comprehensive University Management App in React.js with TypeScript. It\'s a role-based system with three main roles: Super Admin, Organization (University), and Eportal (Student Side). Super Admin: Responsible for adding organizations, assigning admins to each organization and managing their permissions, and assigning roles to different users. Admin: Can announce Admissions in different programs, announce different programs, announce merit list and calculate students eligibility for programs, and assign tasks and assignments to students. Eportal (Student side): Students can submit their assignments and take lectures, see their attendance and tasks assigned to them. Teachers can also check their HR system on it.',
  },
  {
    id: 5,
    title: 'Hyper Index',
    description: 'Credit-based SaaS platform designed for distributors, resellers, and clients to manage digital tools and assign credits.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    tech: ['React.js', 'TypeScript', 'Tailwind CSS'],
    liveUrl: '#',
    githubUrl: '#',
    details: 'Hyper Index is a credit-based SaaS platform designed for distributors, resellers, and clients. It manages digital tools, assigns credits, and tracks usage in an organized way. It\'s a role-based system with multiple panels. Super Admin: Create and manage distributors, assign credits and control their distribution, manage categories, tools, authors, and global settings, track transactions and tool usage requests. Distributor Panel: Receive credits from Super Admin, create and manage resellers under them, assign credits to resellers and clients, monitor clients\' tool usage and transactions. Client Panel: Browse and purchase credits, access and use available tools, submit assignments, projects, or assessments depending on the tool, view tool usage history and balance credits.',
  },
  {
    id: 6,
    title: 'SP-Venture-Club',
    description: 'Platform connecting startups and investors through a structured, user-friendly, and professional website.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    tech: ['Next.js', 'Tailwind CSS'],
    liveUrl: '#',
    githubUrl: '#',
    details: 'SP-Venture Club is a platform designed to connect startups and investors through a structured, user-friendly, and professional website. The platform offers startup profiles, investor discovery, marketplace services, deal flow management, and pitch submissions. Designed and developed the complete frontend UI/UX of the platform using Tailwind CSS. The design focused on being professional, minimalist, and responsive. The new interface provides intuitive navigation, trust-building visuals, and a smooth user experience across all pages including Startup Discovery, Investor Profiles, Marketplace, Events, and Blog sections.',
  },
  {
    id: 7,
    title: 'Invest Saudi',
    description: 'Official investment platform under the Ministry of Investment - Performance-driven platform with server-side rendering.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    liveUrl: '#',
    githubUrl: '#',
    details: 'Developed and redesigned the frontend of Invest Saudi, the official investment platform under the Ministry of Investment, using Next.js for performance-driven server-side rendering and Tailwind CSS for rapid, scalable UI development. Built a responsive, mobile-first interface optimized for cross-browser compatibility and accessibility, ensuring a smooth user experience across desktop, tablet, and mobile devices. Implemented dynamic routing, reusable UI components, and modular layouts in Next.js to ensure the platform is scalable and easy to maintain. Designed interactive sections like hero banners, investment sector showcases, resource hubs, and news insights, maintaining consistency with Invest Saudi\'s branding and Vision 2030 identity. Optimized frontend performance through image optimization, lazy loading, and code-splitting to reduce load times and enhance SEO rankings. Integrated real-time data-driven pages displaying investment opportunities, market trends, and sector insights. Delivered a professional and business-focused design system to build trust with international investors while maintaining a modern, minimalist aesthetic.',
  },
  {
    id: 8,
    title: 'Custom WordPress E-Commerce',
    description: 'Custom WordPress theme with WooCommerce integration, Elementor Pro, and advanced product management features.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    tech: ['WordPress', 'WooCommerce', 'Elementor Pro', 'PHP', 'ACF', 'Custom Post Types'],
    liveUrl: '#',
    githubUrl: '#',
    details: 'Developed a custom WordPress theme with full WooCommerce integration for a client\'s e-commerce needs. Implemented custom post types for products, integrated Advanced Custom Fields (ACF) for flexible content management, and used Elementor Pro for drag-and-drop page building. Created dynamic product pages with custom pricing options, inventory management, and seamless checkout flow. Optimized performance through caching, image optimization, and database queries. Implemented security hardening measures and SEO optimization for better search engine rankings. Added custom API integrations for third-party services and payment gateways.',
  },
  {
    id: 9,
    title: 'Task Management API',
    description: 'RESTful API backend with NestJS, PostgreSQL, JWT authentication, and role-based access control.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80',
    tech: ['NestJS', 'PostgreSQL', 'JWT', 'TypeScript', 'RESTful API', 'Role-Based Access'],
    liveUrl: '#',
    githubUrl: '#',
    details: 'Built a robust RESTful API backend using NestJS framework with PostgreSQL database. Implemented JWT-based authentication system with refresh tokens, role-based access control (RBAC) for different user permissions, and secure password hashing. Developed comprehensive CRUD operations for task management, user management, and team collaboration features. Integrated database migrations, query optimization, and caching strategies for improved performance. Implemented webhooks for real-time notifications and third-party integrations. Created comprehensive API documentation and error handling mechanisms.',
  },
  {
    id: 10,
    title: 'Real-Time Chat Application',
    description: 'Real-time messaging application with Firebase, React, and push notifications for seamless communication.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80',
    tech: ['React.js', 'Firebase', 'Firebase Auth', 'Push Notifications', 'TypeScript'],
    liveUrl: '#',
    githubUrl: '#',
    details: 'Developed a real-time chat application using React.js and Firebase for instant messaging capabilities. Implemented Firebase Authentication for secure user login and registration. Built real-time message synchronization using Firebase Realtime Database, ensuring messages appear instantly across all connected clients. Integrated push notifications to alert users of new messages even when the app is closed. Created user presence indicators, typing indicators, and message read receipts. Implemented file sharing capabilities and emoji support for enhanced user experience. Designed responsive UI that works seamlessly across desktop and mobile devices.',
  },
  {
    id: 11,
    title: 'AI-Powered Content Generator',
    description: 'Next-generation content creation platform leveraging OpenAI API for automated blog posts, social media content, and marketing copy.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    tech: ['Next.js', 'OpenAI API', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
    liveUrl: '#',
    githubUrl: '#',
    duration: 'March 2024 - June 2024',
    role: 'Full-Stack Developer',
    details: 'Built an AI-powered content generation platform that helps marketers and content creators produce high-quality content at scale. Integrated OpenAI GPT-4 API for intelligent content generation with customizable tone, style, and length. Implemented user-friendly templates for blog posts, social media captions, product descriptions, and email campaigns. Created a credit-based system for API usage tracking and billing. Built a comprehensive dashboard with content history, favorites, and export functionality. Implemented real-time content preview and editing capabilities. Designed responsive UI with dark mode support and optimized for performance with server-side rendering and caching strategies.',
  },
  {
    id: 12,
    title: 'Blockchain Voting System',
    description: 'Decentralized voting platform built on Ethereum blockchain ensuring transparency, security, and immutability.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
    tech: ['React.js', 'Solidity', 'Web3.js', 'Ethereum', 'TypeScript', 'MetaMask'],
    liveUrl: '#',
    githubUrl: '#',
    duration: 'October 2023 - December 2023',
    role: 'Blockchain Developer',
    details: 'Developed a secure and transparent blockchain-based voting system using Ethereum smart contracts. Implemented Solidity smart contracts for vote casting, tallying, and result verification. Built React frontend with Web3.js integration for seamless MetaMask wallet connectivity. Ensured voter anonymity while maintaining vote integrity through cryptographic verification. Created admin panel for election management, candidate registration, and real-time result visualization. Implemented gas optimization techniques to reduce transaction costs. Designed intuitive UI with real-time vote count updates and comprehensive election analytics dashboard.',
  },
  {
    id: 13,
    title: 'Microservices E-Commerce Platform',
    description: 'Scalable microservices architecture for high-traffic e-commerce with separate services for products, orders, payments, and inventory.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    tech: ['Node.js', 'Express', 'Docker', 'Kubernetes', 'MongoDB', 'Redis', 'RabbitMQ'],
    liveUrl: '#',
    githubUrl: '#',
    duration: 'January 2024 - May 2024',
    role: 'Backend Developer',
    details: 'Architected and developed a microservices-based e-commerce platform capable of handling millions of transactions. Designed independent services for product catalog, order management, payment processing, inventory tracking, and user authentication. Implemented service-to-service communication using RabbitMQ message broker for asynchronous processing. Used Docker for containerization and Kubernetes for orchestration and auto-scaling. Integrated Redis for caching frequently accessed data and session management. Implemented API gateway for request routing and rate limiting. Built comprehensive monitoring and logging system using ELK stack. Ensured high availability and fault tolerance with circuit breakers and retry mechanisms.',
  },
  {
    id: 14,
    title: 'Healthcare Telemedicine Platform',
    description: 'Comprehensive telemedicine solution connecting patients with healthcare providers through video consultations and digital prescriptions.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&q=80',
    tech: ['React.js', 'Node.js', 'WebRTC', 'Socket.io', 'MongoDB', 'Stripe', 'TypeScript'],
    liveUrl: '#',
    githubUrl: '#',
    duration: 'June 2024 - September 2024',
    role: 'Full-Stack Developer',
    details: 'Developed a HIPAA-compliant telemedicine platform enabling secure video consultations between patients and healthcare providers. Implemented WebRTC for high-quality video calls with screen sharing capabilities. Built real-time chat functionality using Socket.io for patient-provider communication. Created appointment scheduling system with calendar integration and automated reminders. Integrated Stripe for secure payment processing and subscription management. Developed digital prescription system with e-signature capabilities. Implemented patient portal with medical history, prescription records, and lab results. Built admin dashboard for provider management and analytics. Ensured HIPAA compliance with end-to-end encryption and secure data storage.',
  },
  {
    id: 15,
    title: 'Social Media Analytics Dashboard',
    description: 'Advanced analytics platform providing insights into social media performance across multiple platforms with real-time data visualization.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    tech: ['React.js', 'D3.js', 'Chart.js', 'Python', 'FastAPI', 'PostgreSQL', 'Redis'],
    liveUrl: '#',
    githubUrl: '#',
    duration: 'February 2024 - April 2024',
    role: 'Full-Stack Developer',
    details: 'Built a comprehensive social media analytics dashboard aggregating data from Twitter, Instagram, Facebook, and LinkedIn. Developed Python backend with FastAPI for data collection and processing using official social media APIs. Created interactive data visualizations using D3.js and Chart.js for engagement metrics, follower growth, content performance, and audience demographics. Implemented real-time data updates using WebSocket connections. Built custom report generation with PDF export functionality. Created alert system for significant metric changes. Designed responsive dashboard with customizable widgets and drag-and-drop layout. Integrated machine learning models for trend prediction and content recommendations.',
  },
  {
    id: 16,
    title: 'IoT Smart Home Dashboard',
    description: 'Centralized control system for smart home devices with automation, scheduling, and energy monitoring capabilities.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    tech: ['React.js', 'Node.js', 'MQTT', 'WebSocket', 'MongoDB', 'Raspberry Pi', 'TypeScript'],
    liveUrl: '#',
    githubUrl: '#',
    duration: 'July 2023 - October 2023',
    role: 'Full-Stack Developer',
    details: 'Developed a comprehensive IoT dashboard for managing smart home devices including lights, thermostats, security cameras, and sensors. Implemented MQTT protocol for efficient device communication and real-time data streaming. Built WebSocket server for instant updates to the dashboard when device states change. Created automation engine allowing users to set up rules and schedules for device control. Developed energy monitoring system tracking power consumption and providing cost analysis. Built mobile-responsive web interface with offline capability using service workers. Implemented secure device pairing and authentication. Created voice control integration with Google Assistant and Amazon Alexa. Designed intuitive UI with room-based device organization and 3D floor plan visualization.',
  },
  {
    id: 17,
    title: 'Cryptocurrency Trading Bot',
    description: 'Automated trading bot with machine learning algorithms for cryptocurrency market analysis and automated trading strategies.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
    tech: ['Python', 'TensorFlow', 'Binance API', 'Pandas', 'NumPy', 'FastAPI', 'React.js'],
    liveUrl: '#',
    githubUrl: '#',
    duration: 'November 2023 - February 2024',
    role: 'ML Engineer & Developer',
    details: 'Developed an intelligent cryptocurrency trading bot using machine learning for market prediction and automated trading. Built LSTM neural network models using TensorFlow for price prediction and trend analysis. Integrated with Binance API for real-time market data and order execution. Implemented multiple trading strategies including momentum, mean reversion, and arbitrage. Created risk management system with stop-loss, take-profit, and position sizing algorithms. Built comprehensive backtesting framework to evaluate strategy performance. Developed React dashboard for monitoring bot performance, trade history, and portfolio analytics. Implemented paper trading mode for strategy testing without real funds. Created alert system for significant market movements and trading opportunities.',
  },
  {
    id: 18,
    title: 'Fitness Tracking Mobile App',
    description: 'Cross-platform fitness app with workout tracking, nutrition logging, progress analytics, and social features.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    tech: ['React Native', 'Firebase', 'Redux', 'Chart.js', 'TypeScript', 'Expo'],
    liveUrl: '#',
    githubUrl: '#',
    duration: 'August 2023 - November 2023',
    role: 'Mobile Developer',
    details: 'Developed a comprehensive fitness tracking mobile application using React Native and Expo. Built workout logging system with exercise library, custom routines, and progress tracking. Implemented nutrition tracking with barcode scanning and meal logging. Created comprehensive analytics dashboard with charts showing weight trends, workout frequency, and calorie intake/expenditure. Integrated social features allowing users to share achievements, follow friends, and participate in challenges. Built offline-first architecture with local data synchronization. Implemented push notifications for workout reminders and achievement celebrations. Created personalized workout recommendations based on user goals and fitness level. Designed intuitive UI with smooth animations and gesture-based navigation.',
  },
];

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 pt-24 pb-16 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={`bg-orb-${i}`}
            className="absolute rounded-full blur-3xl opacity-10"
            style={{
              width: `${200 + Math.random() * 200}px`,
              height: `${200 + Math.random() * 200}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 3 === 0 
                ? 'radial-gradient(circle, rgba(20, 184, 166, 0.6), transparent)'
                : i % 3 === 1
                ? 'radial-gradient(circle, rgba(59, 130, 246, 0.6), transparent)'
                : 'radial-gradient(circle, rgba(139, 92, 246, 0.6), transparent)',
              animation: `floatSlow ${30 + Math.random() * 20}s infinite ease-in-out`,
              animationDelay: `${i * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4 relative">
            <span className="text-teal-600 dark:text-teal-400 text-sm font-semibold uppercase tracking-wider relative z-10">
              Portfolio
            </span>
            <div className="absolute inset-0 bg-teal-500/20 blur-xl -z-10"></div>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 bg-gradient-to-r from-gray-900 via-teal-600 to-gray-900 dark:from-white dark:via-teal-400 dark:to-white bg-clip-text text-transparent animate-fade-in">
            My Projects
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            A collection of my recent work showcasing various technologies and innovative solutions
          </p>
          <div className="mt-8 flex items-center justify-center gap-2">
            <div className="h-1 w-16 bg-gradient-to-r from-transparent via-teal-500 to-transparent"></div>
            <div className="h-1 w-2 bg-teal-500 rounded-full"></div>
            <div className="h-1 w-16 bg-gradient-to-r from-transparent via-teal-500 to-transparent"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50 hover:border-teal-500/50 dark:hover:border-teal-400/50 transition-all duration-500 cursor-pointer transform hover:scale-[1.03] hover:shadow-2xl hover:shadow-teal-500/20 dark:hover:shadow-teal-400/20 shadow-xl animate-slide-up relative"
              onClick={() => setSelectedProject(project)}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 via-blue-500/0 to-purple-500/0 group-hover:from-teal-500/5 group-hover:via-blue-500/5 group-hover:to-purple-500/5 transition-all duration-500 pointer-events-none z-10"></div>
              
              {/* Shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
              </div>

              <div className="relative h-56 overflow-hidden bg-gradient-to-br from-teal-500/10 via-blue-500/10 to-purple-500/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                  <span className="text-white font-semibold text-lg flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    View Details
                    <ArrowRight size={20} className="transform group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-[-10px] group-hover:translate-y-0">
                  <div className="bg-gradient-to-r from-teal-600 to-teal-500 text-white px-4 py-2 rounded-full text-xs font-semibold shadow-xl backdrop-blur-sm border border-teal-400/30">
                    {project.tech.length} Technologies
                  </div>
                </div>
                {/* Badge for featured projects */}
                {index < 3 && (
                  <div className="absolute top-4 left-4">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
                      ⭐ Featured
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 relative z-10">
                <div className="mb-3">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  {project.duration && (
                    <div className="flex items-center gap-2 text-sm text-teal-600 dark:text-teal-400 mb-2">
                      <Calendar size={14} className="animate-pulse" />
                      <span className="font-medium">{project.duration}</span>
                    </div>
                  )}
                  {project.role && (
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-3">
                      <User size={14} />
                      <span>{project.role}</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gradient-to-r from-teal-100 to-teal-50 dark:from-teal-900/50 dark:to-teal-800/30 text-teal-700 dark:text-teal-300 text-xs font-medium rounded-full border border-teal-200 dark:border-teal-700 hover:scale-110 transition-transform duration-200"
                      style={{ animationDelay: `${techIndex * 0.1}s` }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs font-medium rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                      +{project.tech.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-blue-500/10 to-purple-500/10 animate-pulse"></div>
          
          <div
            className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all animate-fade-in border border-gray-200/50 dark:border-gray-700/50 relative z-10"
            onClick={e => e.stopPropagation()}
          >
            {/* Gradient border effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-teal-500/20 via-blue-500/20 to-purple-500/20 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10 blur-xl"></div>
            
            <div className="relative h-72 lg:h-96 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/30 via-blue-500/30 to-purple-500/30"></div>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              
              {/* Animated particles */}
              <div className="absolute inset-0">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={`particle-${i}`}
                    className="absolute w-1 h-1 bg-white rounded-full opacity-60"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animation: `float ${3 + Math.random() * 2}s infinite ease-in-out`,
                      animationDelay: `${Math.random() * 2}s`,
                    }}
                  />
                ))}
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-3 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-full hover:bg-white dark:hover:bg-gray-700 transition-all hover:scale-110 hover:rotate-90 shadow-xl z-10 border border-gray-200/50 dark:border-gray-700/50"
                aria-label="Close"
              >
                <X size={24} className="text-gray-900 dark:text-white" />
              </button>
              
              <div className="absolute bottom-6 left-6 right-6">
                <h2 className="text-3xl lg:text-5xl font-bold text-white mb-3 drop-shadow-2xl bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                  {selectedProject.title}
                </h2>
                <div className="flex flex-wrap gap-4">
                  {selectedProject.duration && (
                    <div className="flex items-center gap-2 text-white/95 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      <Calendar size={16} />
                      <span className="text-sm font-medium">{selectedProject.duration}</span>
                    </div>
                  )}
                  {selectedProject.role && (
                    <div className="flex items-center gap-2 text-white/95 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      <User size={16} />
                      <span className="text-sm font-medium">{selectedProject.role}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 lg:p-10 relative">
              {/* Decorative gradient line */}
              <div className="absolute top-0 left-10 right-10 h-1 bg-gradient-to-r from-transparent via-teal-500 to-transparent opacity-50"></div>
              
              <div className="flex flex-wrap gap-2 mb-6 mt-4">
                {selectedProject.tech.map((tech, index) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-gradient-to-r from-teal-100 to-teal-50 dark:from-teal-900/50 dark:to-teal-800/30 text-teal-700 dark:text-teal-300 text-sm font-medium rounded-lg border border-teal-200 dark:border-teal-700 hover:scale-105 hover:shadow-lg transition-all duration-200 cursor-default"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="prose prose-gray dark:prose-invert max-w-none mb-8">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base lg:text-lg whitespace-pre-line">
                  {selectedProject.details}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    className="group flex items-center space-x-2 px-8 py-3.5 bg-gradient-to-r from-teal-600 via-teal-500 to-teal-600 hover:from-teal-700 hover:via-teal-600 hover:to-teal-700 text-white rounded-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-2xl hover:shadow-teal-500/50 font-medium relative overflow-hidden"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></span>
                    <ExternalLink size={20} className="relative z-10" />
                    <span className="relative z-10">Live Demo</span>
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    className="group flex items-center space-x-2 px-8 py-3.5 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-xl font-medium border border-gray-300 dark:border-gray-600"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={20} />
                    <span>View Code</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
