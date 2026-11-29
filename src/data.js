export const profile = {
  name: 'Krrish',
  initial: 'Krrish Gatade',
  role: 'Computer Engineering Student',
  focus: 'Cybersecurity · Ethical Hacking',
  email: 'krrishgatade075@gmail.com',
  github: 'https://github.com/krrish075',
  linkedin: 'https://www.linkedin.com/in/krrish-gatade-352191234/',
  location: 'India',
}

export const projects = [
{
    number: '01',
    workCategory: 'fullstack',
    category: 'Full-stack web application',
    title: 'AI Academic Planner',
    description:
      'An AI-powered academic planning platform that helps students organize study schedules, monitor progress and generate practice tests from their learning materials.',
    details:
      'Features include a smart timetable generator, dashboard analytics, document-based test generation from PDFs, Word files and images, and a webcam-based exam monitoring workflow. The documented stack includes React, TypeScript, Vite, Tailwind CSS, Zustand, Node.js, Express, MongoDB and JWT authentication.',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'TensorFlow.js'],
    icon: 'graduation',
    featured: true,
    status: 'Full-stack project',
  },
    {
    number: '02',
    workCategory: 'fullstack',
    category: 'Full-stack web application',
    title: 'AI Resume Builder',
    category: 'Full-stack productivity app',
    title: 'NoteNest',
    description:
      'A modern note-taking and personal productivity application that brings notes, tasks, habits, timetables and study tools into one workspace.',
    details:
      'The documented features include a Tiptap rich-text editor, PDF and Word export, task management, habit tracking, flashcards and quizzes, an interactive knowledge graph, search, and dark mode. It uses React, Vite and Electron on the client, with a Node.js and Express API backed by PostgreSQL and Prisma.',
    tags: ['React', 'Vite', 'Electron', 'Node.js', 'PostgreSQL', 'Prisma'],
    icon: 'notebook',
    featured: true,
    status: 'Full-stack desktop application',
  },
  {
    number: '03',
    workCategory: 'fullstack',
    category: 'Full-stack web application',
    title: 'Mini-ERP System',
    description:
      'A backend-focused ERP system specification for managing inventory, shipments, GST invoicing, user permissions and business reports.',
    details:
      'The system design defines product and warehouse inventory workflows, stock movement history, transactional order processing, dynamic GST calculations, PDF invoices, JWT-based role access control and reporting APIs. The SRS documents a MERN architecture with Express, MongoDB and Mongoose; this entry represents the documented system design, not a claim of a completed deployment.',
    tags: ['MongoDB', 'Express.js', 'Node.js', 'Mongoose', 'JWT', 'REST API'],
    icon: 'layers',
    featured: false,
    status: 'System design & SRS',
  },
  {
    number: '02',
    workCategory: 'security',
    category: 'Security practice',
    title: 'Web Application Security Labs',
    description:
      'Hands-on learning about common web application vulnerabilities in authorized practice environments.',
    details:
      'Practice topics include insecure direct object references (IDOR), cross-site scripting (XSS), session management weaknesses and password-reset flows. Document each lab with the issue, impact and remediation.',
    tags: ['Burp Suite', 'XSS', 'IDOR', 'Web Security'],
    icon: 'shield',
    featured: true,
    status: 'Learning labs',
  },
  {
    number: '03',
    workCategory: 'network',
    category: 'Network labs',
    title: 'Network Reconnaissance & Traffic Analysis',
    description:
      'Building foundations in network discovery, service enumeration and packet inspection.',
    details:
      'Practice includes using Nmap for host and service discovery, Wireshark for traffic inspection, and Linux command-line tools in controlled lab networks.',
    tags: ['Nmap', 'Wireshark', 'Linux', 'Networking'],
    icon: 'network',
    featured: true,
    status: 'Learning labs',
  },
]

export const skillGroups = [
  {
    id: 'security',
    label: 'Security',
    heading: 'Security & reconnaissance',
    note: 'Tools explored through practical learning and authorized lab environments.',
    skills: ['Nmap', 'Burp Suite', 'Wireshark', 'Gobuster', 'Metasploit', 'OWASP ZAP', 'Nikto', 'Aircrack-ng'],
  },
  {
    id: 'systems',
    label: 'Systems',
    heading: 'Systems & networking',
    note: 'Building a strong foundation in operating systems and networking.',
    skills: ['Kali Linux', 'Linux', 'Networking fundamentals','Windows Server basics', 'Command-line proficiency'],
  },
  {
    id: 'programming',
    label: 'Programming',
    heading: 'Programming',
    note: 'Developing programming fundamentals through academic and personal practice.',
    skills: ['Java', 'Python basics', 'C', 'C++', 'Bash scripting'],
  },
  {
    id: 'development',
    label: 'Development',
    heading: 'Web development',
    note: 'Exploring modern interfaces and source-code management.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Git & GitHub'],
  },
]
