export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
  contextLabel?: string;
}

export interface TechGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  score: string;
  location: string;
}

export interface ExperienceItem {
  organization: string;
  role: string;
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'SANTOSH BADIGER',
  fullName: 'Santosh S. Badiger',
  eyebrow: 'INFORMATION SCIENCE ENGINEER · INDIA',
  location: 'Karnataka, India',
  email: 'santu814freedom@gmail.com',
  emailHref: 'mailto:santu814freedom@gmail.com',
  githubUrl: 'https://github.com/santu1000',
  linkedinUrl: 'https://www.linkedin.com/in/santosh-badiger-805317371/',
  resumePath: './resume.pdf',
  availability: 'Open to software & AI engineering opportunities',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_CONTENT = {
  heading: 'A little about what I do.',
  paragraphs: [
    "I'm Santosh Badiger, an Information Science and Engineering graduate who enjoys building technology that makes a difference.",
    'My work revolves around Python, AI integrations, backend development and full-stack applications. I like exploring new technologies, solving engineering challenges and transforming ideas into working products.',
    'From developing an accessibility-focused communication system to building AI-powered tools and Android applications, I enjoy working across different layers of software development.',
    'I believe good technology should not only work well but also solve meaningful problems and offer a thoughtful user experience.',
  ],
  facts: [
    { label: 'Degree', value: 'B.E. Information Science and Engineering' },
    { label: 'University', value: 'VTU, 2026' },
    { label: 'Academic Score', value: 'CGPA: 7.8' },
    { label: 'Location', value: 'Based in Karnataka, India' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'namma-kelsa',
    number: '01',
    title: 'NAMMA-KELSA',
    category: 'Android / Social Impact',
    shortDescription:
      'An Android labor marketplace connecting homeowners directly with daily-wage workers such as painters, tilers and gardeners.',
    fullDescription:
      'Namma-Kelsa bridges the local discovery gap between homeowners and skilled daily-wage workers. Built with a clean, low-friction mobile workflow, it enables workers to showcase their craft and real-time availability while homeowners can filter by skill, inspect proximity within a 2 km radius, and initiate one-tap calls directly.',
    features: [
      'Worker profiles with photos, skills and daily rates.',
      'Three-photo work gallery.',
      'Real-time availability updates.',
      'Skill-based and distance-based search.',
      'One-tap calling.',
    ],
    technologies: [
      'Android',
      'Kotlin',
      'Firebase Firestore',
      'Firebase Storage',
      'Location-based Search',
    ],
    githubUrl: 'https://github.com/santu1000/NammaKelsaApp',
    contextLabel: 'Mobile Marketplace · Real-time Firestore',
  },
  {
    id: 'youtube-ai-chatbot',
    number: '02',
    title: 'YOUTUBE AI CHATBOT',
    category: 'Artificial Intelligence / Automation',
    shortDescription:
      'An AI-powered YouTube Live chatbot that responds to viewer questions using the Gemini API.',
    fullDescription:
      'Designed for live streams with active audiences, this automated assistant monitors YouTube Live chat in real time via the YouTube Data API v3. When viewers trigger !ai commands, the service generates concise, context-aware answers through the Gemini API while Firebase manages authentication, bot configuration, and low-latency state.',
    features: [
      '!ai command-based interaction.',
      'YouTube Data API v3 integration.',
      'Real-time live chat monitoring.',
      'Intelligent automated responses.',
      'Firebase authentication and configuration.',
    ],
    technologies: [
      'Python',
      'JavaScript',
      'Gemini API',
      'YouTube Data API v3',
      'Firebase',
      'REST APIs',
    ],
    contextLabel: 'Real-Time Stream Automation',
  },
  {
    id: 'morsewave',
    number: '03',
    title: 'MORSEWAVE',
    category: 'Computer Vision / Accessibility',
    shortDescription:
      'An accessibility-focused communication system that converts eye blinks and sound inputs into Morse code text.',
    fullDescription:
      'MorseWave empowers hands-free communication through multimodal input. Using OpenCV and MediaPipe facial landmark tracking, it computes Eye Aspect Ratio (EAR) metrics in real time to distinguish deliberate short blinks (dots) from long blinks (dashes), complemented by audio signal classification to output readable Morse code text.',
    features: [
      'Real-time eye-blink detection.',
      'Facial landmark tracking.',
      'Eye Aspect Ratio (EAR) technique.',
      'Short and long signal interpretation.',
      'Morse code text generation.',
    ],
    technologies: [
      'Python',
      'OpenCV',
      'MediaPipe',
      'Machine Learning',
      'Audio Signal Processing',
    ],
    githubUrl: 'https://github.com/santu1000/Morse-Code-Via-Eye-Blink-And-Sound-Detection',
    contextLabel: 'Assistive Vision & Audio ML',
  },
  {
    id: 'cricket-match-prediction',
    number: '04',
    title: 'CRICKET MATCH PREDICTION',
    category: 'Data Science / Machine Learning',
    shortDescription:
      'A cricket match prediction model developed during Python Development training at ShadowFox.',
    fullDescription:
      'An end-to-end predictive modeling pipeline built in Python to forecast cricket match outcomes from historical match statistics. Covers data cleaning, domain-driven feature engineering, supervised model training, and comparative evaluation with clear analytical visualizations.',
    features: [
      'Data preprocessing.',
      'Feature engineering.',
      'Model development.',
      'Evaluation and visualization.',
    ],
    technologies: ['Python', 'Machine Learning', 'Data Analysis'],
    githubUrl: 'https://github.com/santu1000/ShadowFox',
    contextLabel: 'ShadowFox Python Training',
  },
  {
    id: 'ecommerce-application',
    number: '05',
    title: 'E-COMMERCE APPLICATION',
    category: 'Full-stack Development',
    shortDescription:
      'A full-stack shopping application with authentication, product browsing, cart management, order tracking and cash-on-delivery functionality.',
    fullDescription:
      'Built during full-stack web engineering training with Corizo Edutech, this commerce platform delivers a complete end-to-end shopping workflow—from user authentication and responsive catalog browsing to persistent cart management, order tracking, and cash-on-delivery checkout.',
    features: [
      'User authentication and session management.',
      'Structured product catalog browsing and filtering.',
      'Persistent cart state and quantity controls.',
      'End-to-end order tracking.',
      'Cash-on-delivery (COD) checkout workflow.',
    ],
    technologies: ['React.js', 'Node.js', 'REST APIs', 'JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/santu1000/E-commerce-app/tree/main/ecommerce-project',
    contextLabel: 'Full-Stack Web Platform',
  },
];

export const ADDITIONAL_REPO = {
  title: 'Library Management System',
  description: 'Structured catalog, member record tracking, and circulation workflow repository.',
  githubUrl: 'https://github.com/santu1000/Library-Management-system',
};

export const TECH_STACK: TechGroup[] = [
  { category: 'Programming', items: ['Python', 'JavaScript', 'SQL'] },
  { category: 'Frontend', items: ['React.js', 'HTML5', 'CSS3'] },
  { category: 'Backend', items: ['Node.js', 'REST APIs'] },
  { category: 'AI and Integrations', items: ['Gemini API', 'YouTube Data API v3'] },
  { category: 'Database', items: ['Firebase Firestore', 'Firebase Storage'] },
  { category: 'Mobile', items: ['Android Development', 'Kotlin'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Antigravity', 'Claude'] },
  { category: 'Fundamentals', items: ['OOP', 'DSA', 'DevOps', 'Cloud Computing', 'Linux'] },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Visvesvaraya Technological University',
    degree: 'Bachelor of Engineering – Information Science and Engineering',
    period: 'November 2022 – August 2026',
    score: 'CGPA: 7.8',
    location: 'Karnataka, India',
  },
  {
    institution: 'Spandana PU College',
    degree: 'Pre-University Education',
    period: 'September 2020 – June 2022',
    score: 'Percentage: 84.66%',
    location: 'Karnataka, India',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    organization: 'Corizo Edutech',
    role: 'Web Development, DSA and Cloud Computing',
    summary:
      'Completed intensive training across modern web engineering, algorithmic problem-solving, and cloud deployment fundamentals.',
    highlights: [
      'Developed a full-stack e-commerce application with authentication, cart management, and order tracking.',
      'Strengthened applied foundations in Data Structures & Algorithms, cloud services, deployment, and virtualization.',
    ],
  },
  {
    organization: 'ShadowFox',
    role: 'Python Development',
    summary:
      'Applied Python data science and machine learning workflows to structured sports analytics.',
    highlights: [
      'Developed a cricket match prediction model using preprocessing, feature engineering, model development, evaluation and visualization.',
    ],
  },
];
