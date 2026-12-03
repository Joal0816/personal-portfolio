/**
 * ------------------------------------------------------------------
 * PORTFOLIO CONTENT - JOSEPH ALAN B. VERGARA
 * ------------------------------------------------------------------
 * Single source of truth for portfolio telemetry, projects, skills,
 * and academic / research achievements.
 * ------------------------------------------------------------------
 */

export const profile = {
  name: 'Joseph Vergara',
  callsign: 'JOAL',
  fullName: 'Joseph Alan B. Vergara',
  role: 'OJT Intern Candidate',
  subRole: 'Software development · AI/ML · Embedded hardware integration',
  institution: 'Mindanao State University – Iligan Institute of Technology',
  department: 'College of Computer Studies • Dept. of Computer Applications',
  location: 'Iligan City, Philippines',
  address: 'Phase II-Doña Maria Subd, Tubod, Lanao Del Norte',
  email: 'josephalan.vergara@g.msuiit.edu.ph',
  personalEmail: 'hpesojnalab.aragrev@gmail.com',
  emails: {
    institutional: 'josephalan.vergara@g.msuiit.edu.ph',
    personal: 'hpesojnalab.aragrev@gmail.com',
  },
  phone: '+63 947-589-2995',
  website: 'https://joalvergs.tech',
  resumeUrl: '/resume.pdf?v=4293b059027b',
  cvUrl: '/cv.pdf?v=ae80635d4189',
  status: 'Seeking a 700-hour OJT placement · 40 hours per week',
  tagline: 'I build full-stack web and mobile apps, applied AI/ML workflows, firmware, and systems that connect software with hardware.',
  intro:
    'Fourth-year BS Computer Applications student majoring in Embedded Systems at MSU-IIT (CGPA: 1.96), seeking OJT in software development, applied AI/ML, or software-hardware integration.',
  bio: "I'm Joseph Alan B. Vergara — 'Joal' — a fourth-year BS Computer Applications student majoring in Embedded Systems at MSU-IIT in Iligan City. I'm seeking a 700-hour OJT placement in software development, applied AI/ML, or software-hardware integration. My project work includes web and mobile apps, computer-vision workflows, embedded firmware, and sensor telemetry.",
  socials: {
    github: 'https://github.com/Joal0816',
    linkedin: 'https://www.linkedin.com/in/joseph-alan-vergara-638803348/',
    email: 'mailto:josephalan.vergara@g.msuiit.edu.ph',
    personalEmail: 'mailto:hpesojnalab.aragrev@gmail.com',
    gmailInstitutional: 'https://mail.google.com/mail/?view=cm&fs=1&to=josephalan.vergara@g.msuiit.edu.ph',
    gmailPersonal: 'https://mail.google.com/mail/?view=cm&fs=1&to=hpesojnalab.aragrev@gmail.com',
  },
  telemetry: {
    cgpa: '1.96',
    yearLevel: '4th Year (Senior)',
    targetArchs: ['ARM Cortex-M', 'ESP32-P4 / Xtensa', 'AVR 8-bit', 'Renesas RA6M3', 'Intel 8051'],
    rtos: ['FreeRTOS', 'RT-Thread OS'],
    protocols: ['I2C', 'SPI', 'UART/USART', 'CAN', 'MQTT', 'HTTP/REST', 'WebSockets'],
    frameworks: ['Next.js 15/16', 'React 19', 'OpenCV', 'MediaPipe', 'YOLOv8', 'Flutter', 'Tailwind CSS'],
  },
}

export const education = [
  {
    degree: 'BS Computer Applications',
    major: 'Major in Embedded Systems',
    school: 'Mindanao State University – Iligan Institute of Technology (MSU-IIT)',
    period: 'Aug 2023 – Present',
    location: 'Iligan City, Philippines',
    gpa: 'CGPA: 1.96',
    status: 'In progress · 4th year',
    description:
      'Specialized curriculum in Microcontroller Programming, FreeRTOS & Real-Time Kernels, Edge AI & Computer Vision, Industrial PLC Automation (CODESYS), IoT Telemetry, and Digital Logic Design.',
    highlights: [
      'Focus: Deterministic RTOS task architectures, low-power state machines, and bare-metal register manipulation.',
    ],
  },
  {
    degree: 'Senior High School Diploma',
    major: 'Accountancy, Business & Management (ABM)',
    school: 'MSU-IIT Integrated Developmental School',
    period: '2021 – 2023',
    location: 'A. Bonifacio Ave, Brgy. Tibanga, Iligan City',
    status: 'Graduated with Academic Honors',
    description: 'Developed strong analytical and quantitative modeling foundations alongside independent engineering projects.',
    highlights: ['Academic Honors recipient.'],
  },
]

