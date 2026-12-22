// All site content lives here, so text can be edited without touching layout code.

export type Shot = { src: string; kind: 'phone' | 'tall' | 'wide' | 'type' };

export interface Work {
  id: string;
  group: 'design' | 'dev';
  initial: string;
  type: string;
  meta: string; // year · platform
  title: string;
  tagline: string;
  description: string;
  stats: { value: string; label: string }[];
  stack: string[];
  tint: string; // background tint for the image panel
  cover: Shot[];
  gallery: Shot[];
  details: string[];
}

const phone = (n: string): Shot => ({ src: `/uiux/${n}.png`, kind: 'phone' });
const tall = (n: string): Shot => ({ src: `/uiux/${n}.jpg`, kind: 'tall' });
const wide = (n: string): Shot => ({ src: `/uiux/${n}.jpg`, kind: 'wide' });
// 'type' = a clean title card for client projects whose screens are under NDA.
const card = (): Shot => ({ src: '', kind: 'type' });

export const works: Work[] = [
  {
    id: 'ios-family',
    group: 'design',
    initial: 'P',
    type: 'iOS App Family',
    meta: '2026 · iOS · Design system',
    title: 'Pictora & Co.',
    tagline: 'Four apps, one design system, truly native.',
    description:
      'Pictora, Folio, Alcove and Roomly: AI image and interior design apps redesigned from Android-style screens into a native iOS experience, each keeping its own brand.',
    stats: [
      { value: '4', label: 'apps on one system' },
      { value: '30+', label: 'screens per app' },
      { value: '2', label: 'themes, light & dark' },
    ],
    stack: ['Figma', 'iOS HIG', 'Liquid Glass', 'HTML prototype'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(155,140,255,.35), transparent 70%)',
    cover: [phone('p_home'), phone('f_home'), phone('a_home')],
    gallery: [phone('p_ob'), phone('p_home'), phone('p_set'), phone('f_home'), phone('a_home'), phone('a_tune'), phone('a_res'), phone('r_home'), phone('r_ob')],
    details: [
      'One shared token layer: system colours, an 11–34pt type scale, 16pt margins and 52pt buttons.',
      'Liquid Glass only on the floating layer (nav, tab bar, sheets); content stays solid and readable.',
      'Native patterns: grouped settings, segmented controls, sheets, empty and loading states.',
      'Delivered as clickable prototypes that run like the real product, ready for handoff.',
    ],
  },
  {
    id: 'clipshift',
    group: 'design',
    initial: 'C',
    type: 'Web App · Landing Hero',
    meta: '2026 · Web · Next.js',
    title: 'ClipShift Web',
    tagline: 'One question. One prompt. One action.',
    description:
      'The web home for an AI video app: a full-bleed hero with a single prompt field, and templates right below to show what is possible.',
    stats: [
      { value: '1', label: 'primary action' },
      { value: '6', label: 'template categories' },
      { value: '100%', label: 'responsive' },
    ],
    stack: ['Figma', 'Next.js', 'Tailwind CSS'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(215,255,79,.22), transparent 70%)',
    cover: [wide('web_clipshift')],
    gallery: [wide('web_clipshift')],
    details: ['Hero built around a single prompt input.', 'Template browsing with search and category tabs.', 'Built mobile-first in Next.js.'],
  },
  {
    id: 'sonix-artgen',
    group: 'design',
    initial: 'S',
    type: 'Web Apps · Creative Tools',
    meta: '2026 · Web · Next.js',
    title: 'Sonix & ArtGen',
    tagline: 'Dense creative tools that still feel calm.',
    description:
      'A music creation web app and a creative studio. Strict grids, quiet surfaces and one clear primary action keep prompts, lyrics and settings easy to scan.',
    stats: [
      { value: '12', label: 'column grid' },
      { value: '1', label: 'accent, main button only' },
      { value: '2', label: 'products, one language' },
    ],
    stack: ['Figma', 'Next.js', 'Design system'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(79,216,255,.25), transparent 70%)',
    cover: [wide('web_sonix')],
    gallery: [wide('web_sonix'), wide('web_artgen')],
    details: ['Headline, sub-line and one input above the fold.', 'Grouped settings with clear labels.', 'Shares its visual language with the mobile apps.'],
  },
  {
    id: 'speakflow',
    group: 'design',
    initial: 'S',
    type: 'Teleprompter App',
    meta: '2025 · Android · iOS',
    title: 'SpeakFlow',
    tagline: 'Your pocket teleprompter, over any camera app.',
    description:
      'A floating prompter that sits over any camera app, with AI script writing and speed, font and opacity controls in one compact sheet.',
    stats: [
      { value: '1', label: 'floating overlay' },
      { value: '7', label: 'store screens' },
      { value: 'AI', label: 'script writer' },
    ],
    stack: ['Figma', 'Overlay UI', 'Store assets'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(255,120,40,.32), transparent 70%)',
    cover: [tall('sf_1'), tall('sf_2')],
    gallery: [tall('sf_1'), tall('sf_2'), wide('sf_feature')],
    details: ['Drag-and-resize prompter overlay.', 'AI script writing flow.', 'Play Store screenshots and feature graphic.'],
  },
  {
    id: 'muvza',
    group: 'design',
    initial: 'M',
    type: 'Song Creation App',
    meta: '2026 · iOS · Android',
    title: 'Muvza',
    tagline: 'Turn any idea into a song.',
    description:
      'A full rebrand: new name, icon and UI. Simple and Advanced modes keep the first run easy and the depth one tap away.',
    stats: [
      { value: '2', label: 'modes, simple & advanced' },
      { value: '5', label: 'store screens' },
      { value: 'New', label: 'brand & icon' },
    ],
    stack: ['Figma', 'Branding', 'Store assets'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(64,210,180,.25), transparent 70%)',
    cover: [tall('mv_1'), tall('mv_2')],
    gallery: [tall('mv_1'), tall('mv_2'), wide('hdr_muvza')],
    details: ['New brand, icon and app UI.', 'Store screenshots and product page header.'],
  },
  {
    id: 'dotday',
    group: 'design',
    initial: 'D',
    type: 'Habit Tracker',
    meta: '2026 · Android · KMP',
    title: 'Dotday',
    tagline: 'One dot a day. Habits that stick.',
    description: 'A calm, offline-first habit tracker: a today view, streaks and a one-dot-a-day progress grid.',
    stats: [
      { value: '0', label: 'accounts needed' },
      { value: '3', label: 'core screens' },
      { value: '∞', label: 'streak days' },
    ],
    stack: ['Figma', 'Kotlin Multiplatform', 'Store assets'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(90,140,255,.3), transparent 70%)',
    cover: [tall('dd_1'), tall('dd_2')],
    gallery: [tall('dd_1'), tall('dd_2'), wide('dd_feature')],
    details: ['Light, friendly visual system.', 'Play Store screenshots and feature graphic.'],
  },
  {
    id: 'store',
    group: 'design',
    initial: 'A',
    type: 'Store Conversion Assets',
    meta: '2025–2026 · App Store · Google Play',
    title: 'Store Pages',
    tagline: 'Win the first glance.',
    description:
      'Screenshot sets, search-result art and feature graphics for several AI apps. Each frame sells one benefit in under two seconds.',
    stats: [
      { value: '8+', label: 'apps' },
      { value: '3', label: 'device sizes' },
      { value: '2s', label: 'to read a frame' },
    ],
    stack: ['Figma', 'App Store', 'Google Play'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(160,90,255,.3), transparent 70%)',
    cover: [tall('ss_clip'), tall('ss_aigen'), tall('st_p2')],
    gallery: [tall('ss_clip'), tall('ss_aigen'), tall('st_p2'), tall('st_f2'), wide('sr_pictora')],
    details: ['One bold headline per frame, with real UI as proof.', 'iPhone, iPad and Play Store sizes.'],
  },
  {
    id: '800carguru',
    group: 'dev',
    initial: '8',
    type: 'Booking Platform',
    meta: '2025 · Web · Full Stack',
    title: '800CarGuru',
    tagline: 'Car repair, booked in a minute.',
    description:
      "UAE's car repair service platform: on-site and garage appointments, instant service quotes, online payments and multi-vehicle support across all 7 Emirates.",
    stats: [
      { value: '7', label: 'Emirates covered' },
      { value: '20 min', label: 'response flow' },
      { value: 'AWS', label: 'hosted & scaled' },
    ],
    stack: ['React.js', 'Node.js', 'AWS', 'Shopify'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(60,200,110,.28), transparent 70%)',
    cover: [{ src: '/uiux/dev_800carguru.jpg', kind: 'wide' }],
    gallery: [{ src: '/uiux/dev_800carguru.jpg', kind: 'wide' }],
    details: [
      'Built the booking flow for on-site and garage appointments with service selection and live pricing.',
      'Integrated online payments and multi-vehicle profiles for repeat customers.',
      'Deployed on AWS with a Shopify-backed parts store.',
    ],
  },
  {
    id: 'learn-local',
    group: 'dev',
    initial: 'L',
    type: 'Education SaaS',
    meta: 'Aug 2024 – Present · Web · Frontend',
    title: 'Learn Local',
    tagline: 'One school platform, three dashboards.',
    description:
      'A school management platform with role-based dashboards for ambassadors, attendees and parents, a full auth flow, wallet and a resource library.',
    stats: [
      { value: '3', label: 'role-based dashboards' },
      { value: 'JWT', label: 'secure auth flow' },
      { value: 'Wallet', label: 'and resource library' },
    ],
    stack: ['React.js', 'TypeScript', 'JWT'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(140,90,255,.3), transparent 70%)',
    cover: [card()],
    gallery: [],
    details: [
      'Built separate dashboards for ambassadors, attendees and parents with role-based routing.',
      'Implemented the complete auth flow: sign-up, login, reset and protected routes.',
      'Added a wallet and a searchable resource library.',
    ],
  },
  {
    id: 'lotus-pro',
    group: 'dev',
    initial: 'L',
    type: 'E-Commerce',
    meta: 'Apr – Sep 2024 · Web · Full Stack',
    title: 'Lotus Pro',
    tagline: 'Furniture marketplace with live availability.',
    description:
      'A furniture e-commerce platform with admin, vendor and user panels, booking flows, real-time availability and vendor chat.',
    stats: [
      { value: '3', label: 'panels: admin, vendor, user' },
      { value: 'Live', label: 'availability & chat' },
      { value: 'Pay', label: 'online payments' },
    ],
    stack: ['React.js', 'Firebase', 'Payments'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(255,150,90,.28), transparent 70%)',
    cover: [card()],
    gallery: [],
    details: [
      'Built admin, vendor and customer panels on one shared component system.',
      'Real-time stock availability and vendor chat with Firebase.',
      'Booking and checkout flows with online payments.',
    ],
  },
  {
    id: 'invest-saudi',
    group: 'dev',
    initial: 'I',
    type: 'Government Website',
    meta: 'Web · Frontend',
    title: 'Invest Saudi',
    tagline: 'Ministry of Investment, rebuilt for speed.',
    description:
      'Redesigned frontend for the Ministry of Investment platform: server-side rendering, sector showcases and data-driven pages.',
    stats: [
      { value: 'SSR', label: 'fast first load' },
      { value: 'Data', label: 'driven sector pages' },
      { value: 'RTL', label: 'ready layouts' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(40,190,140,.25), transparent 70%)',
    cover: [card()],
    gallery: [],
    details: [
      'Rebuilt the frontend in Next.js with server-side rendering for speed and SEO.',
      'Sector showcase pages driven by structured data.',
      'Responsive Tailwind layouts with a consistent component library.',
    ],
  },
  {
    id: 'total-wireless',
    group: 'dev',
    initial: 'T',
    type: 'Social Commerce',
    meta: 'Sep 2024 – Jan 2025 · Web · Frontend',
    title: 'Total Wireless',
    tagline: 'Shop, share and post reels in one place.',
    description:
      'A social e-commerce platform with Facebook, Instagram and TikTok login, product sharing and reel publishing.',
    stats: [
      { value: '3', label: 'social logins' },
      { value: 'Reels', label: 'publishing flow' },
      { value: 'Share', label: 'products to socials' },
    ],
    stack: ['React.js', 'TypeScript', 'Social APIs'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(255,80,140,.25), transparent 70%)',
    cover: [card()],
    gallery: [],
    details: [
      'Integrated Facebook, Instagram and TikTok login and sharing APIs.',
      'Built the product sharing and reel publishing flows.',
      'Typed React codebase with reusable UI pieces.',
    ],
  },
  {
    id: 'fujairah',
    group: 'dev',
    initial: 'F',
    type: 'Government Platform',
    meta: '2024 · Web · Full Stack',
    title: 'Fujairah HR',
    tagline: 'Jobs and training for UAE residents.',
    description:
      'A government web platform connecting UAE residents with jobs and training courses, with UAE Pass single sign-on and national employment APIs.',
    stats: [
      { value: 'UAE', label: 'Pass single sign-on' },
      { value: '3', label: 'government APIs' },
      { value: 'A11y', label: 'accessible & responsive' },
    ],
    stack: ['Angular', 'Node.js', 'TypeScript', 'MongoDB'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(255,190,90,.22), transparent 70%)',
    cover: [card()],
    gallery: [],
    details: [
      'Built a government web platform for Fujairah Human Resources to connect UAE residents with jobs and training courses.',
      'Integrated UAE Pass single sign-on, the Nafis employment system and Saadati financial support APIs.',
      'Delivered a fast, accessible, mobile-responsive app with Angular, Node.js, TypeScript and MongoDB.',
    ],
  },
  {
    id: 'halal-table',
    group: 'dev',
    initial: 'H',
    type: 'Restaurant SaaS',
    meta: 'Jan 2025 – Present · Web · Full Stack',
    title: 'Halal Table',
    tagline: 'Admin and vendor panels for UK halal restaurants.',
    description:
      'A restaurant management system for UK halal-certified restaurants: approvals, reviews, payments, support tickets, time slots and dynamic menus.',
    stats: [
      { value: '2', label: 'panels, admin & vendor' },
      { value: 'Live', label: 'Firebase chat & push' },
      { value: 'JWT', label: 'secure auth' },
    ],
    stack: ['React.js', 'TypeScript', 'Material UI', 'Firebase'],
    tint: 'radial-gradient(80% 70% at 70% 40%, rgba(215,255,79,.18), transparent 70%)',
    cover: [card()],
    gallery: [],
    details: [
      'Built dual Admin and Vendor panels covering onboarding, approval pipelines and full operations.',
      'Implemented JWT authentication, Firebase real-time chat, push notifications and dynamic menus.',
      'Modular React architecture with React Hook Form and Material UI.',
    ],
  },
];

export interface DevProject {
  title: string;
  role: string;
  period: string;
  summary: string;
  stack: string[];
}

export const devProjects: DevProject[] = [
  { title: 'StarBazaar', role: 'Frontend Developer', period: '2024', summary: 'Celebrity fan marketplace for personalised shoutouts and brand promotions with secure payments.', stack: ['Angular', 'Payments'] },
  { title: 'Hyper Index', role: 'Frontend Developer', period: '—', summary: 'Credit-based SaaS for distributors, resellers and clients to manage digital tools and assign credits.', stack: ['React.js', 'TypeScript', 'Tailwind CSS'] },
  { title: 'SP-Venture-Club', role: 'Frontend Developer', period: '—', summary: 'Platform connecting startups and investors; designed and built the complete frontend UI/UX.', stack: ['Next.js', 'Tailwind CSS'] },
  { title: 'UMS', role: 'Frontend Developer', period: '—', summary: 'University management system with super admin, organization and student portals.', stack: ['React.js', 'TypeScript'] },
  { title: 'Custom WordPress E-Commerce', role: 'WordPress Developer', period: '—', summary: 'Custom theme with WooCommerce, ACF and Elementor Pro, tuned for speed and SEO.', stack: ['WordPress', 'WooCommerce', 'PHP'] },
];

export const services = [
  {
    no: '01',
    title: 'UI/UX Design',
    text: 'Native-feeling mobile apps, web app heroes and landing pages. Design systems, light and dark themes, and every state designed.',
    meta: 'Figma · Prototyping · Design systems · iOS HIG',
  },
  {
    no: '02',
    title: 'Frontend',
    text: 'Pixel-accurate, responsive interfaces in React and Next.js, with motion that feels calm, not busy.',
    meta: 'React · Next.js · Angular · Tailwind · GSAP',
  },
  {
    no: '03',
    title: 'Backend & Launch',
    text: 'APIs, auth, payments and real-time features, then CI/CD and deployment so the product actually ships.',
    meta: 'Node.js · NestJS · PostgreSQL · Firebase · AWS',
  },
];

export const marquee = ['Figma', 'React', 'Next.js', 'UI/UX', 'Node.js', 'NestJS', 'TypeScript', 'Design Systems', 'Tailwind', 'iOS Design', 'Angular', 'Prototyping'];

export type Skill = { name: string; logo: string; mono?: boolean };
const sk = (name: string, logo: string, mono = false): Skill => ({ name, logo: `/logos/${logo}.svg`, mono });

export const skillRows: Skill[][] = [
  [sk('Figma', 'figma'), sk('Framer', 'framer'), sk('Sketch', 'sketch'), sk('iOS (HIG)', 'apple', true), sk('Android', 'android'), sk('Material Design', 'materialdesign'), sk('MUI', 'mui'), sk('Tailwind CSS', 'tailwindcss'), sk('GSAP', 'greensock'), sk('Shopify', 'shopify'), sk('WordPress', 'wordpress')],
  [sk('React', 'react'), sk('Next.js', 'nextdotjs', true), sk('Angular', 'angular', true), sk('TypeScript', 'typescript'), sk('JavaScript', 'javascript'), sk('Redux', 'redux'), sk('Node.js', 'nodedotjs'), sk('NestJS', 'nestjs'), sk('GraphQL', 'graphql'), sk('PostgreSQL', 'postgresql'), sk('MongoDB', 'mongodb'), sk('Firebase', 'firebase'), sk('Stripe', 'stripe'), sk('Docker', 'docker'), sk('GitHub Actions', 'githubactions'), sk('Git', 'git'), sk('Vercel', 'vercel', true)],
];

export const process = [
  { step: '01', title: 'Understand', text: 'Goal, audience and the one action that matters. Audit what exists before drawing anything.' },
  { step: '02', title: 'Design', text: 'Flows, grid and type scale first, then every screen and state: loading, empty, error, success.' },
  { step: '03', title: 'Build', text: 'Clean React / Next.js on the front, Node.js or NestJS behind it, wired to real data.' },
  { step: '04', title: 'Launch', text: 'Store screenshots, landing page, CI/CD and a clean handoff, so it ships and stays easy to grow.' },
];

export const faqs = [
  { q: 'Are you a designer or a developer?', a: 'Both. I design in Figma and as working prototypes, then build the product with React, Next.js and Node.js. That keeps designs realistic and handoff simple.' },
  { q: 'What do you design?', a: 'Mobile apps (iOS and Android), web app screens, landing pages and App Store / Google Play assets, usually as a full design system with light and dark themes.' },
  { q: 'Can you take a product from idea to launch?', a: 'Yes. Flows and UI, frontend and backend, then store assets and deployment.' },
  { q: 'Which time zones do you work in?', a: 'I work remotely from Pakistan and overlap well with Dubai (GST) and European (CET/EET) hours.' },
  { q: 'Are you open to full-time roles?', a: 'Yes. I am open to full-time remote roles and to contract work.' },
];
