export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  description: string;
}

export const portfolioData = {
  name: 'Ankit Vishwakarma',
  title: ' Full-Stack Developer | AI Enthusiast | Open-Source Contributor',
  tagline: 'Building beautiful, performant, and intelligent web experiences.',
  location: 'Mumbai, India',
  email: 'ankvish1102@gmail.com',
  github: 'https://github.com/ankvish-hub',
  linkedin: 'https://linkedin.com/in/alexchen',
  website: 'https://ankitvishwakarma-github-io-oh6o.vercel.app/',
  avatar: 'https://avatars.githubusercontent.com/u/110187168?v=4',

  about: `I'm a passionate BCA graduate and aspiring Full-Stack Developer based in Mumbai, Maharashtra. I enjoy building modern, responsive web applications and exploring AI-powered solutions. I work with technologies like React, Next.js, JavaScript, TypeScript, Tailwind CSS, and Python.

Currently, I'm focused on strengthening my development skills through hands-on projects and learning modern technologies. I enjoy solving problems, creating clean and user-friendly interfaces, and turning ideas into functional web applications.

When I'm not coding, I enjoy exploring new technologies, experimenting with AI tools, working on personal projects, and continuously improving my development skills.`,

  strengths: [
  'Full-stack web development with React, Next.js, and JavaScript',
  'Building responsive and user-friendly interfaces',
  'Problem-solving and logical thinking',
  'Learning new technologies and adapting quickly',
  'AI integration and prompt engineering',
  'REST API integration and backend development with Python',
  'Clean and maintainable code',
  'Attention to detail in UI/UX implementation',
],
  skills: [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Redux', 'Web Components', 'Vite'],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Python',  'MongoDB', 'REST APIs', 'AWS', 'Serverless'],
    },
    {
      category: 'AI & ML',
      items: ['OpenAI API', 'LangChain', 'Vector Databases', 'RAG', 'Prompt Engineering', 'LLM Fine-tuning', 'Hugging Face', 'TensorFlow', 'PyTorch'],
    },
    {
      category: 'DevOps & Tools',
      items: ['Git', 'CI/CD', 'Docker', 'Kubernetes',  'Vercel', 'GitHub Actions', 'Monitoring'],
    },
  ],

  experience: [
    
  ],

  education: [
  {
    degree: 'Bachelor of Computer Application (BCA)',
    school: 'Yashwantrao Chavan Maharashtra Open University',
    period: '2021 — 2024',
    description: 'BCA graduate with a strong foundation in web development and modern technologies. CGPA: 6.81/10.',
  },
  {
    degree: 'Higher Secondary Certificate (12th) — Commerce',
    school: 'IDUBS Junior College, Bhandup',
    period: '2020 — 2021',
    description: 'Commerce stream with Information Technology and Mathematics. Percentage: 74.61%.',
  },
],

  projects: [
    {
      id: 'ai-chat-platform',
      title: 'AI Chat Platform',
      description: 'Enterprise-grade AI chat platform with multi-model support, RAG, and real-time streaming.',
      longDescription: `A comprehensive AI chat platform built for enterprises. Features include:

• Multi-model support (GPT-4, Claude, Gemini)
• Retrieval-Augmented Generation (RAG) for document Q&A
• Real-time streaming responses
• Conversation branching and history
• Team collaboration features
• Custom model fine-tuning interface
• Usage analytics and cost tracking
• SOC 2 compliant infrastructure

Built with a focus on performance, achieving sub-100ms time-to-first-token and handling 10K+ concurrent users.`,
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&q=80',
      techStack: ['Next.js', 'TypeScript', 'OpenAI', 'LangChain', 'PostgreSQL', 'Redis', 'Tailwind CSS'],
      githubUrl: 'https://github.com/akvish',
      liveUrl: 'https://aichat.example.com',
      featured: true,
    },
    {
      id: 'design-system',
      title: 'Nebula Design System',
      description: 'Comprehensive design system with 50+ components, theming, and accessibility built-in.',
      longDescription: `A production-ready design system powering multiple products across the organization.

• 50+ accessible React components
• Dark/light theme support with CSS variables
• Full TypeScript support with generics
• Comprehensive Storybook documentation
• Automated visual regression testing
• Tree-shakeable architecture
• Figma plugin for design handoff

Achieved 99.5% test coverage and reduced UI development time by 40% across teams.`,
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop&q=80',
      techStack: ['React', 'TypeScript', 'Storybook', 'Radix UI', 'Tailwind CSS', 'Vitest'],
      githubUrl: 'https://github.com/alexchen/nebula-ds',
      liveUrl: 'https://nebula-ds.example.com',
      featured: true,
    },
    {
      id: 'realtime-dashboard',
      title: 'Real-Time Analytics Dashboard',
      description: 'Real-time data visualization dashboard with WebSocket streaming and interactive charts.',
      longDescription: `A high-performance analytics dashboard with real-time data streaming capabilities.

• WebSocket-based real-time updates
• Interactive D3.js and Recharts visualizations
• Customizable widget grid layout
• Data export in multiple formats
• Alert and notification system
• Role-based access control
• Mobile-responsive design`,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&q=80',
      techStack: ['React', 'D3.js', 'WebSocket', 'Node.js', 'PostgreSQL', 'Redis'],
      githubUrl: 'https://github.com/alexchen/realtime-dashboard',
      liveUrl: 'https://dashboard.example.com',
      featured: false,
    },
    {
      id: 'cli-toolkit',
      title: 'DevFlow CLI Toolkit',
      description: 'Monorepo management CLI with AI-powered code generation and workflow automation.',
      longDescription: `A powerful CLI toolkit for modern development workflows.

• AI-powered code generation from natural language
• Monorepo-aware build orchestration
• Automated dependency management
• Custom plugin system
• GitHub Actions integration
• Interactive project scaffolding`,
      image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=600&h=400&fit=crop&q=80',
      techStack: ['Node.js', 'TypeScript', 'Commander.js', 'OpenAI', 'GitHub API'],
      githubUrl: 'https://github.com/alexchen/devflow',
      liveUrl: 'https://www.npmjs.com/package/devflow',
      featured: false,
    },
  ],
};

