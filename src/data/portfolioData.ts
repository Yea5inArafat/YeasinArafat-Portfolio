export type TabId = 'about' | 'resume' | 'project';

export type ContactIconType =
  | 'mail'
  | 'github'
  | 'codeforces'
  | 'linkedin'
  | 'discord'
  | 'telegram'
  | 'twitter'
  | 'facebook'
  | 'instagram'
  | 'globe';

export interface SidebarContactItem {
  id: string;
  title: string;
  value: string;
  link: string;
  icon: ContactIconType;
  copyable?: boolean;
  highlight?: boolean;
}

export interface DoingItem {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'wrench' | 'server' | 'pen';
}

export interface SkillItem {
  name: string;
  percentage: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
}

export const PROFILE = {
  name: 'Md Yeasin Arafat',
  title:
    'Computer Science Student | Competitive Programmer | Aspiring Software Developer',
  shortRole: 'CS Student & Competitive Programmer',
  location: 'Dinajpur, Bangladesh',
  avatarUrl: '/assets/aistudio/YeasinArafat_5bf2bdb9.png',
  blogUrl: 'https://yea5inarafat.blogspot.com',
  githubUsername: 'Yea5inArafat',
  githubUrl: 'https://github.com/Yea5inArafat',
  linkedinUrl: 'https://linkedin.com/in/Yea5inArafat',
  bioParagraphs: [
    "I'm a Computer Science enthusiast passionate about problem solving, Data Structures & Algorithms, competitive programming, and software development.",
    'I enjoy learning new technologies, exploring efficient solutions, and turning complex problems into simple and understandable ones.',
    "Currently, I'm strengthening my skills in C++, Java, DSA, and software development while building projects and continuously improving my technical knowledge.",
  ],
  university: {
    name: 'Hajee Mohammad Danesh Science and Technology University (HSTU)',
    url: 'https://hstu.ac.bd/',
    department: 'Department of Computer Science & Engineering (CSE)',
    departmentUrl: 'https://hstu.ac.bd/cse/dept_cse',
    batch: "CSE'21 Batch (HSTU'24)",
  },
} as const;

export const SIDEBAR_CONTACTS: SidebarContactItem[] = [
  {
    id: 'facebook',
    title: 'Facebook',
    value: 'Yea5inArafat',
    link: 'https://facebook.com/Yea5inArafat',
    icon: 'facebook',
  },
  {
    id: 'instagram',
    title: 'Instagram',
    value: 'Yea5inArafat',
    link: 'https://instagram.com/Yea5inArafat',
    icon: 'instagram',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    value: 'Yea5inArafat',
    link: 'https://linkedin.com/in/Yea5inArafat',
    icon: 'linkedin',
  },
  {
    id: 'x',
    title: 'X (Twitter)',
    value: 'Yea5inArafat',
    link: 'https://x.com/Yea5inArafat',
    icon: 'twitter',
  },
  {
    id: 'telegram',
    title: 'Telegram',
    value: '@Yea5inArafat',
    link: 'https://t.me/Yea5inArafat',
    icon: 'telegram',
    copyable: true,
  },
  {
    id: 'discord',
    title: 'Discord',
    value: 'Yea5inArafat',
    link: 'https://discord.com/users/Yea5inArafat',
    icon: 'discord',
    copyable: true,
  },
  {
    id: 'github',
    title: 'GitHub',
    value: 'Yea5inArafat',
    link: 'https://github.com/Yea5inArafat',
    icon: 'github',
    copyable: true,
  },
  {
    id: 'codeforces',
    title: 'Codeforces',
    value: 'Yea5inArafat',
    link: 'https://codeforces.com/profile/Yea5inArafat',
    icon: 'codeforces',
    copyable: true,
  },
  {
    id: 'email',
    title: 'Email',
    value: 'yea5inar4fat@gmail.com',
    link: 'mailto:yea5inar4fat@gmail.com',
    icon: 'mail',
    copyable: true,
  },
  {
    id: 'blog',
    title: 'Personal Blog',
    value: 'yea5inarafat.blogspot.com',
    link: 'https://yea5inarafat.blogspot.com',
    icon: 'globe',
    highlight: true,
  },
];

export const WHAT_IM_DOING: DoingItem[] = [
  {
    id: 'competitive-programming',
    title: 'Competitive Programming & Problem Solving',
    description:
      'Actively practicing algorithmic challenges in C++, optimizing time & space complexities, and participating in online judge contests.',
    icon: 'code',
  },
  {
    id: 'dsa-core',
    title: 'Data Structures & Algorithms Implementation',
    description:
      'Comprehensive implementation of tree structures, graphs, heaps, dynamic programming, sorting, and search algorithms from the ground up.',
    icon: 'wrench',
  },
  {
    id: 'software-development',
    title: 'C++ & Java Software Development',
    description:
      'Developing robust object-oriented systems, campus utility platforms, and foundational desktop & backend software.',
    icon: 'server',
  },
  {
    id: 'academic-projects',
    title: 'Academic Systems & Research',
    description:
      'Designing real-world software solutions, exploring UI/UX, GPS mapping logic, and modern software paradigms.',
    icon: 'pen',
  },
];

export const LEARNING_FOCUS: string[] = [
  'Computer Networking',
  'Cyber Security',
  'System Design and Architecture',
  'Software Development',
  'Database Management',
  'Java Ecosystem',
  'Data Structures & Algorithms',
  'Competitive Programming',
];

export const SKILLS: SkillItem[] = [
  {name: 'C', percentage: 90},
  {name: 'C++', percentage: 90},
  {name: 'Java', percentage: 70},
  {name: 'JavaScript', percentage: 65},
  {name: 'Data Structures & Algorithms', percentage: 80},
  {name: 'Object-Oriented Programming (OOP)', percentage: 90},
];

export const LANGUAGE_COLORS: Record<string, string> = {
  'C++': '#f34b7d',
  C: '#555555',
  Java: '#b07219',
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Kotlin: '#A97BFF',
};

export const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1488174843,
    name: 'HSTU-Smart-CGPA-Calculator',
    description:
      'A comprehensive Java-based academic performance and CGPA calculator for HSTU students. Features MyInfo result import (HTML/MHT), semester-wise SGPA, overall CGPA calculation, target CGPA planning, what-if grade simulation, student profiles, and academic performance analytics.',
    html_url: 'https://github.com/Yea5inArafat/HSTU-Smart-CGPA-Calculator',
    homepage: 'https://mycg-hstu.vercel.app/',
    stargazers_count: 0,
    forks_count: 0,
    language: 'HTML',
    topics: [],
    updated_at: '2026-12-08T16:38:50Z',
  },
];
