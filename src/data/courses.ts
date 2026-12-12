export type CourseCategory =
  | 'All'
  | 'Programming'
  | 'Full Stack Development'
  | 'Cloud & DevOps'
  | 'Data Science & AI'
  | 'Networking'

export interface Course {
  id: string
  slug: string
  title: string
  shortDescription: string
  fullDescription: string
  image: string
  imageAlt: string
  categories: Exclude<CourseCategory, 'All'>[]
  tags: string[]
  level: string
  highlights: string[]
  modules: {
    title: string
    topics: string[]
  }[]
  popular?: boolean
}

export const COURSE_CATEGORIES: CourseCategory[] = [
  'All',
  'Programming',
  'Full Stack Development',
  'Cloud & DevOps',
  'Data Science & AI',
  'Networking',
]

export const COURSES: Course[] = [
  {
    id: 'python-full-stack-ai',
    slug: 'python-full-stack-development-with-ai',
    title: 'Python Full Stack Development with AI',
    shortDescription:
      'Build real-world web applications from frontend to backend with HTML, CSS, JavaScript, React, Python, Django, MySQL, and AI integration.',
    fullDescription:
      'Master end-to-end web engineering combining responsive frontend development, Python & Django REST backends, MySQL database design, Git workflows, and practical AI tool & prompt integrations.',
    image: '/images/PFS_post1.jpg',
    imageAlt: 'Python Full Stack Development with AI course poster at SATX Academy',
    categories: ['Full Stack Development', 'Data Science & AI', 'Programming'],
    tags: ['Python', 'Django', 'React', 'MySQL', 'REST API', 'AI Tools'],
    level: 'Beginner to Advanced',
    popular: true,
    highlights: [
      'Frontend + Backend + Database end-to-end architecture',
      'HTML, CSS, JavaScript, Bootstrap & React UI engineering',
      'Python, Django, REST APIs, MySQL & Git version control',
      'AI integration, prompt engineering & AI-powered web apps',
    ],
    modules: [
      {
        title: 'Frontend Engineering',
        topics: ['HTML5, CSS3 & JavaScript', 'Bootstrap Responsive UI', 'React Components'],
      },
      {
        title: 'Backend & Database',
        topics: ['Python & Django', 'REST API Architecture', 'MySQL & Git Workflows'],
      },
      {
        title: 'AI-Powered Web Apps',
        topics: ['AI Tools Integration', 'Prompt Engineering', 'Live Demos & Deployment'],
      },
    ],
  },
  {
    id: 'java-full-stack',
    slug: 'java-full-stack-development',
    title: 'Java Full Stack Development',
    shortDescription:
      'Build real-world web applications with HTML, CSS, JavaScript, React, Java, Spring Boot, Hibernate, MySQL, MongoDB, and AI tools.',
    fullDescription:
      'Develop strong full-stack enterprise skills covering Core Java, Spring Boot, Hibernate, relational and NoSQL databases, responsive React frontends, and AI-assisted development workflows.',
    image: '/images/JFS1.jpg',
    imageAlt: 'Java Full Stack Development course poster at SATX Academy',
    categories: ['Full Stack Development', 'Programming'],
    tags: ['Java', 'Spring Boot', 'Hibernate', 'React', 'MySQL', 'MongoDB'],
    level: 'Beginner to Advanced',
    popular: true,
    highlights: [
      'Frontend stack with HTML, CSS, JavaScript, Bootstrap & React',
      'Backend engineering with Java, Spring Boot, Hibernate & Maven',
      'Database mastery with MySQL, MongoDB & REST API design',
      'Integration with AI tools for productivity and interview prep',
    ],
    modules: [
      {
        title: 'Modern Frontend Stack',
        topics: ['HTML, CSS & JavaScript', 'Bootstrap Layouts', 'React SPA Interfaces'],
      },
      {
        title: 'Java & Spring Backend',
        topics: ['Java & Spring Boot', 'Hibernate ORM & Maven', 'REST APIs & Git'],
      },
      {
        title: 'Databases & AI Productivity',
        topics: ['MySQL & MongoDB', 'AI Tools Integration', 'Real-World Project Build'],
      },
    ],
  },
  {
    id: 'cloud-computing-aws',
    slug: 'cloud-computing-with-aws',
    title: 'Cloud Computing with AWS',
    shortDescription:
      'Learn, build, and deploy resilient cloud architectures covering AWS EC2, S3, RDS, VPC, IAM, and CloudWatch.',
    fullDescription:
      'Gain hands-on cloud engineering experience from core concepts to real-world deployments using essential Amazon Web Services, live demos, and practical use cases.',
    image: '/images/AWS_post1.jpg',
    imageAlt: 'Cloud Computing with AWS course poster at SATX Academy',
    categories: ['Cloud & DevOps', 'Networking'],
    tags: ['AWS', 'EC2', 'S3', 'RDS', 'VPC', 'IAM', 'CloudWatch'],
    level: 'Beginner to Advanced',
    popular: true,
    highlights: [
      'Compute & storage mastery with EC2 and S3',
      'Cloud networking, VPC design, and IAM access security',
      'Managed relational databases with Amazon RDS',
      'Observability, monitoring & live use cases with CloudWatch',
    ],
    modules: [
      {
        title: 'AWS Core & Security',
        topics: ['Cloud Foundations', 'IAM Users, Roles & Policies', 'S3 Storage & Policies'],
      },
      {
        title: 'Compute & Networking',
        topics: ['EC2 Instances', 'VPC Subnets & Security', 'RDS Managed Databases'],
      },
      {
        title: 'Operations & Deployment',
        topics: ['CloudWatch Monitoring', 'Live Demos & Use Cases', 'Interview Preparation'],
      },
    ],
  },
  {
    id: 'data-science-ai',
    slug: 'data-science-and-artificial-intelligence',
    title: 'Data Science & Artificial Intelligence',
    shortDescription:
      'Go from data to intelligence with Python, Pandas, NumPy, Scikit-learn, TensorFlow, PyTorch, Generative AI, and LangChain.',
    fullDescription:
      'Master the complete Data Science and AI pipeline—spanning data analysis, Machine Learning, Deep Learning, Generative AI, Prompt Engineering, and LLM-powered workflows.',
    image: '/images/Data_Science1.jpg',
    imageAlt: 'Data Science & Artificial Intelligence course poster at SATX Academy',
    categories: ['Data Science & AI', 'Programming'],
    tags: ['Python', 'Pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'LangChain'],
    level: 'Beginner to Advanced',
    popular: true,
    highlights: [
      'Data analysis & visualization with Jupyter, Pandas, NumPy & Seaborn',
      'Machine Learning & Deep Learning with Scikit-learn, TensorFlow, Keras & PyTorch',
      'Generative AI, OpenAI/LLM workflows, LangChain & Prompt Engineering',
      'Real-world projects, live demos & interview preparation',
    ],
    modules: [
      {
        title: 'Data Analysis & Visualization',
        topics: ['Python & Jupyter', 'Pandas & NumPy', 'Matplotlib & Seaborn'],
      },
      {
        title: 'Machine & Deep Learning',
        topics: ['Scikit-learn Models', 'TensorFlow & Keras', 'PyTorch Foundations'],
      },
      {
        title: 'Generative AI & LLMs',
        topics: ['OpenAI / LLM Workflows', 'LangChain Pipelines', 'Prompt Engineering'],
      },
    ],
  },
  {
    id: 'react-js-development',
    slug: 'react-js-development',
    title: 'React JS Development',
    shortDescription:
      'Build modern, dynamic web applications with React, Hooks, React Router, Context/Redux state management, APIs, and deployment.',
    fullDescription:
      'Specialize in modern frontend architecture—from Vite setup and JSX fundamentals to Hooks, dynamic routing, Axios/Fetch API integration, styling systems, and live deployment.',
    image: '/images/React1.jpg',
    imageAlt: 'React JS Development course poster at SATX Academy',
    categories: ['Full Stack Development'],
    tags: ['React.js', 'Hooks', 'React Router', 'Redux/Context', 'Axios', 'Tailwind CSS'],
    level: 'Beginner to Advanced',
    popular: true,
    highlights: [
      'Modern setup with Vite, JSX, Functional & Class Components',
      'Hooks (useState, useEffect, useContext), React Router & Forms',
      'API integration with Axios/Fetch and state via Context/Redux Toolkit',
      'Responsive styling and live production deployment (Netlify / Vercel)',
    ],
    modules: [
      {
        title: 'React Core & Components',
        topics: ['Vite Setup & JSX', 'Components & Props', 'Conditional Rendering & Lists'],
      },
      {
        title: 'Hooks, Routing & State',
        topics: ['Hooks Deep Dive', 'Dynamic React Router', 'Context API & Redux Toolkit'],
      },
      {
        title: 'APIs, Styling & Launch',
        topics: ['Axios / Fetch Integration', 'Tailwind & Styled UI', 'Netlify / Vercel Deploy'],
      },
    ],
  },
  {
    id: 'web-development',
    slug: 'web-development',
    title: 'Web Development',
    shortDescription:
      'Build modern, responsive websites from scratch with HTML, CSS, JavaScript, Bootstrap, Flexbox, animations, Git, and deployment.',
    fullDescription:
      'Launch your frontend journey by mastering semantic HTML, responsive CSS layouts, interactive JavaScript DOM manipulation, forms, Git & GitHub, and live website hosting.',
    image: '/images/Web_development1.jpg',
    imageAlt: 'Web Development course poster at SATX Academy',
    categories: ['Full Stack Development'],
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Flexbox', 'Git & GitHub'],
    level: 'Beginner to Advanced',
    popular: true,
    highlights: [
      'Semantic HTML structure and modern CSS styling & animations',
      'Responsive Flexbox layouts and Bootstrap components',
      'JavaScript DOM manipulation, events, functions & form validation',
      'Real-world mini projects, Git & GitHub, and Netlify/Vercel deployment',
    ],
    modules: [
      {
        title: 'HTML, CSS & Responsive Design',
        topics: ['HTML Structure', 'CSS & Flexbox Layouts', 'Bootstrap & Animations'],
      },
      {
        title: 'Interactive JavaScript',
        topics: ['DOM Manipulation', 'Events & Functions', 'Forms & Validation'],
      },
      {
        title: 'Projects & Deployment',
        topics: ['Real-World Mini Projects', 'Git & GitHub', 'Netlify / Vercel Hosting'],
      },
    ],
  },
  {
    id: 'core-python',
    slug: 'core-python-programming',
    title: 'Core Python Programming',
    shortDescription:
      'Build a strong foundation in Python programming covering data types, control flow, data structures, OOPs, file handling, and libraries.',
    fullDescription:
      'Master Python programming from scratch—covering syntax, operators, loops, functions, core data structures, OOP concepts, exception handling, and working with libraries.',
    image: '/images/Core_python1.jpg',
    imageAlt: 'Core Python Programming course poster at SATX Academy',
    categories: ['Programming'],
    tags: ['Python', 'Data Structures', 'OOPs', 'File Handling', 'Modules'],
    level: 'Beginner to Advanced',
    popular: false,
    highlights: [
      'Python fundamentals, variables, data types, operators & control flow',
      'Loops, functions, lists, tuples, sets, and dictionaries',
      'Object-Oriented Programming (OOPs), modules & packages',
      'File handling, exception handling & working with Python libraries',
    ],
    modules: [
      {
        title: 'Python Basics & Flow Control',
        topics: ['Variables & Data Types', 'Operators & Control Flow', 'Loops & Functions'],
      },
      {
        title: 'Data Structures & OOPs',
        topics: ['Lists, Dicts & Sets', 'OOPs Concepts', 'Modules & Packages'],
      },
      {
        title: 'Files, Errors & Libraries',
        topics: ['File Handling', 'Exception Handling', 'Working with Libraries'],
      },
    ],
  },
  {
    id: 'core-java',
    slug: 'core-java-programming',
    title: 'Core Java Programming',
    shortDescription:
      'Build a strong foundation in Java programming covering OOPs, Collections Framework, Exception Handling, Multithreading, and Lambdas.',
    fullDescription:
      'Develop strong software engineering fundamentals in Java—from environment setup, arrays, and OOP design to Collections, File I/O, Multithreading, Lambda Expressions, and Swing GUI.',
    image: '/images/Core_Java1.jpg',
    imageAlt: 'Core Java Programming course poster at SATX Academy',
    categories: ['Programming'],
    tags: ['Java', 'OOPs', 'Collections', 'Multithreading', 'Lambdas', 'File I/O'],
    level: 'Beginner to Advanced',
    popular: false,
    highlights: [
      'Java setup, syntax, data types, control statements, arrays & strings',
      'OOPs principles, Collections Framework & Exception Handling',
      'File Handling (I/O), Multithreading & Lambda Expressions',
      'Real-world coding exercises & technical interview preparation',
    ],
    modules: [
      {
        title: 'Java Core Syntax',
        topics: ['Environment & Syntax', 'Control Flow & Loops', 'Arrays & Strings'],
      },
      {
        title: 'OOPs & Collections',
        topics: ['OOPs Architecture', 'Collections Framework', 'Exception Handling'],
      },
      {
        title: 'Concurrency & Modern Java',
        topics: ['File Handling (I/O)', 'Multithreading', 'Lambda Expressions & Swing'],
      },
    ],
  },
  {
    id: 'networking-infrastructure',
    slug: 'networking-and-infrastructure',
    title: 'Networking & Infrastructure',
    shortDescription:
      'Learn, configure, and deploy enterprise networks covering OSI/TCP-IP, subnetting, routing, switching, VLANs, firewalls, VPNs, and Linux.',
    fullDescription:
      'Build a strong foundation for IT and Cloud careers through hands-on network labs—configuring Cisco & open-source tools, security firewalls, load balancing, and cloud networking.',
    image: '/images/Networking1.jpg',
    imageAlt: 'Networking & Infrastructure course poster at SATX Academy',
    categories: ['Networking', 'Cloud & DevOps'],
    tags: ['TCP/IP', 'Subnetting', 'Routing & Switching', 'Firewall', 'VPN', 'Linux'],
    level: 'Beginner to Advanced',
    popular: false,
    highlights: [
      'OSI & TCP/IP models, IP addressing, subnetting & VLAN trunking',
      'Routing & switching, wireless networking & load balancing',
      'Network security, firewalls, VPNs & monitoring/troubleshooting',
      'Linux networking & cloud networking integration (AWS/Azure)',
    ],
    modules: [
      {
        title: 'Network Core & Addressing',
        topics: ['OSI & TCP/IP Model', 'IP Subnetting', 'Routing, Switching & VLANs'],
      },
      {
        title: 'Security & Traffic Control',
        topics: ['Firewalls & VPNs', 'Wireless Networking', 'Load Balancing'],
      },
      {
        title: 'Linux, Cloud & Diagnostics',
        topics: ['Linux Networking', 'Monitoring & Troubleshooting', 'Cloud Networking'],
      },
    ],
  },
]