export const experiences = [
  {
    role: 'Full-Stack Developer',
    organization: 'MIOW — MSU-IIT IDS Online Workspace',
    period: '2026 – Present',
    status: 'In progress',
    badge: 'Learning management system',
    description:
      'Developing a role-based learning management system for Junior and Senior High School, with administrator, teacher, and student workflows using TanStack Start, React, TypeScript, Tailwind CSS, and PostgreSQL/Supabase.',
    tags: ['TanStack Start', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Supabase'],
  },
]

const certificateEntries = [
  {
    name: 'NASA Space Apps Challenge Iligan City 2026 — Certificate of Recognition',
    issuer: 'NASA Space Apps Challenge Iligan City',
    date: 'November 14-15, 2026',
    image: '/certificates/TECH/nasa-space-apps-2026.jpg',
    preview: '/certificates/TECH/nasa-space-apps-2026.jpg',
    sortDate: '2026-11-15',
    category: 'Hackathon & AI',
  },
  {
    name: 'KadaKareer X LDN: Tech & Society Forum 2026 — 1st Place, AI: Eyy or Ayy?',
    issuer: 'KadaKareer · MSU-IIT College of Computer Studies – SC',
    date: 'October 29, 2026',
    image: '/certificates/TECH/kadakareer-ai-eyy-or-ayy-1st-place.pdf',
    preview: '/certificates/previews/kadakareer-ai-eyy-or-ayy-1st-place.jpg',
    sortDate: '2026-10-29',
    category: 'Hackathon & AI',
  },
  {
    name: 'KadaKareer X LDN: Tech & Society Forum 2026 — AI: Eyy or Ayy? Certificate of Participation',
    issuer: 'KadaKareer · MSU-IIT College of Computer Studies – SC',
    date: 'October 29, 2026',
    image: '/certificates/TECH/kadakareer-ai-eyy-or-ayy-participation.png',
    preview: '/certificates/TECH/kadakareer-ai-eyy-or-ayy-participation.png',
    sortDate: '2026-10-29',
    category: 'Hackathon & AI',
  },
  {
    name: 'Show Your U: Interview Workshop',
    issuer: 'OJT Connect',
    date: 'October 24, 2026',
    image: '/certificates/TECH/show-your-u-interview-workshop.pdf',
    preview: '/certificates/previews/show-your-u-interview-workshop.jpg',
    sortDate: '2026-10-24',
    category: 'Professional Dev',
  },
  {
    name: 'MSU-IIT Official Certificate of Registration & Enrolment',
    issuer: 'Office of the Institute Registrar, MSU-IIT',
    date: '2023 – Present',
    image: '/certificates/OTHERS/msuiit-certificate-of-registration.pdf',
    preview: '/certificates/previews/msuiit-certificate-of-registration.jpg',
    sortDate: '',
    category: 'Academic Records',
  },
  {
    name: 'Startup Basics 101',
    issuer: 'iDEYA: Center of Innovation and Technopreneurship, MSU-IIT',
    date: 'September 24, 2026',
    image: '/certificates/TECH/startup-basics-101.pdf',
    preview: '/certificates/previews/startup-basics-101.jpg',
    sortDate: '2026-09-24',
    category: 'Technopreneurship',
  },
  {
    name: 'IEEE Sumpai Hackathon 2026',
    issuer: '1st floor, CCS Building, ICTD, MSU-IIT, Iligan City',
    date: 'September 14, 2026',
    image: '/certificates/TECH/ieee-sumpai-hackathon-2026.jpg',
    preview: '/certificates/TECH/ieee-sumpai-hackathon-2026.jpg',
    sortDate: '2026-09-14',
    category: 'Hackathon & AI',
  },
  {
    name: 'AI Career Readiness Training',
    issuer: 'ICT 3D, CCS Building, MSU-IIT, Iligan City',
    date: 'August 20, 2026',
    image: '/certificates/TECH/AI Career Readiness Training.png',
    preview: '/certificates/TECH/AI Career Readiness Training.png',
    sortDate: '2026-08-20',
    category: 'Edge AI & Professional',
  },
  {
    name: 'Quantum Circuits as Pictures: An Introduction to ZX Calculus',
    issuer: 'Zoom Meeting, Webinar Series',
    date: 'March 20, 2026',
    image: '/certificates/TECH/Quantum Circuits as Pictures_ An Introduction to ZX Calculus.pdf',
    preview: '/certificates/previews/Quantum Circuits as Pictures_ An Introduction to ZX Calculus.jpg',
    sortDate: '2026-03-20',
    category: 'Quantum Computing',
  },
  {
    name: 'Permaculture Webinar "From Code to Crops"',
    issuer: 'Zoom Meeting, Webinar Series',
    date: 'December 22, 2025',
    image: '/certificates/TECH/Permaculture Webinar \u201cFrom Code to Crops\u201d.png',
    preview: '/certificates/TECH/Permaculture Webinar “From Code to Crops”.png',
    sortDate: '2025-12-22',
    category: 'Smart Agriculture & IoT',
  },
  {
    name: 'TechShowcase 2025 Innovation in Application Development and Emerging Technologies',
    issuer: 'PRISM Mini theater, MSU-IIT, Iligan City',
    date: 'December 17, 2025',
    image: '/certificates/TECH/techshowcase-2025.jpg',
    preview: '/certificates/TECH/techshowcase-2025.jpg',
    sortDate: '2025-12-17',
    category: 'Innovation Award',
  },
  {
    name: 'my.ComApps Technology Symposium and Exhibit on RT-Thread Based Technology',
    issuer: '4th floor CCS Building, MSU-IIT, Iligan City',
    date: 'November 24-25, 2025',
    image: '/certificates/TECH/my-comapps-tech-symposium.jpg',
    preview: '/certificates/TECH/my-comapps-tech-symposium.jpg',
    sortDate: '2025-11-25',
    category: 'RTOS & Embedded',
  },
  {
    name: 'Seize Your Opportunity Internships and OJTs Workshop!',
    issuer: 'ICT 3D, CCS Building, MSU-IIT, Iligan City',
    date: 'November 24, 2025',
    image: '/certificates/TECH/Seize Your Opportunity Internships and OJTs Workshop!.png',
    preview: '/certificates/TECH/Seize Your Opportunity Internships and OJTs Workshop!.png',
    sortDate: '2025-11-24',
    category: 'Professional Dev',
  },
  {
    name: 'Statistics: Bridging Gaps For Every Juan in the Digital Age',
    issuer: 'Department of Mathematics and Statistics, MSU-IIT',
    date: 'October 2023',
    image: '/certificates/OTHERS/statistics-bridging-gaps-digital-age.pdf',
    preview: '/certificates/previews/statistics-bridging-gaps-digital-age.jpg',
    sortDate: '2023-10',
    category: 'Data & Analytics',
  },
  {
    name: 'Software Freedom Day 2023',
    issuer: 'CCS Building, MSU-IIT, Iligan City',
    date: 'September 16, 2023',
    image: '/certificates/TECH/Software Freedom Day 2023.png',
    preview: '/certificates/TECH/Software Freedom Day 2023.png',
    sortDate: '2023-09-16',
    category: 'Open Source',
  },
  {
    name: 'MSU-IIT SASE 2023 Official Admission & Acceptance',
    issuer: 'Mindanao State University – IIT Admissions',
    date: 'August 2023',
    image: '/certificates/OTHERS/msuiit-sase-admission-acceptance.pdf',
    preview: '/certificates/previews/msuiit-sase-admission-acceptance.jpg',
    sortDate: '2023-08',
    category: 'Academic Merit',
  },
  {
    name: 'TUKISayod Research & Academic Symposium',
    issuer: 'MSU-IIT Research Colloquium Series',
    date: '2023',
    image: '/certificates/OTHERS/tukisayod-certificate-of-participation.pdf',
    preview: '/certificates/previews/tukisayod-certificate-of-participation.jpg',
    sortDate: '2023',
    category: 'Research Colloquium',
  },
  {
    name: 'DMS National Statistics Month Webinar Series',
    issuer: 'Department of Mathematics & Statistics (DMS)',
    date: '2023',
    image: '/certificates/OTHERS/dms-statistics-webinar-participation.pdf',
    preview: '/certificates/previews/dms-statistics-webinar-participation.jpg',
    sortDate: '2023',
    category: 'Data & Analytics',
  },
  {
    name: 'Academic Honors Recognition (Grade 11)',
    issuer: 'MSU-IIT Integrated Developmental School',
    date: '2022 – 2023',
    image: '/certificates/OTHERS/ids-academic-honor-g11.pdf',
    preview: '/certificates/previews/ids-academic-honor-g11.jpg',
    sortDate: '2023',
    category: 'Academic Honors',
  },
  {
    name: 'TEENPRENEUR 2021 Business & Innovation Bootcamp',
    issuer: 'Youth Entrepreneurship Program & Mentorship',
    date: '2021',
    image: '/certificates/OTHERS/teenpreneur-2021.pdf',
    preview: '/certificates/previews/teenpreneur-2021.jpg',
    sortDate: '2021',
    category: 'Technopreneurship',
  },
]

export const certifications = [...certificateEntries].sort((a, b) => b.sortDate.localeCompare(a.sortDate))

export const leadership = [
  {
    role: 'College of Computer Studies Executive Council',
    organization: 'Sports & Development Affairs – Undersecretary',
    period: 'Aug 2025 – May 2026',
    description: 'Directed student engagement, inter-collegiate tournaments, and technical community sports initiatives at MSU-IIT.',
  },
  {
    role: 'Titans Esports',
    organization: 'Mobile Legends: Bang Bang Team Captain',
    period: '2021 – 2023',
    description: 'Competitive tactical leadership, communication orchestration, and high-pressure team execution in regional tournaments.',
  },
]

export const skillGroups = [
  {
    category: 'Programming & automation',
    tag: 'Languages',
    skills: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'Bash', 'AVR Assembly', 'PLC ladder logic'],
  },
  {
    category: 'Web & development tools',
    tag: 'Application development',
    skills: ['React', 'Next.js', 'Node.js', 'Flutter', 'PostgreSQL / Supabase', 'SQLite', 'Git', 'Linux', 'Android SDK'],
  },
  {
    category: 'AI & computer vision',
    tag: 'Applied AI',
    skills: ['YOLOv8n', 'OpenCV', 'MediaPipe', 'Edge Impulse', 'Roboflow', 'Model quantization'],
  },
  {
    category: 'Embedded systems & RTOS',
    tag: 'Firmware & hardware',
    skills: ['STM32', 'ESP32 / ESP32-P4', 'AVR', 'Renesas RA6M3', 'FreeRTOS', 'RT-Thread', 'PCB layout', 'Soldering', 'Hardware debugging'],
  },
  {
    category: 'Interfaces & protocols',
    tag: 'Connectivity',
    skills: ['I2C', 'SPI', 'UART', 'CAN', 'MQTT', 'HTTP / REST', 'WebSockets'],
  },
  {
    category: 'Languages',
    tag: 'Spoken',
    skills: ['English', 'Filipino', 'Cebuano'],
  },
]

export type ProjectCategory =
  | 'Artificial Intelligence / Machine Learning'
  | 'Embedded Systems / IoT'
  | 'Research & Academic'
  | 'Web Development'

export const projectCategories: ProjectCategory[] = [
  'Web Development',
  'Artificial Intelligence / Machine Learning',
  'Embedded Systems / IoT',
  'Research & Academic',
]

export type Project = {
  title: string
  date?: string
  dateLabel?: 'Repository created' | 'Showcased' | 'Repository history begins'
  dateSource?: string
  dateEvidence?: string
  featured?: boolean
  pinned?: boolean
  outcome?: string
  sourceNote?: string
  category: ProjectCategory
  role?: string
  description: string
  longDescription: string
  features: string[]
  image: string
  favicon?: string
  tags: string[]
  demo: string
  demoLabel?: string
  repo: string
  repoLabel?: string
  badge?: string
  telemetrySpec?: {
    target: string
    protocol: string
    latency?: string
    clockSpeed?: string
    memoryFootprint?: string
  }
  codeSnippet?: {
    filename: string
    language: string
    code: string
  }
  architectureFlow?: string[]
}

const repositoryFirstProjectTitles = new Set([
  'Microcontroller-Based Automated Feedback System',
  'MP-Detect — Microplastic Detection & Quantification GUI',
  'BCA182 Multisensor Room Monitor',
  'Snake OS: Embedded Interactive HMI Game',
])

export function projectPrimaryLink(project: Project): { href: string; label: string } | null {
  const hasProjectRepository = project.repo && project.repo !== '#' && project.repo !== 'https://github.com/Joal0816'
  if (repositoryFirstProjectTitles.has(project.title) && project.repo && project.repo !== '#') {
    return { href: project.repo, label: project.repoLabel || 'GitHub repository' }
  }
  if (project.demo && project.demo !== '#') {
    return { href: project.demo, label: project.demoLabel || 'Project page' }
  }
  if (hasProjectRepository) {
    return { href: project.repo, label: project.repoLabel || 'GitHub repository' }
  }
  return null
}

