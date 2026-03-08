import project0 from '../assets/project0.jpg';
import project1 from '../assets/project1.jpg';
import project2 from '../assets/project2.jpg';
import project3 from '../assets/project3.jpg';
import project4 from '../assets/project4.jpg';

export const NAV_LINKS = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Education',  href: '#education' },
  { label: 'Contact',    href: '#contact' },
];

export const HERO = {
  name: 'Anil',
  surname: 'Jiragyale',
  tagline: 'Graduate Intern · AI Engineer · Full Stack Developer',
  company: 'GlaxoSmithKline (GSK) GCC · Bangalore',
  desc: 'Building <strong>enterprise LLM systems</strong>, RAG pipelines &amp; intelligent full-stack applications at GSK GCC, Bangalore. Computer Science graduate passionate about turning cutting-edge AI into real-world products.',
  stats: [
    { num: '1+',  label: 'Year at GSK'    },
    { num: '5+',  label: 'Projects Built' },
    { num: '85%', label: 'ML Accuracy'    },
    { num: '20+', label: 'Technologies'   },
  ],
};

export const ABOUT = {
  paragraphs: [
    `I'm a <strong>Computer Science Engineering graduate</strong> and AI enthusiast currently working as a <strong>Graduate Intern at GlaxoSmithKline (GSK) GCC</strong>, Bangalore — one of the world's leading pharmaceutical companies. I specialize in enterprise LLM applications, RAG pipelines, and full-stack web systems.`,
    `My journey: solid academics at <strong>East Point College of Engineering</strong> → intensive full-stack training at <strong>Tap Academy</strong> → AI/ML internship at <strong>AIRobosoft</strong> → real-world AI engineering at <strong>GSK GCC</strong> as Apprentice and now <strong>Graduate Intern</strong>.`,
    `I thrive on turning complex AI research into impactful production systems — and I'm actively seeking my next <strong>full-time AI Engineer or Developer role</strong>.`,
  ],
  tags: [
    '🤖 AI Engineering', '⚡ Full Stack Dev', '🧠 LLM & RAG',
    '🚀 FastAPI', '⚛️ React.js', '☕ Java',
    '🐍 Python', '🔧 DevOps', '📊 Data Science',
  ],
};

