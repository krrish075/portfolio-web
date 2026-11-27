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
    category: 'Academic project',
    title: 'AI-Free Fake Job Posting Detection Platform',
    description:
      'A software engineering project focused on fraudulent job posting detection, requirements engineering and system documentation.',
    details:
      'The project work includes preparing the Software Requirements Specification (SRS), identifying use cases, creating UML and data-flow diagrams, and planning project scope and schedule.',
    tags: ['SRS', 'UML', 'Requirements', 'Project Planning'],
    icon: 'briefcase',
    featured: true,
    status: 'Academic work',
  },
  {
    number: '02',
    category: 'Security practice',
    title: 'Web Application Security Labs',
    description:
      'Hands-on learning about common web application vulnerabilities in authorized practice environments.',
    details:
      'Practice topics include insecure direct object references (IDOR), cross-site scripting (XSS), session management weaknesses and password-reset flows. Document each lab with the issue, impact and remediation.',
    tags: ['Burp Suite', 'XSS', 'IDOR', 'Web Security'],
    icon: 'shield',
    featured: false,
    status: 'Learning labs',
  },
  {
    number: '03',
    category: 'Network labs',
    title: 'Network Reconnaissance & Traffic Analysis',
    description:
      'Building foundations in network discovery, service enumeration and packet inspection.',
    details:
      'Practice includes using Nmap for host and service discovery, Wireshark for traffic inspection, and Linux command-line tools in controlled lab networks.',
    tags: ['Nmap', 'Wireshark', 'Linux', 'Networking'],
    icon: 'network',
    featured: false,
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