const projectEntries: Project[] = [
  {
    title: 'TerraImpact — NASA Space Apps 2026',
    date: '2026-11-14',
    dateLabel: 'Showcased',
    dateSource: '/certificates/TECH/nasa-space-apps-2026.jpg',
    featured: true,
    outcome:
      'Built for the NASA Space Apps Challenge Iligan City 2026 and recognized with a Certificate of Recognition for active participation.',
    category: 'Research & Academic',
    role: 'Full-Stack & Geospatial Data Developer',
    badge: 'NASA Space Apps 2026',
    description:
      'A satellite-observation dashboard for exploring vegetation greenness and land surface temperature around a developing data-center park in Kulai, Johor, Malaysia.',
    longDescription:
      'TerraImpact is a static Next.js research dashboard built for the NASA Space Apps Challenge Iligan City 2026. It presents matched 2018–2025 NASA satellite observations for three mapped areas, using AppEEARS HLS Landsat NDVI for vegetation greenness and Landsat 8/9 Collection 2 Level 2 exports for land surface temperature. A separate scenario planner explores hypothetical development footprints; the dashboard labels those scenarios as assumptions rather than observations or forecasts.',
    features: [
      'Matched 2018–2025 NASA satellite observations for vegetation greenness and land surface temperature across three mapped areas.',
      'Interactive Leaflet map, observation charts, and a hypothetical development-scenario planner.',
      'Separate CSV/JSON import tool for annual records, with imported values labeled unverified.',
      'Methodology and source documentation distinguish measured observations from hypothetical scenarios.',
    ],
    image: '/projects/nasa-space-apps.png',
    favicon: '/icons/projects/nasa-space-apps.png',
    tags: ['Next.js', 'React', 'TypeScript', 'Leaflet', 'NASA Earth Data', 'Geospatial', 'Recharts'],
    demo: 'https://terraimpact.joalvergs.tech',
    demoLabel: 'Live Dashboard',
    repo: 'https://github.com/Joal0816/nasa-space-competition',
    repoLabel: 'GitHub Repo',
    architectureFlow: [
      'NASA AppEEARS & Landsat observations',
      'Committed CSV and metadata',
      'Next.js static dashboard',
      'Leaflet map and charts',
      'Hypothetical scenario planner',
    ],
  },
  {
    title: 'ParcelSense AI',
    featured: true,
    pinned: true,
    category: 'Artificial Intelligence / Machine Learning',
    badge: 'Prototype · Field Desk live',
    description: 'An offline package-motion classifier for an intended STM32/RT-Thread target, with a separate web desk for reviewing and evaluating CSV data.',
    longDescription: 'ParcelSense AI classifies package motion as Stable, Normal Handling, or Rough Handling. Its embedded inference path targets the RT-Spark STM32F407ZGT6 with RT-Thread. The separately hosted Field Desk is a Vite/React/TypeScript app for reviewing and evaluating CSV data; it does not demonstrate connected embedded inference. Hardware execution and classifier performance on physical devices have not been verified.',
    features: [
      'Three documented package-motion classes: Stable, Normal Handling, and Rough Handling.',
      'Embedded inference path intended for an RT-Spark STM32F407ZGT6 target.',
      'Python data-processing, training, and model-export workflow.',
      'Separate Field Desk PWA for CSV review and evaluation.',
    ],
    image: '/placeholder.svg',
    favicon: '/icons/projects/parcelsense-ai.png',
    tags: ['Python', 'RT-Thread', 'STM32F407', 'Embedded ML', 'Vite', 'React', 'TypeScript'],
    demo: 'https://parcelsense.joalvergs.tech/',
    demoLabel: 'Open Field Desk',
    repo: 'https://github.com/Joal0816/parcelsense-ai',
    repoLabel: 'GitHub Repo',
  },
  {
    title: 'LabSentinel — BCA182 Project 2',
    featured: true,
    pinned: true,
    category: 'Embedded Systems / IoT',
    badge: 'Simulator verified · hardware pending',
    description: 'A lab-station monitoring and indicator-control prototype designed for an STM32F407, with a FreeRTOS firmware plan, MQTT gateway, and browser dashboard.',
    longDescription: 'LabSentinel combines an intended RT-Spark STM32F407 station, sensor monitoring, indicator control, an MQTT gateway, and a browser dashboard. The simulator path and dashboard are documented and the public demo uses fixture data. Physical board operation, sensor readings, firmware Wi-Fi/MQTT, GPIO, and hardware control have not been verified.',
    features: [
      'Dashboard and simulator path for lab-station status and indicator control.',
      'Planned sensor set includes AHT10, AP3216C, and ICM20608 devices.',
      'Documented stack includes STM32Cube HAL/LL, FreeRTOS, FastAPI, MQTT, InfluxDB, Grafana, and a React/Vite dashboard.',
      'Public demo is fixture-only and is not connected to physical hardware.',
    ],
    image: '/projects/labsentinel-simulated.png',
    tags: ['STM32F407', 'FreeRTOS', 'MQTT', 'FastAPI', 'InfluxDB', 'Grafana', 'React', 'Vite'],
    demo: 'https://labsentinel.vercel.app',
    demoLabel: 'Open Simulator Demo',
    repo: 'https://github.com/Joal0816/labsentinel-bca182-project2',
    repoLabel: 'GitHub Repo',
    sourceNote: 'The screenshot and hosted demo show simulated data; physical hardware validation is pending.',
  },
  {
    title: 'Monitor — Smart Baby Monitoring System',
    pinned: true,
    category: 'Embedded Systems / IoT',
    badge: 'Educational prototype · sample mode',
    description: 'An educational monitoring prototype with a sample browser dashboard, an optional audio-classification path, and a native Android interface.',
    longDescription: 'The project documents an STM32F407/FreeRTOS firmware foundation, a Python FastAPI and SQLite backend, an optional YAMNet audio-classification path, and a Kotlin/Jetpack Compose Android app. The public dashboard runs in sample mode and the backend is not hosted. Firmware peripherals are pending board verification.',
    features: [
      'Browser dashboard with sample readings, history, trends, and event acknowledgements.',
      'Documented FastAPI/SQLite service and optional YAMNet audio classification.',
      'Native Android screens built with Kotlin and Jetpack Compose.',
      'Prototype status is explicit; no live backend or verified hardware path is presented.',
    ],
    image: '/placeholder.svg',
    favicon: '/icons/projects/monitor.svg',
    tags: ['STM32F407', 'FreeRTOS', 'FastAPI', 'SQLite', 'YAMNet', 'Kotlin', 'Jetpack Compose'],
    demo: 'https://monitor.joalvergs.tech',
    demoLabel: 'Open Sample Dashboard',
    repo: 'https://github.com/Joal0816/Project-1-smart-baby-monitoring-system',
    repoLabel: 'GitHub Repo',
    sourceNote: 'This is an educational prototype, not a medical or safety-certified device and not a replacement for adult supervision.',
  },
  {
    title: 'CMU Assessment Hub',
    pinned: true,
    category: 'Research & Academic',
    badge: 'Academic pilot · fictional data',
    description: 'A single-course instructor pilot for importing objective scores, reviewing rubric-based essay feedback, and calculating and exporting grades with transparent weighting.',
    longDescription: 'The Vite/React/TypeScript pilot supports CSV score import, rubric-based essay review, weighted grade calculation, approval, and CSV export. It uses fictional sample records and versioned browser-local storage. It has no backend or accounts, does not automatically grade essays or submit grades, and has no verified ZipGrade compatibility.',
    features: [
      'Imports objective assessment scores from CSV.',
      'Supports rubric-scored essay feedback and instructor review.',
      'Shows weighted grade calculations before approval and CSV export.',
      'Uses fictional records in browser-local storage for the pilot.',
    ],
    image: '/projects/cmu-assessment-hub.png',
    tags: ['Vite', 'React', 'TypeScript', 'CSV', 'Assessment workflow'],
    demo: 'https://cmu-assessment-hub.joalvergs.tech',
    demoLabel: 'Open Academic Pilot',
    repo: '',
    sourceNote: 'No GitHub repository was found during discovery. The pilot uses fictional sample data.',
  },
  {
    title: 'UNICHAT — Anonymous Campus 1-on-1 Chat',
    date: '2026-10-30',
    dateLabel: 'Repository history begins',
    dateEvidence: 'Earliest commit in local repository history.',
    outcome: 'Installable campus chat platform gated by university email authentication with real-time transactional matchmaking.',
    category: 'Web Development',
    role: 'Full-Stack & Systems Architect',
    badge: 'Live Campus PWA',
    description:
      'University-exclusive, random one-on-one text chat web app gated by verified student email domains, with real-time transactional matching and strict privacy isolation.',
    longDescription:
      'Architected and built UNICHAT, an installable, privacy-centric one-on-one text chat web application designed for university communities (starting with MSU-IIT). Implemented strict institutional email domain gating (@g.msuiit.edu.ph) via Supabase Auth and Google OAuth, transactional PostgreSQL matchmaking RPCs with concurrency-safe advisory locks, incremental state synchronization, and an MFA-protected staff moderation suite with audited evidence handling.',
    features: [
      'Campus-exclusive email authentication enforcing verified @g.msuiit.edu.ph domains.',
      'Transactional PostgreSQL matchmaking RPCs with mutual block exclusion and strict pseudonym isolation.',
      'Real-time bidirectional message streaming with incremental delta sync and 60-second lease heartbeats.',
      'Staff moderation dashboard requiring multi-factor authentication (AAL2) with tamper-evident audit trails.',
    ],
    image: '/projects/unichat.png',
    favicon: '/icons/projects/unichat.png',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Realtime', 'PWA', 'Tailwind CSS'],
    demo: 'https://unichat.studentio.xyz',
    demoLabel: 'Live Platform',
    repo: '',
    telemetrySpec: {
      target: 'Vercel Edge + Supabase DB',
      protocol: 'WSS / PostgreSQL RPCs',
      latency: '< 45ms Match Latency',
      clockSpeed: 'Serverless Realtime Node',
      memoryFootprint: 'Zero-Leak Partner State',
    },
    codeSnippet: {
      filename: 'chat-sync.ts',
      language: 'typescript',
      code: `export function mergeChatState(current: ChatState | null, incoming: ChatState, now = Date.now()) {
  if (!incoming.session) return incoming;
  const retained = !incoming.messages_reset && current?.session?.id === incoming.session.id
    ? current.session.messages : [];
  const messages = new Map([...retained, ...incoming.session.messages]
    .filter(msg => Date.parse(msg.created_at) > now - 86_400_000)
    .map(msg => [msg.id, msg]));

  return {
    ...incoming,
    session: {
      ...incoming.session,
      messages: [...messages.values()]
        .sort((a, b) => (BigInt(a.id) < BigInt(b.id) ? -1 : 1))
        .slice(-500)
    }
  };
}`,
    },
    architectureFlow: [
      'Institutional Domain Gating (@g.msuiit.edu.ph)',
      'Transactional Matchmaking Queue (RPCs)',
      'Realtime Channel Notification Stream',
      'Pseudonymous Incremental State Sync',
      'MFA-Protected Staff Moderation Audit',
    ],
  },
  {
    title: 'S.L.I.D.E. — Landslide Monitoring & Risk Indication',
    date: '2026-10-17',
    dateLabel: 'Repository created',
    outcome: 'Field-ready PWA dashboard tracking real-time ground tilt, soil moisture, and rainfall with offline resilience.',
    dateSource: 'https://github.com/SLIDE-full-soure-codes/SLIDE-dashboard',
    category: 'Embedded Systems / IoT',
    role: 'Lead Frontend & Telemetry Dashboard Engineer',
    badge: 'Live Telemetry PWA',
    description:
      'Responsive progressive web app for the Soil Movement Landslide Indication and Detection system, tracking slope tilt, soil moisture, and rainfall intensity.',
    longDescription:
      'Engineered a responsive progressive web application (PWA) prototype for the S.L.I.D.E. (Soil Movement Landslide Indication and Detection) field monitoring network. Provides field-ready telemetry tracking for ground tilt, soil saturation, rain intensity, and environmental metrics across landslide-prone slopes. Features offline application-shell caching, threshold-breach alert notifications, historical telemetry charts, and monitoring site diagnostics.',
    features: [
      'Real-time telemetry tracking for soil moisture (%), ground tilt (°), and rainfall intensity (mm/h).',
      'Progressive Web App (PWA) with offline shell caching, standalone mode, and network status monitoring.',
      'Threshold breach alert system with categorized watch levels and event log modal.',
      'Responsive SVG sensor trend charts spanning 24-hour, 7-day, and 30-day monitoring periods.',
    ],
    image: '/projects/slide-dashboard.png',
    favicon: '/icons/projects/slide.png',
    tags: ['PWA', 'Telemetry', 'IoT', 'Landslide Monitoring', 'JavaScript', 'Responsive Design'],
    demo: 'https://slide.joalvergs.tech',
    demoLabel: 'Live Platform',
    repo: 'https://github.com/SLIDE-full-soure-codes/SLIDE-dashboard',
    repoLabel: 'GitHub Repo',
    telemetrySpec: {
      target: 'S.L.I.D.E. Field Station 04',
      protocol: 'PWA / Service Worker / REST',
      latency: '< 50ms Edge Response',
      clockSpeed: 'Solar-Powered Field Node',
      memoryFootprint: 'Offline Cache Shell',
    },
    codeSnippet: {
      filename: 'sw.js',
      language: 'javascript',
      code: `const CACHE_NAME = 'slide-shell-v1.2.1';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './assets/slide-logo.png',
  './assets/icon-192.png',
];

self.addEventListener('fetch', (event) => {
  if (new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(event.request, { cache: 'no-cache' });
      if (response.ok) await cache.put(event.request, response.clone());
      return response;
    } catch {
      const cached = await cache.match(event.request);
      if (cached) return cached;
    }
  })());
});`,
    },
    architectureFlow: [
      'Field Inclinometer & Soil Moisture Sensors',
      'Station 04 GSM Solar Node',
      'Edge Telemetry Ingestion',
      'S.L.I.D.E. Service Worker Cache',
      'Responsive Field Monitor Dashboard',
    ],
  },
  {
    title: 'Vault — Personal Expense & Family Sanctuary PWA',
    date: '2026-10-09',
    dateLabel: 'Repository history begins',
    dateEvidence: 'Earliest commit in local repository history.',
    outcome: 'Offline-first financial analytics PWA with automated SMS parsing and client-side encryption.',
    category: 'Web Development',
    role: 'Lead Full-Stack & PWA Architect',
    badge: 'In Progress',
    description:
      'Offline-first personal expense tracker, family planner, and financial analytics Progressive Web App with local encryption and cloud sync.',
    longDescription:
      'Engineered Vault, an offline-first financial sanctuary and family planner Progressive Web Application (PWA). Features instant transaction logging, GCash SMS quick parsing, categorized spending analytics, budget envelope thresholds, multi-device sync, and private family milestone tracking with zero third-party data tracking.',
    features: [
      'Offline-first Progressive Web App (PWA) with background sync and standalone installation.',
      'Automated SMS and transaction text parsing for rapid expense categorization.',
      'Dynamic budget visualization charts and monthly envelope surplus indicators.',
      'Dual-layer security with PIN protection and localized client-side encryption.',
    ],
    image: '/projects/vault.png',
    favicon: '/icons/projects/vault.svg',
    tags: ['PWA', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Offline-First'],
    demo: 'https://vault.joalvergs.tech',
    demoLabel: 'Live Platform (In Progress)',
    repo: '',
    telemetrySpec: {
      target: 'PWA / Vite + LocalStorage',
      protocol: 'Service Worker / CacheAPI',
      latency: '< 16ms Local Query',
      clockSpeed: 'Client-Side Offline Engine',
      memoryFootprint: 'Offline Cache Shell',
    },
    codeSnippet: {
      filename: 'sw.ts',
      language: 'typescript',
      code: `const CACHE_NAME = 'vault-pwa-v1.4.0';
const STATIC_ASSETS = ['/', '/index.html', '/manifest.webmanifest', '/favicon.svg'];

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});`,
    },
    architectureFlow: [
      'Encrypted Local Storage',
      'GCash SMS Regex Parser',
      'Dynamic Budget Analytics',
      'PWA Offline Service Worker',
      'Sanctuary Financial Dashboard',
    ],
  },
  {
    title: 'Pulse — Unified Observability & Telemetry Radar',
    date: '2026-10-07',
    dateLabel: 'Repository created',
    outcome: 'Unified real-time observability telemetry network tracking live visitors, lifetime impressions, and deployment health across all web applications.',
    dateSource: 'https://github.com/Joal0816/pulse',
    category: 'Web Development',
    role: 'Lead Full-Stack & Telemetry Systems Architect',
    badge: 'Live Telemetry Platform',
    description:
      'Production-grade observability and telemetry radar monitoring real-time visitors, domain traffic metrics, and system uptime across web applications with serverless PostgreSQL and automated webhook alerts.',
    longDescription:
      'Engineered a high-performance, real-time observability and visitor analytics platform for live portfolio applications. Integrates lightweight zero-cookie client tracking, Neon serverless PostgreSQL for organic metrics persistence, automated visitor geolocation and user-agent parsing, instant webhook dispatchers for alert routing, and a live radar dashboard rendering real-time concurrent sessions and historical traffic telemetry.',
    features: [
      'Zero-dependency client telemetry beacon with privacy-centric session tracking.',
      'Serverless Neon PostgreSQL backend for deterministic analytics persistence.',
      'Real-time traffic radar dashboard displaying active sessions and domain distribution.',
      'Automated multi-channel webhook dispatching for visitor event notifications.',
    ],
    image: '/projects/pulse.png',
    favicon: '/icons/projects/pulse.png',
    tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'Neon', 'Telemetry', 'Observability', 'Webhooks'],
    demo: 'https://pulse.joalvergs.tech',
    demoLabel: 'Live Platform',
    repo: 'https://github.com/Joal0816/pulse',
    repoLabel: 'GitHub Repo',
    telemetrySpec: {
      target: 'Vercel Edge + Neon DB',
      protocol: 'HTTPS / REST / Webhooks',
      latency: '< 35ms Edge Ingestion',
      clockSpeed: 'Serverless Edge Node',
      memoryFootprint: 'Zero-Cookie Beacon',
    },
    codeSnippet: {
      filename: 'tracker.ts',
      language: 'typescript',
      code: `export async function recordVisitorTelemetry(req: Request) {
  const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
  const ua = req.headers.get('user-agent') || 'Unknown';
  const parsed = parseUserAgent(ua);
  
  await sql\`INSERT INTO visitor_telemetry (ip_hash, browser, os, domain, timestamp)
            VALUES (\${hashIp(ip)}, \${parsed.browser}, \${parsed.os}, \${req.headers.get('host')}, NOW())\`;
  await dispatchSlackWebhook({ ip: hashIp(ip), browser: parsed.browser });
}`,
    },
    architectureFlow: [
      'Client Telemetry Beacon (p.js)',
      'Vercel Edge API Ingestion',
      'User-Agent & Geo Parser',
      'Neon PostgreSQL Serverless',
      'Live Pulse Radar Dashboard',
    ],
  },

  {
    title: 'O.I.N.K. — Swine Thermal Fever Surveillance',
    favicon: '/icons/projects/oink.png',
    sourceNote: 'The source repository is private. You can explore the live platform.',
    date: '2026-09-27',
    dateLabel: 'Repository created',
    featured: true,
    outcome: 'Thermal readings stream from an ESP32 to an OpenCV pipeline and Flutter dashboard.',
    dateSource: 'https://github.com/Joal0816/oink',
    category: 'Embedded Systems / IoT',
    role: 'Lead Firmware & Edge CV Developer',
    badge: 'Live Telemetry System',
    description:
      'Continuous thermal screening pipeline utilizing an MLX90640 32x24 IR array on ESP32 streaming to edge CV inference and a live Flutter telemetry dashboard.',
    longDescription:
      'Engineered an automated non-invasive fever surveillance system for livestock biosecurity. Streams real-time 768-pixel thermal heatmaps from an MLX90640 sensor over ESP32 Wi-Fi to an edge laptop processing pipeline. Employs OpenCV false-color visualization, radiometric temperature calibration, and automated febrile threshold triggers with cross-platform Flutter Web/Android telemetry monitoring.',
    features: [
      'MLX90640 32x24 (768-pixel) thermal matrix streaming at 4-8 Hz over ESP32 Wi-Fi.',
      'Edge OpenCV radiometric calibration, isotherm filtering, and thermal heatmaps.',
      'Automated febrile state classification triggers for early swine illness intervention.',
      'Full cross-platform telemetry monitoring deployed live via Flutter Web and Android.',
    ],
    image: '/projects/oink-system.png',
    tags: ['ESP32', 'MLX90640', 'Thermal Imaging', 'Flutter', 'OpenCV', 'IoT Telemetry'],
    demo: 'https://oink.joalvergs.tech',
    demoLabel: 'Live Platform',
    repo: '',
    repoLabel: 'GitHub Repo',
    telemetrySpec: {
      target: 'ESP32-WROOM-32',
      protocol: 'I2C / Wi-Fi UDP Stream',
      latency: '< 120ms pipeline',
      clockSpeed: '240 MHz Dual-Core',
      memoryFootprint: '520 KB SRAM',
    },
    codeSnippet: {
      filename: 'mlx90640_telemetry.c',
      language: 'c',
      code: `void vTaskThermalAcquire(void *pvParameters) {
  float frame[768];
  for(;;) {
    if (mlx90640_get_frame_data(MLX_I2C_ADDR, frame) == ESP_OK) {
      calibrate_radiometry(frame, &g_telemetry.max_temp);
      if (g_telemetry.max_temp > FEVER_THRESHOLD_C) {
        gpio_set_level(ALARM_PIN, 1);
        send_udp_fever_packet(&g_telemetry);
      }
    }
    vTaskDelay(pdMS_TO_TICKS(125)); // 8 Hz acquisition
  }
}`,
    },
    architectureFlow: [
      'MLX90640 32x24 Sensor',
      'I2C 400kHz DMA Bus',
      'ESP32 FreeRTOS Kernel',
      'UDP Wi-Fi Streamer',
      'OpenCV False-Color & Flutter App',
    ],
  },
  {
    title: 'Agap AI — Multimodal Emergency Triage Platform',
    sourceNote: 'The source repository is currently unavailable.',
    date: '2026-09-14',
    favicon: '/icons/projects/agapai.png',
    dateLabel: 'Showcased',
    outcome: 'Developed during IEEE Sumpai Hackathon 2026 to turn emergency calls into structured dispatch information.',
    dateSource: '/certificates/TECH/ieee-sumpai-hackathon-2026.jpg',
    category: 'Artificial Intelligence / Machine Learning',
    role: 'Lead Full-Stack & AI Systems Architect — IEEE Sumpai Hackathon 2026',
    badge: 'IEEE Hackathon 2026',
    description:
      'Emergency response platform translating panicked SOS voice calls into structured responder situational intelligence and real-time GIS dispatch queues.',
    longDescription:
      'Developed during the IEEE Sumpai Hackathon 2026, Agap AI addresses 911/emergency dispatch bottlenecks during natural disasters and mass-casualty incidents. Uses multimodal speech-to-text and NLP extraction to turn unstructured audio calls into immediate dispatch telemetry: geolocation extraction, injury severity grading, hazard categorization, and interactive geospatial mapping for rapid response teams.',
    features: [
      'Multimodal SOS ingestion transforming frantic voice calls into structured incident logs.',
      'NLP extraction for automated caller geolocation, injury severity, and danger levels.',
      'Real-time GIS emergency dispatch map with instant priority queue ordering.',
      'Designed for extreme low-bandwidth resiliency during regional network disruptions.',
    ],
    image: '/projects/agap-ai.jpg',
    tags: ['Next.js', 'TypeScript', 'AI / NLP', 'GIS Mapping', 'Speech-to-Text', 'Hackathon'],
    demo: 'https://agapai.joalvergs.tech',
    demoLabel: 'Live Platform',
    repo: '',
    repoLabel: 'GitHub Repo',
    telemetrySpec: {
      target: 'Next.js 15 & AI Engine',
      protocol: 'WebSockets / REST',
      latency: 'Sub-second NLP parsing',
      clockSpeed: 'Multi-Core Edge Host',
      memoryFootprint: 'V8 Isolate / 64MB',
    },
    codeSnippet: {
      filename: 'emergency_nlp_triage.ts',
      language: 'typescript',
      code: `export async function classifySosPayload(audioBuffer: ArrayBuffer) {
  const transcript = await whisperEdgeInference(audioBuffer);
  const triage = await nlpEngine.extractTelemetry({
    text: transcript,
    entities: ['injury_severity', 'gps_coordinates', 'hazard_type'],
  });
  await broadcastGisPriorityQueue(triage);
  return { status: 'DISPATCHED', priority: triage.priorityScore };
}`,
    },
    architectureFlow: [
      'Caller Audio Stream',
      'Whisper Edge ASR',
      'NLP Triage Classifier',
      'GIS Geospatial Map',
      'First Responder Dispatch',
    ],
  },
  {
    title: 'BCA182 Multisensor Room Monitor',
    date: '2026-09-14',
    favicon: '/icons/projects/room-monitor.svg',
    dateLabel: 'Repository created',
    featured: true,
    outcome: 'Published on Hackster.io with technical schematics and 33 unit tests.',
    dateSource: 'https://github.com/Joal0816/BCA182-RoomMonitor',
    category: 'Embedded Systems / IoT',
    role: 'Firmware & Systems Engineer',
    badge: 'Hackster.io Published',
    description:
      'Real-time environmental telemetry system built on STM32 ARM Cortex-M3 (Blue Pill) running a 5-task FreeRTOS architecture with SSD1306 OLED and rotary encoder.',
    longDescription:
      'Architected a deterministic environmental monitoring workstation running FreeRTOS on the STM32F103C8T6 (Blue Pill). Employs a pre-emptive 5-task priority structure for sensor acquisition, SSD1306 OLED graphical rendering, rotary encoder UI navigation, serial logging, and sleep mode management. Validated with 33 unit tests and complete technical schematics published on Hackster.io.',
    features: [
      'Preemptive FreeRTOS 5-task priority kernel on STM32 Cortex-M3 (Blue Pill).',
      'I2C SSD1306 OLED display driver paired with quadrature rotary encoder menu navigation.',
      'Power-saving idle state machine with wake-on-interrupt external triggers.',
      '33 automated unit tests validating sensor queue synchronization and telemetry integrity.',
    ],
    image: '/projects/room-monitor.png',
    tags: ['FreeRTOS', 'STM32 Blue Pill', 'ARM Cortex-M3', 'C', 'I2C/SPI', 'Hackster.io'],
    demo: 'https://www.hackster.io/554910/real-time-multisensor-room-monitoring-system-with-freertos-450a00',
    demoLabel: 'Hackster Writeup',
    repo: 'https://github.com/Joal0816/BCA182-RoomMonitor',
    repoLabel: 'GitHub Repo',
    telemetrySpec: {
      target: 'STM32F103C8T6',
      protocol: 'I2C / Hardware EXTI',
      latency: 'Deterministic 5ms Tick',
      clockSpeed: '72 MHz ARM Cortex-M3',
      memoryFootprint: '20 KB SRAM / 64 KB Flash',
    },
    codeSnippet: {
      filename: 'freertos_scheduler.c',
      language: 'c',
      code: `xTaskCreate(vTaskSensorRead,   "SENS", 128, NULL, 4, &xSensorHandle);
xTaskCreate(vTaskOledDisplay,  "DISP", 256, NULL, 2, &xOledHandle);
xTaskCreate(vTaskEncoderInput, "ENC",  128, NULL, 3, &xEncoderHandle);
xTaskCreate(vTaskSerialLog,    "LOG",  128, NULL, 1, &xLogHandle);

/* Preemptive tick scheduler started */
vTaskStartScheduler();`,
    },
    architectureFlow: [
      'DHT22 & Light Sensors',
      'STM32 EXTI & ADC Timers',
      'FreeRTOS Priority Queues',
      'SSD1306 OLED Rendering',
      'Rotary Encoder HMI',
    ],
  },
  {
    title: 'BCA182 Personal MP3 Player & Tone Sequencer',
    date: '2026-10-02',
    favicon: '/icons/projects/mp3.svg',
    dateLabel: 'Repository created',
    outcome: 'Firmware and RTOS implementation backed by 18 passing unit tests.',
    dateSource: 'https://github.com/Joal0816/BCA182-Lab2-MP3-Player',
    category: 'Embedded Systems / IoT',
    role: 'Firmware & RTOS Engineer',
    badge: '18 Passing Unit Tests',
    description:
      'Multi-threaded FreeRTOS audio sequencer on STM32F407 (RT-Spark) with 240x240 ST7789 IPS LCD, 3-bit binary button decoder, and 12-bit ADC volume control.',
    longDescription:
      'Engineered a deterministic multi-threaded embedded MP3/audio player on the STM32F407ZGT6 (RT-Spark board, ARM Cortex-M4 @ 168MHz) running FreeRTOS. Implemented 3 dedicated tasks with mutex-protected ST7789 IPS LCD rendering, 3-bit binary push-button song decoder with a 5-second countdown confirmation state machine, TIM4 PWM audio note sequencer with 8 polyphonic classical compositions, and 12-bit ADC potentiometer volume modulation. Verified with 18 automated unit tests and cppcheck static analysis.',
    features: [
      'Preemptive 3-thread FreeRTOS task pipeline with mutex-guarded FSMC 8080 ST7789 LCD rendering.',
      '3-bit binary active-low button decoder indexing 8 classical compositions with 5s countdown confirmation.',
      '12-bit ADC potentiometer input with dynamic 0–100% volume modulation.',
      'TIM4 PWM audio frequency generation and 18 passing native unit test suites.',
    ],
    image: '/projects/bca182-mp3.png',
    tags: ['STM32F407', 'FreeRTOS', 'ARM Cortex-M4', 'C', 'PWM Audio', 'ST7789 LCD'],
    demo: 'https://github.com/Joal0816/BCA182-Lab2-MP3-Player',
    demoLabel: 'View Repository',
    repo: 'https://github.com/Joal0816/BCA182-Lab2-MP3-Player',
    repoLabel: 'GitHub Repo',
    telemetrySpec: {
      target: 'STM32F407ZGT6 (RT-Spark)',
      protocol: 'FSMC 8080 / ADC / PWM',
      latency: '1ms Ticker sequencer',
      clockSpeed: '168 MHz Cortex-M4',
      memoryFootprint: '41 KB RAM / 35 KB Flash',
    },
    codeSnippet: {
      filename: 'player_thread_scheduler.c',
      language: 'c',
      code: `xTaskCreate(update_lcd_leds_thread, "LCD_LED", 512, NULL, 2, &xLcdTask);
xTaskCreate(polling_buttons,        "BTN_POLL", 256, NULL, 3, &xBtnTask);
xTaskCreate(adjust_volume,          "VOL_ADC",  256, NULL, 1, &xVolTask);

/* 1ms recurring note ticker + 5s one-shot confirmation timeout */
xTimerCreate("NoteTicker", pdMS_TO_TICKS(1), pdTRUE, 0, vNoteTickerCb);
vTaskStartScheduler();`,
    },
    architectureFlow: [
      '3-bit Push Buttons (PB1-PB3)',
      'FreeRTOS Button Poll & Debounce',
      '5s Confirmation State Machine',
      'TIM4 PWM Tone Sequencer',
      'ST7789 LCD via FSMC Bus',
    ],
  },
  {
    title: 'oddJobs — Hyperlocal Student Workforce Marketplace',
    date: '2026-10-01',
    dateLabel: 'Repository created',
    outcome: 'Campus peer-to-peer errand marketplace connecting university students with verified gigs and micro-tasks.',
    dateSource: 'https://github.com/oddjobs-org/oddjobs',
    category: 'Web Development',
    role: 'Lead Full-Stack Engineer & Product Architect',
    badge: 'Campus Marketplace',
    description:
      'Hyperlocal task marketplace connecting university students with peer errands, academic commissions, and on-demand campus gigs.',
    longDescription:
      'Architected and developed oddJobs, a localized student workforce marketplace tailored for campus ecosystems. Facilitates peer-to-peer task matchmaking, escrow-protected task agreements, direct task-request chat, profile verifications, and instant skill matching to enable students to monetize micro-tasks and skills within university grounds.',
    features: [
      'Hyperlocal marketplace UI with categorized campus micro-tasks and errand routing.',
      'Real-time task posting, bidding, and status tracking workflow.',
      'Mobile-first responsive interface optimized for on-the-go student interactions.',
      'Secure authenticated user profiles with task history and peer reviews.',
    ],
    image: '/projects/oddjobs.png',
    favicon: '/icons/projects/oddjobs.png',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Marketplace', 'Mobile-First'],
    demo: 'https://oddjobs.joalvergs.tech',
    demoLabel: 'Live Platform',
    repo: 'https://github.com/oddjobs-org/oddjobs',
    repoLabel: 'GitHub Repo',
    telemetrySpec: {
      target: 'Next.js Edge Runtime',
      protocol: 'HTTPS / REST API',
      latency: '< 40ms Edge Response',
      clockSpeed: 'Serverless Node Engine',
      memoryFootprint: 'Optimized Edge Bundle',
    },
    codeSnippet: {
      filename: 'task_matcher.ts',
      language: 'typescript',
      code: `export async function matchStudentTasks(skills: string[], campusZone: string) {
  const tasks = await db.tasks.findMany({
    where: {
      zone: campusZone,
      status: 'OPEN',
      tags: { hasSome: skills },
    },
    orderBy: { createdAt: 'desc' },
  });
  return tasks;
}`,
    },
    architectureFlow: [
      'Student Task Request',
      'Zone & Skill Indexing',
      'Peer-to-Peer Match Engine',
      'Escrow Milestone Handler',
      'Mobile-First Student UI',
    ],
  },

  {
    title: 'IoT Human Activity Recognition & Edge Telemetry',
    date: '2026-10-06',
    favicon: '/icons/projects/kinesis.svg',
    dateLabel: 'Repository created',
    dateSource: 'https://github.com/Joal0816/BCA182-Lab3-Activity-Recognition',
    category: 'Artificial Intelligence / Machine Learning',
    role: 'Edge ML & IoT Systems Engineer',
    badge: '99.98% ML Benchmark',
    description:
      'End-to-end edge-to-cloud activity recognition pipeline pairing STM32F407 IMU telemetry with 99.98% accurate logistic regression ML and Kinesis OS PWA.',
    longDescription:
      'Architected an end-to-end intelligent IoT wearable system on STM32F407 with LSM6DSL 6-axis IMU and ISM43362 Wi-Fi streaming coreMQTT telemetry to cloud endpoints. Features a sliding-window temporal feature extractor and logistic regression classifier achieving 99.98% accuracy on the Kaggle Run-or-Walk benchmark, paired with a production-grade Kinesis OS PWA and Android APK deployment.',
    features: [
      '6-axis LSM6DSL IMU motion acquisition streaming over AWS coreMQTT.',
      'Sliding-window temporal feature engineering with 99.98% benchmark classification accuracy.',
      'Serverless TypeScript API ingestion pipeline with Supabase persistence.',
      'Kinesis OS progressive web application with Android Trusted Web Activity APK support.',
    ],
    image: '/projects/activity-recognition.png',
    tags: ['STM32F407', 'TinyML', 'MQTT', 'Edge AI', 'TypeScript', 'IoT Telemetry'],
    demo: 'https://kinesis.joalvergs.tech',
    demoLabel: 'Live Platform',
    repo: 'https://github.com/Joal0816/BCA182-Lab3-Activity-Recognition',
    repoLabel: 'GitHub Repo',
    telemetrySpec: {
      target: 'STM32F407 + LSM6DSL IMU',
      protocol: 'coreMQTT / TLS / Wi-Fi',
      latency: '20ms Inference window',
      clockSpeed: '168 MHz ARM Cortex-M4',
      memoryFootprint: '54 KB SRAM',
    },
    codeSnippet: {
      filename: 'imu_feature_extractor.ts',
      language: 'typescript',
      code: `export function extractTemporalFeatures(window: IMUSample[]): FeatureVector {
  const ax = window.map(s => s.accel_x);
  const ay = window.map(s => s.accel_y);
  const az = window.map(s => s.accel_z);
  return {
    meanAccel: [mean(ax), mean(ay), mean(az)],
    variance: [variance(ax), variance(ay), variance(az)],
    jerk: computeMeanJerk(ax, ay, az),
    dominantFreq: computeFFTPeak(ax),
  };
}`,
    },
    architectureFlow: [
      'LSM6DSL 6-Axis IMU (50Hz)',
      'RT-Spark ISM43362 Wi-Fi Node',
      'AWS coreMQTT Ingestion Pipeline',
      'Temporal Feature Classifier (99.98%)',
      'Kinesis OS PWA & Android TWA',
    ],
  },
  {
    title: 'ARUGA Fall Detection & Inactivity Monitoring',
    date: '2026-10-14',
    favicon: '/icons/projects/aruga.png',
    dateLabel: 'Repository history begins',
    dateEvidence: 'Earliest commit in local repository history.',
    category: 'Artificial Intelligence / Machine Learning',
    role: 'Computer Vision & Edge AI Engineer',
    badge: 'Biomechanical Kinematics',
    description:
      'Zero-dataset real-time computer vision system using 33-point MediaPipe Pose kinematics, spine inclination vectors, and inactivity timers for eldercare safety.',
    longDescription:
      'Engineered an edge computer vision fall-detection and prolonged inactivity monitoring system that bypasses training dataset constraints through direct kinematic vector math. Tracks MediaPipe Pose 33-point skeletal landmarks to calculate vertical centroid drop velocity and spine inclination angles, sounding emergency alerts and updating a live telemetry dashboard upon hazardous immobilization.',
    features: [
      'Deterministic zero-dataset kinematic analysis using MediaPipe Pose 33-point tracking.',
      'Real-time calculation of spine inclination angles and centroid velocity vectors.',
      'Prolonged inactivity timer with automated alert thresholds for elder safety.',
      'Live visual telemetry dashboard with skeleton wireframe overlay and alarm state machine.',
    ],
    image: '/projects/aruga.jpg',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'Kinematics', 'Edge AI', 'Computer Vision'],
    demo: 'https://aruga.joalvergs.tech',
    demoLabel: 'Live Platform',
    repo: '',
    telemetrySpec: {
      target: 'Edge Compute (Python/CV)',
      protocol: 'Real-Time Video Stream',
      latency: '30 FPS Real-Time',
      clockSpeed: 'Zero-Cloud Local Host',
      memoryFootprint: '120 MB RAM',
    },
    codeSnippet: {
      filename: 'kinematic_fall_classifier.py',
      language: 'python',
      code: `def evaluate_kinematic_pose(landmarks, prev_centroid_y, dt):
    spine_vector = landmarks[NOSE] - landmarks[MID_HIP]
    pitch_angle = np.degrees(np.arctan2(spine_vector.y, spine_vector.x))
    drop_velocity = (landmarks[MID_HIP].y - prev_centroid_y) / dt

    if pitch_angle > 65.0 and drop_velocity > 2.8:
        trigger_fall_alarm(pitch_angle, drop_velocity)
        return State.CRITICAL_FALL
    return State.STABLE_AMBULATION`,
    },
    architectureFlow: [
      'Camera Video Feed',
      'MediaPipe 33-pt Skeleton',
      'Spine Vector Calculation',
      'Drop Velocity Thresholding',
      'Emergency Telemetry Alert',
    ],
  },
  {
    title: 'MIOW — MSU-IIT IDS Online Workspace',
    favicon: '/icons/projects/miow.svg',
    category: 'Research & Academic',
    role: 'Full-Stack Developer',
    badge: 'Learning management system · in development',
    description:
      'A learning management system for Junior and Senior High School with student, teacher, and administrator workflows.',
    longDescription:
      'MIOW (MSU-IIT IDS Online Workspace) is a learning management system for Junior and Senior High School. It includes administrator, teacher, and student workflows and uses TanStack Start, Vite, React, TypeScript, Tailwind CSS, and PostgreSQL/Supabase.',
    features: [
      'Administrator workflows for student, teacher, course, announcement, and gradebook management.',
      'Teacher workflows for worksheets, submissions, grading, and attendance.',
      'Student workflows for courses, activities, assignments, grades, and attendance.',
      'Google Docs import for worksheet source material.',
    ],
    image: '/projects/miow-landing.png',
    tags: ['TanStack Start', 'Vite', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Supabase'],
    repo: '',
    demo: '',
  },
  {
    title: 'MP-Detect — Microplastic Detection & Quantification GUI',
    date: '2025-12-01',
    favicon: '/icons/projects/mp-detect.svg',
    dateLabel: 'Showcased',
    dateSource: 'https://github.com/Joal0816/Mp-Detect',
    category: 'Artificial Intelligence / Machine Learning',
    badge: 'Offline desktop application',
    description:
      'A Python desktop GUI for detecting and quantifying microplastics in images and video with ONNX Runtime and OpenCV.',
    longDescription:
      'The public MP-Detect repository documents a Kivy desktop application using ONNX Runtime, OpenCV, and NumPy to process images and video, visualize detections, and export counts and annotated media. The repository documents bright-light and UV illumination workflows. No mobile app, Android APK, TFLite pipeline, or inference benchmark is claimed here.',
    features: [
      'Processes image and video input in a Kivy desktop interface.',
      'Runs ONNX Runtime inference with OpenCV and NumPy image processing.',
      'Supports bright-light and UV illumination workflows.',
      'Exports detection counts, bounding boxes, and annotated media.',
    ],
    image: '/projects/mp-detect.jpg',
    tags: ['Python', 'Kivy', 'ONNX Runtime', 'OpenCV', 'NumPy', 'Computer Vision'],
    demo: '',
    repo: 'https://github.com/Joal0816/Mp-Detect',
    repoLabel: 'GitHub Repo',
  },
  {
    title: 'Barangay Connect Web App',
    date: '2025-12-10',
    favicon: '/icons/projects/barangay.svg',
    dateLabel: 'Repository created',
    featured: true,
    outcome: 'Won 2nd Best Innovation and 3rd Best Pitch at TechShowcase 2025, MSU-IIT.',
    dateSource: 'https://github.com/Joal0816/Barangay-Connect',
    category: 'Web Development',
    role: 'Full-Stack Developer — TechShowcase 2025 Award Winner',
    badge: '2nd Best Innovation Award',
    description:
      'Full-stack civic management platform streamlining local governance with incident reporting, document requests, and real-time polls.',
    longDescription:
      'Built a full-stack community management platform with React, Supabase, and PostgreSQL that enables residents to report incidents, request documents, vote in polls, and receive real-time notifications — streamlining barangay governance through a modern, accessible web application. Won 2nd Best Innovation and 3rd Best Pitch at TechShowcase 2025, MSU-IIT.',
    features: [
      'Full-stack platform with Supabase Auth and PostgreSQL Row Level Security.',
      'Incident reporting with photo uploads via Supabase Storage.',
      'Document request system with real-time status tracking.',
      'Community polls with instant voting and results visualization.',
      'Admin analytics dashboard with user role management.',
    ],
    image: '/projects/barangay-connect.png',
    tags: ['React', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Vercel'],
    demo: 'https://barangay-connect.joalvergs.tech',
    demoLabel: 'Live Platform',
    repo: 'https://github.com/Joal0816/Barangay-Connect',
    repoLabel: 'GitHub Repo',
    telemetrySpec: {
      target: 'Next.js / Vite + Supabase Edge',
      protocol: 'HTTPS / TLS 1.3 / Supabase RLS',
      latency: '< 60ms Database Query',
      clockSpeed: 'Cloudflare / Vercel Edge Host',
      memoryFootprint: 'PostgreSQL Serverless',
    },
    codeSnippet: {
      filename: 'supabase_incident_rls.sql',
      language: 'sql',
      code: `CREATE POLICY "Residents can view community incidents"
ON public.incidents FOR SELECT
TO authenticated
USING (barangay_id = (SELECT barangay_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Residents can submit verified incidents"
ON public.incidents FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = resident_id);`,
    },
    architectureFlow: [
      'Resident Web PWA / Mobile',
      'Supabase Auth & RLS Guard',
      'PostgreSQL Realtime Channel',
      'Incident Storage Bucket',
      'Admin Triage & Notification Queue',
    ],
  },
  {
    title: 'Snake OS: Embedded Interactive HMI Game',
    date: '2026-08-23',
    favicon: '/icons/projects/snake-os.svg',
    dateLabel: 'Repository created',
    dateSource: 'https://github.com/Joal0816/Snake-OS-RT-Thread-HMI',
    category: 'Embedded Systems / IoT',
    role: 'Embedded Developer — Renesas RA6M3, RT-Thread OS, LVGL',
    badge: 'Hackster.io Showcase',
    description:
      'Arcade game engine utilizing RT-Thread RTOS and LVGL to deliver fluid real-time graphical rendering and autonomous AI autopilot on bare metal.',
    longDescription:
      'Engineered an arcade game engine utilizing Renesas RA6M3, RT-Thread RTOS, and LVGL to deliver fluid real-time graphical rendering on bare metal. Implemented autonomous AI autopilot navigation, non-volatile high-score persistence, and dynamic multi-level obstacle logic.',
    features: [
      'Real-time 2D graphics engine powered by LVGL on RT-Thread OS.',
      'Autonomous AI autopilot navigation mode with pathfinding.',
      'Non-volatile high-score persistence in onboard flash.',
      'Dynamic multi-level obstacle generation and physics loop.',
    ],
    image: '/projects/snake-os.png',
    tags: ['C', 'Renesas RA6M3', 'RT-Thread', 'LVGL', 'RTOS', 'HMI'],
    demo: 'https://www.hackster.io/josephalanvergara/snake-os-interactive-hmi-game-on-rt-thread-f8b988',
    demoLabel: 'Hackster Writeup',
    repo: 'https://github.com/Joal0816/Snake-OS-RT-Thread-HMI',
    repoLabel: 'GitHub Repo',
    telemetrySpec: {
      target: 'Renesas RA6M3 (120MHz Cortex-M4)',
      protocol: 'SPI Display + LVGL GUI',
      latency: '60 FPS display refresh',
    },
  },
  {
    title: 'Sustainability in the Cup Web',
    favicon: '/icons/projects/cup.svg',
    category: 'Web Development',
    role: 'Frontend & Data Visualization Engineer',
    badge: 'Latest release',
    description:
      'Interactive research platform examining green marketing claims and consumer trust across Northern Mindanao cafés.',
    longDescription:
      'Engineered an interactive web platform presenting empirical environmental science research on the claim–practice gap in café culture across Western Misamis Oriental, Northern Mindanao. Features the 8Ps green marketing mix, the Seven Sins of Greenwashing matrix, interactive survey questionnaires, an authenticity scoring tool, and full document previews. Deployed on custom domain cup.joalvergs.tech with sub-50ms global edge delivery.',
    features: [
      'Interactive Green Claim Evaluator with live authenticity & greenwashing risk scoring.',
      'Comprehensive 8Ps green marketing mix and TerraChoice Seven Sins matrix.',
      'Interactive survey questionnaire instruments for consumers, owners, and baristas.',
      'Full research thesis proposal preview with PDF viewer and methodology charts.',
    ],
    image: '/projects/sustainability-in-the-cup.png',
    tags: ['React', 'Data Visualization', 'Cloudflare Pages', 'Tailwind CSS', 'Chart.js'],
    demo: 'https://cup.joalvergs.tech',
    demoLabel: 'Live Platform',
    repo: 'https://github.com/Joal0816',
    repoLabel: 'Developer GitHub',
    telemetrySpec: {
      target: 'Cloudflare Pages Edge',
      protocol: 'HTTPS / TLS 1.3 / Custom Domain',
      latency: '< 45ms Edge Delivery',
    },
  },
  {
    title: 'Edge AI Glasses Object Detection',
    favicon: '/icons/projects/object-detection.svg',
    category: 'Artificial Intelligence / Machine Learning',
    role: 'Edge AI Developer — Roboflow, Edge Impulse',
    badge: 'Wearable TinyML',
    description:
      'Low-latency on-device eyewear object detection trained via Roboflow and quantized with Edge Impulse for wearable assistance.',
    longDescription:
      'Trained, quantized, and validated a low-latency edge vision model for wearable hardware via Edge Impulse and custom Roboflow datasets. The model executes directly on wearable microcontrollers for real-time visual assistance without external cloud dependencies.',
    features: [
      'Low-latency edge-optimized vision inference on wearable hardware.',
      'Custom dataset curation and augmentation in Roboflow.',
      'Quantized INT8 model for resource-constrained wearable MCUs.',
      'Standalone operation with zero cloud latency and full privacy.',
    ],
    image: '/projects/object-detection.jpg',
    tags: ['Edge Impulse', 'Roboflow', 'TinyML', 'Computer Vision', 'Wearable'],
    demo: 'https://studio.edgeimpulse.com/studio/848525',
    demoLabel: 'Edge Impulse Studio',
    repo: 'https://github.com/Joal0816',
    repoLabel: 'Developer GitHub',
  },
  {
    title: 'Industrial Oven Simulation & Control',
    date: '2026-08-23',
    favicon: '/icons/projects/industrial-oven.svg',
    dateLabel: 'Repository created',
    dateSource: 'https://github.com/Joal0816/CODESYS-Industrial-Oven-HMI',
    category: 'Embedded Systems / IoT',
    role: 'PLC & Automation Developer — CODESYS V3, PLC, HMI',
    badge: 'Industrial Automation',
    description:
      'Virtual PLC ladder logic and interactive HMI with automated heating logic, safety interlocks, and threshold alarms.',
    longDescription:
      'Engineered virtual PLC ladder logic and an interactive HMI with automated heating logic, safety interlocks, and threshold alarms. Features real-time temperature monitoring, adjustable setpoints, and safety mechanisms to prevent thermal overrun in simulated industrial environments.',
    features: [
      'Virtual PLC ladder logic in CODESYS V3.',
      'Interactive HMI with threshold alarms and safety interlocks.',
      'Automated heating logic with real-time feedback loops.',
      'Adjustable setpoints for thermal regulation.',
    ],
    image: '/projects/industrial-oven.png',
    tags: ['CODESYS V3', 'PLC', 'Ladder Logic', 'HMI', 'Industrial Automation'],
    demo: 'https://sites.google.com/g.msuiit.edu.ph/hassanvergarafinalproject?usp=sharing',
    demoLabel: 'View Documentation',
    repo: 'https://github.com/Joal0816/CODESYS-Industrial-Oven-HMI',
    repoLabel: 'GitHub Repo',
    telemetrySpec: {
      target: 'Virtual Soft-PLC / CODESYS V3',
      protocol: 'Modbus TCP / Fieldbus Telemetry',
      latency: '10ms Scan Cycle',
      clockSpeed: 'Real-Time Soft PLC Engine',
      memoryFootprint: 'IEC 61131-3 Memory Map',
    },
    codeSnippet: {
      filename: 'oven_safety_interlock.st',
      language: 'pascal',
      code: `PROGRAM OvenControl
VAR
    rActualTemp : REAL;
    rSetpoint   : REAL := 180.0;
    bHeaterOn   : BOOL;
    bOverTempAlarm : BOOL;
END_VAR

IF rActualTemp >= (rSetpoint + 15.0) THEN
    bHeaterOn := FALSE;
    bOverTempAlarm := TRUE;
ELSIF rActualTemp < rSetpoint THEN
    bHeaterOn := TRUE;
    bOverTempAlarm := FALSE;
END_IF;`,
    },
    architectureFlow: [
      'PT100 Temperature Probe Input',
      'CODESYS IEC 61131-3 PLC Kernel',
      'Thermal Overrun Safety Interlocks',
      'Modbus TCP Telemetry Stream',
      'Interactive Operator HMI Panel',
    ],
  },
  {
    title: 'IoT Vermicomposting Monitor',
    favicon: '/icons/projects/vermicomposting.svg',
    category: 'Embedded Systems / IoT',
    role: 'IoT Developer — ESP32, MQTT, Sensors',
    badge: 'Smart Agriculture',
    description:
      'Automated closed-loop irrigation triggered on real-time soil moisture (60-80%) with 5+ environmental parameters over MQTT.',
    longDescription:
      'Automated closed-loop irrigation triggered on real-time soil moisture levels (60-80%) and piped 5+ environmental parameters over MQTT to a centralized dashboard for continuous monitoring and biological cultivation analysis.',
    features: [
      'Real-time soil moisture monitoring (60-80% threshold).',
      'Automated closed-loop relay irrigation control.',
      '5+ environmental parameters streamed via MQTT.',
      'Centralized telemetry dashboard for continuous monitoring.',
    ],
    image: '/projects/vermicomposting.png',
    tags: ['ESP32', 'MQTT', 'IoT', 'Sensors', 'Environmental Monitoring'],
    demo: 'https://canva.link/k5sngerg431bggp',
    demoLabel: 'View Documentation',
    repo: 'https://github.com/Joal0816',
    repoLabel: 'Developer GitHub',
  },
  {
    title: 'Line Following Robot',
    favicon: '/icons/projects/line-following-robot.svg',
    category: 'Embedded Systems / IoT',
    role: 'Firmware Developer — Arduino Uno, AVR Assembly',
    badge: 'Bare-Metal AVR',
    description:
      'Hand-tuned AVR Assembly firmware and dual PWM hardware timers (Timer0/2) for a 5-channel IR array, achieving 100% course completion.',
    longDescription:
      'Hand-tuned AVR Assembly firmware and dual PWM hardware timers (Timer0/2) for a 5-channel IR array, achieving a 100% course completion rate. Processes sensor readings with deterministic pattern matching for high-speed line tracking.',
    features: [
      'Low-level AVR Assembly on ATmega328P.',
      'Dual hardware PWM timer control (Timer0/2).',
      '5-channel IR sensor array with fast debounce.',
      '100% course completion rate.',
    ],
    image: '/projects/line-following-robot.png',
    tags: ['AVR Assembly', 'ATmega328P', 'Arduino Uno', 'Robotics', 'PWM'],
    demo: 'https://docs.google.com/document/d/1k9SudemZJafofm2p3hludQYK7nMUtvUpkMm6N-_rJvY/edit?usp=sharing',
    demoLabel: 'Project Report',
    repo: 'https://github.com/Joal0816',
    repoLabel: 'Developer GitHub',
  },
  {
    title: 'K-Bin: Automated Smart Waste Sorting',
    favicon: '/icons/projects/k-bin.svg',
    category: 'Embedded Systems / IoT',
    role: 'Software & Embedded Developer — Qt C++, CMake, Sensors',
    badge: 'Desktop HMI & Sensors',
    description:
      'A Qt C++ GUI with real-time level tracking and multi-sensor routing (inductive, capacitive, ultrasonic) to sort 3 waste streams.',
    longDescription:
      'Developed a Qt C++ GUI with real-time level tracking and multi-sensor routing (inductive, capacitive, ultrasonic) to sort 3 waste streams. Integrated SQLite logging for maintenance tracking and automated waste classification.',
    features: [
      '3-stream classification (Wet, Dry, Metal) via sensor fusion.',
      'Qt C++/CMake desktop GUI with real-time bin tracking.',
      'Multi-sensor routing (inductive, capacitive, ultrasonic).',
      'SQLite logging for maintenance and fill-level tracking.',
    ],
    image: '/projects/k-bin.png',
    tags: ['Qt C++', 'CMake', 'SQLite', 'Sensors', 'Desktop GUI'],
    demo: 'https://drive.google.com/drive/folders/1OVPIXr5QFTa3_Uin5QVysLJvsKLshUdQ?usp=sharing',
    demoLabel: 'View Documentation',
    repo: 'https://github.com/Joal0816',
    repoLabel: 'Developer GitHub',
  },
  {
    title: 'Adjustable DC Power Supply',
    favicon: '/icons/projects/power-supply.svg',
    category: 'Embedded Systems / IoT',
    role: 'Electronics Engineering',
    badge: 'Hardware Prototyping',
    description:
      'Regulated benchtop power supply unit with variable output up to 12V and short-circuit protection for embedded development.',
    longDescription:
      'Engineered a regulated benchtop power supply unit with variable output up to 12V and short-circuit protection. Designed for reliable benchtop operation during embedded system prototyping and sensor calibration.',
    features: [
      'Variable output up to 12V regulated DC.',
      'Integrated short-circuit protection circuitry.',
      'Clean low-ripple linear regulation for sensitive MCUs.',
      'Compact lab bench chassis with terminal lugs.',
    ],
    image: '/projects/power-supply.png',
    tags: ['Power Electronics', 'Circuit Design', 'Linear Regulator', 'Hardware'],
    demo: '#',
    repo: 'https://github.com/Joal0816',
    repoLabel: 'Developer GitHub',
  },
]

export const navLinks = [
  { label: 'About', href: '#about', code: '01' },
  { label: 'The bench', href: '#telemetry', code: '02' },
  { label: 'Projects', href: '#projects', code: '03' },
  { label: 'Certifications', href: '#certifications', code: '04' },
  { label: 'Contact', href: '#contact', code: '05' },
]


/** Pinned projects stay first; dated work is sorted by ISO date, with undated work last. */
export function sortProjects(entries: readonly Project[], order: 'newest' | 'oldest' = 'newest'): Project[] {
  return [...entries].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
    if (!a.date) return b.date ? 1 : 0
    if (!b.date) return -1
    return order === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
  })
}

export function projectDateLabel(project: Project): string {
  if (!project.date) return 'Date not recorded'
  const date = new Date(`${project.date}T00:00:00Z`)
  return `${project.dateLabel}: ${new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(date)}`
}

export const projects = sortProjects(projectEntries)
