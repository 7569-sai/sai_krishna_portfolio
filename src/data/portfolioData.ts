export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  timeline?: string;
  isFeatured: boolean;
  /** Toggle visibility to show or hide this project in the portfolio */
  visible: boolean;
  thumbnail: string;
  description: string;
  problemStatement: string;
  solutionSummary: string;
  highlights: string[];
  highlightsLabel: 'Key Contributions' | 'Key Features';
  technologies: string[];
  /** Editable GitHub repository URL. Leave empty string "" if repository is private or not yet published. */
  githubUrl: string;
  /** Editable live deployment URL. Set to null unless an actual live deployment exists. */
  liveDemoUrl: string | null;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  issuedDate?: string;
  credentialId?: string;
  category: string;
  /** Path to certificate preview image in /public/certificates/... */
  imageUrl: string;
  /** Path to official certificate PDF or external verification URL */
  certificateUrl: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconKey:
    | 'code'
    | 'globe'
    | 'brain'
    | 'layers'
    | 'database'
    | 'cpu'
    | 'terminal';
  accent: 'blue' | 'violet' | 'cyan';
  skills: string[];
}

export interface EducationItem {
  id: string;
  level: string;
  institution: string;
  location: string;
  degree: string;
  boardOrUniversity: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
}

export const personalInfo = {
  fullName: 'Nimma Sai Krishna Reddy',
  initials: 'SKR',
  headlineTagline: 'Turning Ideas into Intelligent Solutions.',
  professionalTitle:
    'AI & ML Enthusiast | Software Developer | Computer Science Engineer',
  heroSubtitle:
    'Computer Science Engineer | AI & ML Enthusiast | Software Developer',
  heroIntro:
    'Passionate about building intelligent applications, solving real-world problems, and exploring the possibilities of Artificial Intelligence and modern software technologies.',
  typingRoles: [
    'AI & ML Enthusiast',
    'Python Developer',
    'Java Programmer',
    'Software Developer',
    'Problem Solver',
  ],
  location: 'Hyderabad, Telangana, India',
  email: 'nimmasaikrishna12@gmail.com',
  phone: '+91-7569181907',
  linkedin: 'https://www.linkedin.com/in/sai-krishna-reddy-nimma-4b31b2323',
  github: 'https://github.com/7569-sai',
  careerStatus: 'Fresher / Final-Year B.Tech Student',
  resumePath: '/Nimma_Sai_Krishna_Reddy_Resume.pdf',
  resumeDownloadName: 'Nimma_Sai_Krishna_Reddy_Resume.pdf',
  introParagraph:
    'I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Vardhaman College of Engineering. I have hands-on experience in Python, Java, AI/ML, APIs, SQL, and software development. I enjoy building intelligent applications, developing data-driven solutions, and exploring emerging technologies. I am passionate about creating practical solutions to real-world problems and continuously improving my technical skills.',
};