export const aiResponses: Record<string, string> = {
  'who are you': `I'm **Ankit Vishwakarma**, a BCA graduate and aspiring Full-Stack Developer based in Mumbai, Maharashtra. I enjoy building modern web applications and AI-powered projects. I work with technologies like React, Next.js, JavaScript, TypeScript, Tailwind CSS, and Python. I'm continuously learning and improving my skills through hands-on projects.

I'm passionate about crafting beautiful, performant web experiences and pushing the boundaries of what's possible with AI on the web.`,

  'tell me about your projects': `I've worked on several exciting projects:

**🔹 AI Chat Platform** — Enterprise-grade AI chat with multi-model support and RAG, handling 10K+ concurrent users.

**🔹 Nebula Design System** — 50+ accessible components used across multiple products, reducing UI development time by 40%.

**🔹 Real-Time Analytics Dashboard** — WebSocket-powered dashboard with interactive D3.js visualizations.

**🔹 DevFlow CLI Toolkit** — AI-powered CLI for monorepo management and code generation.

You can explore all projects by opening the **Projects** app from the dock!`,

  'what technologies do you know': `I work with a wide range of technologies:

**Frontend:** React, Next.js, TypeScript, Tailwind CSS, Framer Motion, Redux, React Query

**Backend:** Node.js, Python, PostgreSQL, MongoDB, Redis, GraphQL, REST APIs

**AI & ML:** OpenAI API, LangChain, Vector Databases, RAG, Prompt Engineering, LLM Fine-tuning

**DevOps:** Docker, Kubernetes, AWS, Vercel, CI/CD, Terraform

I'm always learning and staying up-to-date with the latest tools and best practices!`,

  'show your resume': `You can view my resume by opening the **Resume** app from the dock. There you'll find:

• My complete work experience
• Educational background
• Technical skills breakdown
• Downloadable PDF version

Just click the Resume icon in the dock or search for it with **Ctrl+K**!`,

  'why should i hire you': `Great question! Here's why I'd be a strong addition to your team:

1. **Proven Experience** — 8+ years building at scale, from startups to enterprise
2. **Full-Stack Expertise** — I can architect entire systems, not just pieces
3. **AI-Native Mindset** — I build with AI as a core capability, not an afterthought
4. **Design Sensibility** — I care deeply about UX and pixel-perfect implementation
5. **Leadership** — Experienced mentor who elevates team performance
6. **Results-Oriented** — I ship fast, measure impact, and iterate

I'm not just looking for any job — I'm looking for a team where I can make a real impact and grow together.`,

  'what are your strengths': `My key strengths include:

• **Full-stack development** with React, Node.js, and TypeScript
• **AI/ML integration** and prompt engineering
• **System architecture** and scalable design patterns
• **Pixel-perfect UI** implementation with smooth animations
• **Performance optimization** — I obsess over web vitals
• **Mentoring and technical leadership** — I love growing teams
• **Open-source contribution** and community building
• **Cross-functional collaboration** — I speak product, design, and engineering

I believe my combination of technical depth, design sensibility, and AI expertise makes me uniquely valuable.`,

  'how can i contact you': `You can reach me through several channels:

📧 **Email:** ankvish1102@gmail.com
💼 **LinkedIn:** linkedin.com/in/ankit-vishwakarma-77ab89235
🐙 **GitHub:** github.com/ankvish-Hub

You can also use the **Contact** app (Mail icon in the dock) to send me a message directly from this portfolio!

I typically respond within 24 hours. Looking forward to hearing from you!`,

  'hello': `Hello! 👋 I'm Ankit's AI assistant. I'm here to help you learn more about Ankit's skills, experience, and projects.

Feel free to ask me things like:
• "Tell me about your projects"
• "What technologies do you know?"
• "Why should I hire you?"
• "Show your resume"

How can I help you today?`,

  'hi': `Hi there! 👋 I'm Ankit's AI assistant. How can I help you explore his portfolio today? Feel free to ask about his skills, projects, experience, or how to get in touch!`,

  'help': `I can help you learn about Ankit! Try asking:

• **"Who are you?"** — Learn about Ankit's background
• **"Tell me about your projects"** — Explore featured work
• **"What technologies do you know?"** — See tech stack
• **"Show your resume"** — Get resume details
• **"Why should I hire you?"** — Ankit's value proposition
• **"How can I contact you?"** — Get in touch

Or try the **Contact** app to send a direct message!`,

  'education': `Ankit's education:

🎓 **Bachelor of Computer Application (BCA)** — Yashwantrao Chavan Maharashtra Open University (2021-2024)
   CGPA: 6.81 / 10

📚 **12th — Commerce** — IDUBS Junior College, Bandhup
   Percentage: 74.61%
   Subjects: Information Technology (IT) & Mathematics

His strong academic foundation combined with practical experience makes him a well-rounded engineer.`,

'why is there a gap in your resume': `After completing my **BCA in 2024**, I took some time to prepare for **competitive entrance exams for higher studies**. My goal was to pursue a Master's degree from a reputed college, so I dedicated time to preparing for the entrance exams and exploring higher-education opportunities.

Although I wasn't able to secure admission to the college I was targeting, the experience helped me develop discipline, consistency, and a stronger learning mindset.

I'm now focused on building my career in **Full-Stack Development**, strengthening my technical skills through hands-on projects, and looking for opportunities where I can learn, contribute, and grow as a developer.`,

};

