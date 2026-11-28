// ─────────────────────────────────────────────────────────────
//  PORTFOLIO DATA — edit this file to update your site.
//  To add a new application, copy a block inside `projects`
//  and fill in name, description, tech and links.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Ali Mroueh',
  role: 'Full-Stack Developer',
  tagline:
    'I craft robust web & mobile experiences — from multi-vendor e-commerce apps on the App Store and Google Play to enterprise platforms for education.',
  location: 'Lebanon',
  phone: '+961 70 946 851',
  email: 'mroueh_ali@outlook.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/AliMroueh', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ali-mroueh-jan2023', icon: 'linkedin' },
    { label: 'Email', url: 'mailto:mroueh_ali@outlook.com', icon: 'mail' },
  ],
}

export const about = {
  heading: 'About Me',
  paragraphs: [
    "I'm a full-stack developer with four years of experience in software development. I've worked with diverse teams to build and deploy web and mobile applications — including City Shop, a multi-vendor e-commerce app published on the App Store and Google Play, and a freelance application tailored for store and delivery management.",
    'I enjoy owning products end-to-end: designing databases, building APIs, and shipping polished front-ends that real people use every day.',
  ],
  stats: [
    { value: '4+', label: 'Years of experience' },
    { value: '2', label: 'Apps on stores' },
    { value: '5+', label: 'Certifications' },
  ],
}

export const skills = [
  {
    category: 'Languages',
    items: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'PHP'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'React Native', 'React Native CLI'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    category: 'Tools & Methods',
    items: ['Git', 'GitHub', 'Docker', 'Figma', 'Agile', 'Jira', 'ClickUp'],
  },
]

export const experience = [
  {
    role: 'Remote Full-Stack Developer',
    company: 'ESA Business School',
    period: 'Nov 2023 — Present',
    points: [
      'Build robust web applications using Next.js, PostgreSQL, and MySQL.',
      'Contributed to the EXED app, helping program managers access student information, certificates, and academic progress.',
      'Developed Open Door — a platform similar to Skeda (Microsoft) — alongside several other applications for the school’s programs.',
      'Design and implement databases and integrate multiple applications through APIs.',
    ],
  },
  {
    role: 'SIS Application Developer',
    company: 'ESA Business School',
    period: 'Mar 2023 — Present',
    points: [
      'Built a Student Information System (SIS) with Next.js and PostgreSQL, integrated with four other applications via APIs.',
      'Designed the database for teachers, students, courses, schedules, majors, and other university data.',
      'Collaborated with developers, designers, and project managers to deliver milestones on time.',
    ],
  },
]

// ─────────────────────────────────────────────────────────────
//  PROJECTS / APP LINKS
//  Add your applications here. Each entry:
//  {
//    name: 'App name',
//    description: 'What it does…',
//    tech: ['React', 'Node.js'],
//    links: [{ label: 'Live Demo', url: 'https://…' }, …],
//    featured: true | false   (optional)
//  }
// ─────────────────────────────────────────────────────────────
export const projects = [
  {
    name: 'City Shop',
    description:
      'Multi-vendor e-commerce mobile app built with React Native CLI and published on the App Store and Google Play. Back-end built with Node.js and PostgreSQL, containerized with Docker.',
    tech: ['React Native', 'Node.js', 'PostgreSQL', 'Docker'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/cityshop/id6753914446', icon: 'apple' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.cityshop.myapp', icon: 'play' },
    ],
    featured: true,
  },
  {
    name: 'Student Information System',
    description:
      'University SIS built with Next.js and PostgreSQL — covering teachers, students, courses, schedules and majors — integrated with four other applications via APIs.',
    tech: ['Next.js', 'PostgreSQL', 'REST APIs'],
    links: [
      { label: 'Visit App', url: 'https://esasis.esa.edu.lb/user/login', icon: 'external' },
    ],
  },
  {
    name: 'Open Door',
    description:
      'Room & resource booking platform similar to Skedda (Microsoft), developed for ESA Business School’s programs.',
    tech: ['Next.js', 'PostgreSQL'],
    links: [
      { label: 'Visit App', url: 'https://opendoor.esa.edu.lb/login', icon: 'external' },
    ],
  },
  {
    name: 'HRIS',
    description:
      'Human Resources Information System for ESA Business School — part of the school’s integrated application ecosystem.',
    tech: ['Next.js', 'PostgreSQL'],
    links: [
      { label: 'Visit App', url: 'https://hris.esa.edu.lb/', icon: 'external' },
    ],
  },
  {
    name: 'EXED Platform',
    description:
      'Internal platform for ESA Business School that helps program managers access student information, certificates, and academic progress.',
    tech: ['Next.js', 'PostgreSQL', 'MySQL'],
    links: [],
  },
  // ↓ Add your next application here — just copy the block above.
  // {
  //   name: 'My Next App',
  //   description: '…',
  //   tech: ['…'],
  //   links: [{ label: 'Live', url: 'https://…', icon: 'external' }],
  // },
]

export const education = [
  {
    degree: 'Licence Technique (L.T.), Programming',
    school: 'Al-Amal Institution of Technology',
    location: 'Lebanon',
    period: '2020 — 2021',
  },
  {
    degree: 'Diplôme de Technicien Supérieur (T.S.), Systems and Networks',
    school: 'Al-Amal Institution of Technology',
    location: 'Lebanon',
    period: '2018 — 2020',
  },
]

export const certifications = [
  { name: 'CCNA Routing & Switching: Introduction to Networks', issuer: 'Cisco', period: '2018 — 2019' },
  { name: 'Foundation of Computer Science', issuer: 'SE Factory', period: '2021 — 2022' },
  { name: 'Full-Stack Developer (HTML5, CSS3, JS, PHP, MySQL, MERN)', issuer: 'ESA Business School', period: '2022 — 2023' },
  { name: 'Full-Stack Developer (HTML5, CSS3, JS, PHP, MySQL, MERN)', issuer: 'ESIEE-IT France', period: '2022 — 2023' },
  { name: 'Global Mentorship Initiative (GMI) Program', issuer: 'GMI', period: '2023' },
]

export const languages = [
  { name: 'Arabic', level: 'Native', pct: 100 },
  { name: 'English', level: 'Proficient', pct: 85 },
  { name: 'French', level: 'Basic', pct: 35 },
]