export const aboutContent = {
  paragraphs: [
    'I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Vardhaman College of Engineering. My academic journey has helped me develop strong foundations in programming, data structures, databases, and intelligent systems.',
    'I have worked on AI-based applications, machine learning models, web applications, and data-driven solutions. Through internships, academic projects, and research activities, I have gained experience in software development, teamwork, documentation, testing, and problem-solving.',
    'I am interested in building AI-powered products, workflow automation, and end-to-end software solutions using modern technologies. I am always eager to learn, explore new opportunities, and contribute to innovative projects.',
  ],
  highlights: [
    { label: 'Specialization', value: 'B.Tech CSE (AI & ML)', icon: 'graduation' as const },
    { label: 'Academic Standing', value: 'CGPA: 8.29', icon: 'award' as const },
    { label: 'Core Languages', value: 'Python & Java', icon: 'code' as const },
    { label: 'Domain Focus', value: 'AI & Machine Learning', icon: 'brain' as const },
    { label: 'Innovation', value: 'Research & Development', icon: 'flask' as const },
    { label: 'Base Location', value: 'Hyderabad, India', icon: 'mapPin' as const },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    iconKey: 'code',
    accent: 'blue',
    skills: ['Python', 'Java', 'C', 'JavaScript'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    iconKey: 'brain',
    accent: 'violet',
    skills: [
      'Artificial Intelligence',
      'Machine Learning',
      'Natural Language Processing',
      'GAN',
    ],
  },
  {
    id: 'libraries',
    title: 'Libraries & Technologies',
    iconKey: 'layers',
    accent: 'cyan',
    skills: ['Pandas', 'NumPy', 'Scikit-learn', 'Google Earth Engine'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    iconKey: 'globe',
    accent: 'blue',
    skills: ['HTML', 'CSS'],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconKey: 'database',
    accent: 'violet',
    skills: ['MySQL', 'SQL', 'DBMS'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    iconKey: 'cpu',
    accent: 'cyan',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Operating Systems',
      'Database Management Systems',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    iconKey: 'terminal',
    accent: 'blue',
    skills: [
      'Git',
      'GitHub',
      'Visual Studio Code',
      'AWS EC2',
      'Microsoft Azure',
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'water-clarity-retrieval',
    number: '01',
    title: 'A Machine Learning Framework for Water Clarity Retrieval',
    category: 'Machine Learning | Satellite Data | Environmental AI',
    timeline: 'Dec 2025 – Apr 2026',
    isFeatured: true,
    visible: true,
    thumbnail: '/projects/water-clarity.jpg',
    description:
      'Developed a Random Forest-based prediction model integrated with real-time multispectral satellite data from Google Earth Engine to estimate water clarity across large geographic areas. Achieved 89% classification accuracy through a data-driven prediction approach.',
    problemStatement:
      'Traditional water clarity monitoring relies on manual field sampling and laboratory testing, which is costly, slow, and impractical for continuous monitoring across large or remote water bodies.',
    solutionSummary:
      'Engineered an automated geospatial ML pipeline combining multispectral satellite imagery from Google Earth Engine with Random Forest classification, preprocessing spectral variance to deliver scalable water clarity estimation.',
    highlightsLabel: 'Key Contributions',
    highlights: [
      'Developed a Random Forest-based prediction model achieving 89% classification accuracy.',
      'Integrated multispectral satellite data using Google Earth Engine.',
      'Designed feature extraction and preprocessing pipelines to handle satellite imagery variance.',
      'Worked on scalable water quality monitoring without manual sampling.',
    ],
    technologies: [
      'Python',
      'Machine Learning',
      'Random Forest',
      'Google Earth Engine',
      'Satellite Data',
    ],
    githubUrl:
      'https://github.com/manjunath939/Water_clarity_Assessment-through-Satellite-Imagery-and-Machine-Learning',
    liveDemoUrl: null,
  },
  {
    id: 'flood-prediction-resilience',
    number: '02',
    title: 'AI-Based Flood Prediction and Resilience Planning',
    category: 'Artificial Intelligence | Machine Learning | Web Application',
    timeline: 'Jun 2026 – Dec 2026',
    isFeatured: true,
    visible: true,
    thumbnail: '/projects/flood-prediction.jpg',
    description:
      'Developed an AI-powered flood prediction system using ST-FloodNet-v2 and LightGBM to predict flood risks using rainfall, weather, and hydrological data. Integrated explainable AI, interactive flood-risk mapping, and geospatial analysis to identify vulnerable regions and support informed risk assessment.',
    problemStatement:
      'Sudden hydrological surges and extreme rainfall events leave communities and emergency planners without interpretable, localized risk forecasts or actionable shelter and evacuation guidance.',
    solutionSummary:
      'Built an end-to-end flood intelligence platform powered by ST-FloodNet-v2 and LightGBM behind a FastAPI backend and Streamlit geospatial dashboard, pairing Explainable AI (XAI) with shelter identification and evacuation support.',
    highlightsLabel: 'Key Features',
    highlights: [
      'Flood risk prediction powered by ST-FloodNet-v2 and LightGBM',
      'Explainable AI (XAI) for transparent risk factor attribution',
      'Interactive flood-risk mapping and geospatial vulnerability analysis',
      'Safe shelter identification and evacuation support workflows',
      'Real-time risk visualization via Streamlit and FastAPI integration',
    ],
    technologies: [
      'Python',
      'Machine Learning',
      'LightGBM',
      'Streamlit',
      'FastAPI',
      'Geospatial Analysis',
    ],
    githubUrl: 'https://github.com/7569-sai/AI-Based-Flood-Prediction',
    liveDemoUrl: null,
  },
];

export const internshipExperience = {
  position: 'Java Programming Intern',
  organization: 'IStudio',
  duration: '2025',
  workMode: 'Remote',
  description:
    'Completed a Java Programming Internship at IStudio, where I developed Java-based applications using object-oriented design principles and participated in software development lifecycle activities.',
  highlights: [
    'Java Programming',
    'Object-Oriented Programming',
    'Application Development',
    'Software Development Lifecycle',
  ],
};

export const educationTimeline: EducationItem[] = [
  {
    id: 'btech',
    level: 'Bachelor of Technology',
    institution: 'Vardhaman College of Engineering, Shamshabad',
    location: 'Hyderabad, Telangana',
    degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
    boardOrUniversity: 'JNTUH',
    duration: '2023 – 2027',
    scoreLabel: 'CGPA',
    scoreValue: '8.29 / 10',
  },
  {
    id: 'intermediate',
    level: 'Intermediate (MPC)',
    institution: 'Alphores Junior College, Rekurthy',
    location: 'Telangana',
    degree: 'Intermediate — Mathematics, Physics & Chemistry',
    boardOrUniversity: 'Telangana Board of Intermediate Education',
    duration: '2021 – 2023',
    scoreLabel: 'Percentage',
    scoreValue: '97.9%',
  },
  {
    id: 'ssc',
    level: 'Secondary School (SSC)',
    institution: 'St. Joseph High School, Husnabad',
    location: 'Telangana',
    degree: 'Secondary School Certificate',
    boardOrUniversity: 'Telangana Board of Secondary Education',
    duration: '2021',
    scoreLabel: 'GPA',
    scoreValue: '10.0 / 10',
  },
];

export const researchAchievement = {
  paperTitle:
    'Satellite-Based Water Clarity Classification Using Google Earth Engine and Machine Learning',
  category: 'Remote Sensing & Applied Machine Learning',
  conferenceName:
    'International Symposium on Electronics and Smart Systems (iSES 2026)',
  status: 'Accepted & Registered for Presentation',
  year: '2026',
  summary:
    'Presents an end-to-end satellite earth-observation classification approach combining Google Earth Engine multispectral data streams with machine learning models for scalable water clarity assessment.',
};

export const certificationsData: CertificationItem[] = [
  {
    id: 'nptel-dbms',
    name: 'Data Base Management System',
    issuer: 'NPTEL (IIT Kharagpur)',
    year: '2025',
    issuedDate: 'Jul–Sep 2025',
    credentialId: 'NPTEL25CS145S637001069',
    category: 'Databases & SQL',
    imageUrl: '/certificates/nptel-dbms.png',
    certificateUrl: '/certificates/nptel-dbms.pdf',
  },
  {
    id: 'salesforce-agentforce',
    name: 'Salesforce Certified Agentforce Specialist',
    issuer: 'Salesforce',
    year: '2025',
    issuedDate: 'Dec 28, 2025',
    credentialId: '7299386',
    category: 'AI Agents & Cloud CRM',
    imageUrl: '/certificates/salesforce-agentforce-specialist.png',
    certificateUrl: '/certificates/salesforce-agentforce-specialist.pdf',
  },
  {
    id: 'cisco-python',
    name: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    issuedDate: '29 Jul 2025',
    category: 'Programming',
    imageUrl: '/certificates/cisco-python-essentials.png',
    certificateUrl: '/certificates/cisco-python-essentials.pdf',
  },
  {
    id: 'cisco-networking',
    name: 'Networking Essentials',
    issuer: 'Cisco Networking Academy',
    year: '2026',
    issuedDate: '16 Jun 2026',
    credentialId: 'fc04cbba-96c0-4612-a56d-02a8659a4c51',
    category: 'Computer Networks',
    imageUrl: '/certificates/cisco-networking-essentials.png',
    certificateUrl: '/certificates/cisco-networking-essentials.pdf',
  },
  {
    id: 'servicenow-vip',
    name: 'Virtual Internship Program',
    issuer: 'ServiceNow University & AICTE',
    year: '2026',
    issuedDate: 'Apr 14, 2026',
    credentialId: 'SNU2015302',
    category: 'Enterprise Workflows',
    imageUrl: '/certificates/servicenow-virtual-internship.png',
    certificateUrl: '/certificates/servicenow-virtual-internship.pdf',
  },
  {
    id: 'tcs-ion',
    name: 'Career Edge – Young Professional',
    issuer: 'TCS iON',
    year: '2025',
    issuedDate: '16 Jul 2025',
    credentialId: '240640-28589428-1016',
    category: 'Professional Readiness',
    imageUrl: '/certificates/tcs-ion-career-edge.png',
    certificateUrl: '/certificates/tcs-ion-career-edge.pdf',
  },
];

export const careerObjective = {
  heading: 'My Career Goals',
  statement:
    'I am looking for opportunities to begin my professional journey in the technology industry, where I can apply my programming knowledge, contribute to innovative projects, and strengthen my expertise in software development and Artificial Intelligence.',
  interestedRoles: [
    'Graduate Engineer Trainee',
    'Software Developer',
    'Python Developer',
    'Junior Software Engineer',
    'AI/ML Engineer – Entry Level',
  ],
  highlights: [
    'Open to entry-level opportunities',
    'Interested in AI-powered products',
    'Passionate about software development',
    'Eager to learn emerging technologies',
    'Comfortable working in collaborative teams',
  ],
};

export const navigationLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'research', label: 'Research' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