export function findBestResponse(query: string): string {
  const q = query.toLowerCase().trim();

  // Direct match
  if (aiResponses[q]) return aiResponses[q];

  // Fuzzy match
  for (const [key, value] of Object.entries(aiResponses)) {
    if (q.includes(key) || key.includes(q)) return value;
  }

  // Keyword-based matching
  if (q.includes('project') || q.includes('work') || q.includes('portfolio')) return aiResponses['tell me about your projects'];
  if (q.includes('skill') || q.includes('tech') || q.includes('know') || q.includes('stack')) return aiResponses['what technologies do you know'];
  if (q.includes('hire') || q.includes('why') || q.includes('value')) return aiResponses['why should i hire you'];
  if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('message')) return aiResponses['how can i contact you'];
  if (q.includes('resume') || q.includes('cv')) return aiResponses['show your resume'];
  if (q.includes('strength') || q.includes('good at')) return aiResponses['what are your strengths'];
  if (q.includes('education') || q.includes('school') || q.includes('degree') || q.includes('study')) return aiResponses['education'];
  if (q.includes('experience') || q.includes('job') || q.includes('career') || q.includes('work history')) return aiResponses['experience'];

  return `I'm not sure I understand that question. Try asking me about Ankit's **skills**, **projects**, **experience**, or **how to get in touch**. You can also type "help" to see what I can do!`;
}