export const SKILLS = [
  {
    icon: '🤖', name: 'AI / GenAI',
    tags: ['LLM', 'RAG', 'Prompt Engineering', 'Multi-Agent Workflows', 'NLP', 'TensorFlow', 'Keras', 'Scikit-learn', 'OpenCV', 'Guardrails'],
  },
  {
    icon: '🐍', name: 'Languages',
    tags: ['Python', 'JavaScript ES6+', 'Java', 'Core Java', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    icon: '⚡', name: 'Frameworks & Libraries',
    tags: ['FastAPI', 'React.js', 'Node.js', 'Express.js', 'Spring Boot', 'NumPy', 'Pandas', 'PySpark', 'Matplotlib'],
  },
  {
    icon: '🗄', name: 'Databases',
    tags: ['MySQL', 'MongoDB', 'DuckDB', 'REST APIs', 'ETL Pipelines'],
  },
  {
    icon: '🔧', name: 'DevOps & Tools',
    tags: ['Git', 'GitHub', 'Jenkins', 'CI/CD', 'Maven', 'Ansible', 'Linux'],
  },
  {
    icon: '🏗', name: 'Architecture',
    tags: ['Microservices', 'System Design', 'OOP', 'Data Governance', 'Validation Systems', 'SharePoint'],
  },
];

export const EXPERIENCE = [
  {
    company:  'GlaxoSmithKline (GSK) GCC',
    role:     'Graduate Intern – AI & Full Stack Engineering',
    location: 'Bangalore, India',
    date:     'Aug 2025 – Present',
    type:     'current',
    bullets: [
      'Engineered AI-powered enterprise applications integrating LLM-based query processing, contextual memory & guardrail validation — improving query accuracy by 30%.',
      'Architected Retrieval-Augmented Generation (RAG) workflows enabling knowledge-driven responses from enterprise reference documentation.',
      'Built intelligent data validation systems combining rule-based logic with AI-driven recommendations, enhancing structured data quality.',
      'Developed scalable REST APIs using Python & FastAPI for data ingestion, transformation & real-time analytics.',
      'Designed interactive React-based dashboards improving user experience and operational decision efficiency.',
      'Implemented CI/CD pipelines using Jenkins & Git, streamlining deployments in enterprise environments.',
      'Contributed to data governance initiatives improving modeling consistency and validation automation.',
    ],
  },
  {
    company:  'GlaxoSmithKline (GSK) GCC',
    role:     'Apprenticeship Trainee – Full Stack & DevOps',
    location: 'Bangalore, India',
    date:     'Oct 2024 – Apr 2025',
    type:     'past',
    bullets: [
      'Hands-on experience in DevOps practices, MERN stack development & enterprise database management.',
      'Developed & maintained web application components using MongoDB, Express.js, React & Node.js.',
      'Python data analysis & automation scripting to support business and technical use cases.',
      'Conducted automation testing including test case creation & execution ensuring application quality.',
      'Led team coordination, guided peers & ensured timely delivery of project milestones.',
    ],
  },
  {
    company:  'AIRobosoft',
    role:     'AI / ML Intern',
    location: 'Bangalore, India',
    date:     '2023',
    type:     'past',
    bullets: [
      'Gained hands-on experience with ML algorithms and artificial intelligence frameworks.',
      'Developed COVID-19 prediction model using dynamic broadcasting techniques & data preprocessing.',
      'Enhanced Python programming, data analysis & model evaluation skills in a team-oriented environment.',
    ],
  },
];

export const PROJECTS = [
  {
    num:  '01',
    cat:  'Enterprise AI · GSK GCC',
    name: 'AI-Enabled Data Engineering Platform',
    desc: 'Enterprise AI platform built at GSK GCC: ASK CDF (LLM chatbot with contextual memory & guardrail validation), ER Extractor (NLP-powered entity-relationship generator from unstructured docs), and S2T Validator (AI-driven schema-to-table validation). Implements RAG workflows for accurate, hallucination-resistant query resolution. Improved data accuracy by 30%.',
    stack: ['Python', 'LLM', 'RAG', 'FastAPI', 'React.js', 'NLP', 'Guardrails', 'CI/CD', 'Jenkins'],
    img:  project0,
    link: null,
    badge: '🏢 Production at GlaxoSmithKline GCC',
    highlight: true,
  },
  {
    num:  '02',
    cat:  'Machine Learning',
    name: 'COVID-19 Spread Prediction Model',
    desc: 'ML model predicting COVID-19 spread with 85% accuracy using large-scale epidemiological datasets. Benchmarked LASSO Regression, ARIMA & LSTM models to capture both statistical and temporal infection patterns for accurate computational tracking of virus dynamics.',
    stack: ['Python', 'LSTM', 'ARIMA', 'LASSO', 'Scikit-learn', 'TensorFlow', 'Pandas', 'Matplotlib'],
    img:  project1,
    link: 'https://github.com/aniljiragyale/Computational-tracking-and-estimating-of-covid-19-dynamic-broadcast-based-on-machine-learning.-.git',
    badge: '🎯 85% Prediction Accuracy',
    highlight: false,
  },
  {
    num:  '03',
    cat:  'Full Stack Web App',
    name: 'Airline Reservation System',
    desc: 'Full-stack airline reservation platform with real-time flight search, seat booking, schedule management & ticket tracking. Responsive React UI, Spring Boot REST APIs, and optimized MySQL database operations for seamless booking workflows.',
    stack: ['React.js', 'Java', 'Spring Boot', 'MySQL', 'REST API', 'HTML5', 'CSS3', 'JavaScript'],
    img:  project2,
    link: 'https://github.com/aniljiragyale/airline-reservation-system.git',
    badge: '🔗 Open Source on GitHub',
    highlight: false,
  },
  {
    num:  '04',
    cat:  'E-Commerce',
    name: 'Trend Mart – Online Shopping',
    desc: 'Responsive e-commerce website with seamless product browsing, dynamic product pages and cart functionality. Clean modern UI delivering excellent experience across all devices using vanilla web technologies.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    img:  project3,
    link: 'https://trendmart-onlineshopping.netlify.app/',
    badge: '🌐 Live on Netlify',
    highlight: false,
  },
  {
    num:  '05',
    cat:  'Photography Portfolio',
    name: 'SM Photography Portfolio',
    desc: 'Responsive photography portfolio website for photography enthusiasts. Elegant gallery layout, smooth transitions & optimized image loading — ensuring seamless user experience across desktop, tablet and mobile devices.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    img:  project4,
    link: 'https://sm-photography.netlify.app/',
    badge: '🌐 Live on Netlify',
    highlight: false,
  },
];

export const EDUCATION = [
  {
    icon:   '🎓',
    degree: 'B.E. Computer Science & Engineering',
    school: 'East Point College of Engineering & Technology',
    meta:   'Feb 2020 – Jun 2024  ·  Bangalore, Karnataka',
    score:  'B.E. Graduate',
  },
  {
    icon:   '📚',
    degree: 'Pre-University Course (PUC) – Science',
    school: 'Ekalavya Science PU College',
    meta:   'Jun 2018 – May 2020  ·  Harugeri, Karnataka',
    score:  '85%',
  },
  {
    icon:   '🏫',
    degree: 'SSLC – Secondary Education',
    school: 'Vidyavardhak High School, Athani',
    meta:   'Athani, Karnataka',
    score:  '70%',
  },
];

export const TRAINING = [
  {
    title: 'Java Full Stack Development Training',
    org:   'Tap Academy',
    date:  'Apr 2024 – Oct 2024',
    desc:  'Intensive training in Spring Boot, Hibernate, REST APIs, React, HTML/CSS & MySQL. Deployed multiple capstone projects using Git & CI/CD workflows. Strong focus on real-world development practices.',
  },
  {
    title: 'AI / ML Internship',
    org:   'AIRobosoft',
    date:  '2023',
    desc:  'Hands-on ML algorithms, AI frameworks, Python data analysis & model evaluation. Built COVID-19 prediction model using dynamic broadcasting techniques.',
  },
];

export const MARQUEE_ITEMS = [
  '🐍 Python', '⚛️ React.js', '🤖 LLM / RAG', '⚡ FastAPI',
  '🍃 Node.js', '☕ Java', '🗄 MySQL', '🌿 MongoDB',
  '🔧 Jenkins', '🐙 GitHub', '🧠 TensorFlow', '📊 Pandas',
  '🚀 Spring Boot', '🛠 CI/CD', '🏗 Microservices', '🐧 Linux',
];

export const CONTACT = {
  email:    'aniljiragyale07@gmail.com',
  phone:    '+91 9591585862',
  location: 'Bangalore, Karnataka, India',
  linkedin: 'https://www.linkedin.com/in/anil-jiragyale/',
  github:   'https://github.com/aniljiragyale',
  emailjs: {
    serviceId:  'service_t7zf2hg',
    templateId: 'template_5xqoia9',
    publicKey:  'EfFovMSVNZE-iwywJ',
  },
};
