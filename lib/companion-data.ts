import { profile } from './portfolio-data'

export type CharacterId = 'joal' | 'rera' | 'area'

export interface Character {
  id: CharacterId
  name: string
  species: string
  photo: string
  greeting: string
  suggestions: string[]
}

export const CHARACTER_ORDER: CharacterId[] = ['joal', 'rera', 'area']

export const CHARACTERS: Record<CharacterId, Character> = {
  joal: {
    id: 'joal', name: 'Joal', species: 'Embedded Engineer', photo: '/companion/joal.png',
    greeting: "Hey, I’m Joal’s portfolio companion. Ask about projects, embedded systems, school, OJT, or how to get in touch.",
    suggestions: ['See selected work', 'NASA Space Apps', 'What is your tech stack?', 'Contact Joal'],
  },
  rera: {
    id: 'rera', name: 'Rera', species: 'Orange Cat', photo: '/companion/cat-orange.png',
    greeting: 'MRRP! I’m Rera, orange-cat quality control. Ask about Joal’s projects—but snacks are still the top priority.',
    suggestions: ['See selected work', 'NASA Space Apps', 'Who is Area?', 'Contact Joal'],
  },
  area: {
    id: 'area', name: 'Area', species: 'Tabby Cat', photo: '/companion/cat-tabby.png',
    greeting: '*slow blink* I’m Area. I can summarize Joal’s work, education, or availability. Keep it concise; the sunbeam is moving.',
    suggestions: ['See selected work', 'Education & CGPA', 'OJT availability', 'Contact Joal'],
  },
}

type ProjectIntent = 'terra' | 'educctv' | 'thesis' | 'unichat' | 'oink' | 'slide' | 'aruga' | 'agap' | 'parcelsense' | 'labsentinel' | 'monitor' | 'miow' | 'oddjobs' | 'barangay' | 'assessment' | 'mpdetect' | 'snake' | 'oven' | 'kinesis' | 'vault' | 'pulse'
type Intent = 'greeting' | 'who' | 'project' | ProjectIntent | 'skills' | 'awards' | 'education' | 'availability' | 'location' | 'contact' | 'resume' | 'pets' | 'joke' | 'help'
type ReplySet = Record<Intent | 'fallback', string[]>

const INTENT_PATTERNS: Record<Intent, RegExp> = {
  greeting: /\b(hi|hello|hey|yo|howdy|sup|greetings|good\s+(morning|afternoon|evening))\b/i,
  who: /\b(who\s+are\s+you|what(?:'s|\s+is)\s+your\s+name|tell\s+me\s+about\s+(?:yourself|joal)|introduce\s+yourself)\b/i,
  terra: /\b(terra\s*impact|nasa(?:\s+space\s+apps?)?|space\s+apps?)\b/i,
  thesis: /\b(thesis|undergraduate\s+research)\b/i,
  educctv: /\b(educctv(?:\s+academy)?|cctv\s+(?:trainer|academy)|dual\s+cctv)\b/i,
  unichat: /\b(unichat|uni\s+chat|anonymous\s+campus)\b/i,
  oink: /\b(o\.i\.n\.k\.?|oink|swine|thermal\s+fever)\b/i,
  slide: /\b(s\.l\.i\.d\.e\.?|slide|landslide)\b/i,
  aruga: /\b(aruga|fall\s+detection)\b/i,
  agap: /\b(agap(?:\s+ai)?|emergency\s+triage)\b/i,
  parcelsense: /\b(parcel\s*sense(?:\s+ai)?|package\s+motion)\b/i,
  labsentinel: /\b(lab\s*sentinel)\b/i,
  monitor: /\b(monitor|baby\s+monitor)\b/i,
  miow: /\b(miow|online\s+workspace)\b/i,
  oddjobs: /\b(odd\s*jobs?)\b/i,
  barangay: /\b(barangay\s+connect)\b/i,
  assessment: /\b(cmu\s+assessment|assessment\s+hub)\b/i,
  mpdetect: /\b(mp\s*[- ]?detect|microplastic)\b/i,
  snake: /\b(snake\s*os|embedded\s+game)\b/i,
  oven: /\b(industrial\s+oven|codesys|plc)\b/i,
  kinesis: /\b(kinesis|activity\s+recognition)\b/i,
  vault: /\b(vault|expense\s+tracker)\b/i,
  pulse: /\b(pulse|observability)\b/i,
  project: /\b(project|projects|portfolio|work|build|built|demo|showcase)\b/i,
  skills: /(?<!\w)c\+\+(?!\w)|\b(skills?|stack|technolog(?:y|ies)|tech|programming|languages?|firmware|hardware|embedded|freertos|rt-?thread|stm32|esp32|tinyml|edge\s*ai|python|next\.?js|react|opencv|mediapipe|flutter|protocols?)\b/i,
  awards: /\b(award|awards|recognition|certificate|certificates|certification|certifications|winner|won|first\s+place|1st\s+place|second\s+best|third\s+best|hackathon)\b/i,
  education: /\b(education|school|university|college|msu(?:-iit)?|degree|course|major|4th\s+year|fourth\s+year|cgpa|gpa|grades?)\b/i,
  availability: /\b(available|availability|ojt|intern(?:ship)?|700\s*[- ]?hour|40\s*(?:hours?|hrs?)|hire|hiring|freelance|work\s+with\s+you)\b/i,
  location: /\b(location|where\s+(?:are\s+you|is\s+joal)|based|iligan|philippines)\b/i,
  contact: /\b(contact|email|reach|message|linkedin|github|phone|call|get\s+in\s+touch)\b/i,
  resume: /\b(resume|résumé|cv|curriculum\s+vitae)\b/i,
  pets: /\b(cat|cats|pet|pets|rera|area|animal|treat|treats|food|sleep|sleepy|nap|napping|play|toy|mouse|purr|purring|meow|snack|tuna)\b/i,
  joke: /\b(joke|jokes|funny|laugh|meme|puns?|humou?r)\b/i,
  help: /\b(help|what\s+can\s+you\s+do|commands?|how\s+to\s+use|options|suggestions?)\b/i,
}

const projectReplies: Record<ProjectIntent, string[]> = {
  terra: [`TerraImpact was Joal’s NASA Space Apps Challenge Iligan City 2026 project: a static dashboard exploring NASA vegetation and land-surface-temperature observations around Kulai, Johor. It received a Certificate of Recognition. Explore it: https://terraimpact.joalvergs.tech`, `NASA Space Apps pick: TerraImpact presents matched 2018–2025 satellite observations and clearly separates observations from hypothetical scenarios. Live dashboard: https://terraimpact.joalvergs.tech`],
  thesis: ['Joal’s undergraduate thesis is in progress on a Raspberry Pi 4 project; public thesis details and links will be added once available.'],
  educctv: ['EduCCTV Academy is a live learning companion for the Dual CCTV System Trainer, with MyIIT Gmail magic-link sign-in and a course preview without signing in. Explore: https://educctv.joalvergs.tech'],
  unichat: ['UNICHAT is a live, university-email-gated anonymous 1-on-1 campus chat PWA, built with Next.js and Supabase. Explore: https://unichat.social'],
  oink: ['O.I.N.K. is a swine thermal-surveillance project built around an ESP32, MLX90640 thermal array, OpenCV processing, and Flutter telemetry. See the live platform: https://oink.joalvergs.tech'],
  slide: ['S.L.I.D.E. is a landslide-monitoring PWA for tilt, soil moisture, and rainfall telemetry, with offline shell caching and alerts. Explore: https://slide.akios.site (mirror: https://slide.joalvergs.tech)'],
  aruga: ['ARUGA is a computer-vision fall-detection and inactivity-monitoring system using MediaPipe pose landmarks and kinematic calculations. Explore: https://aruga.joalvergs.tech'],
  agap: ['Agap AI was developed at IEEE Sumpai Hackathon 2026: an emergency-triage concept for structuring voice-call information and mapping dispatch priorities. Live platform: https://agapai.joalvergs.tech'],
  parcelsense: ['ParcelSense AI is a prototype for package-motion classification targeting STM32/RT-Thread, plus a separate CSV-review Field Desk. Physical-device execution and classifier performance have not been verified. Field Desk: https://parcelsense.joalvergs.tech/'],
  labsentinel: ['LabSentinel is an STM32/FreeRTOS lab-monitoring prototype. The public simulator uses fixture data; physical board, sensor, MQTT, and control operation are still pending verification. Demo: https://labsentinel.vercel.app'],
  monitor: ['Monitor is an educational baby-monitoring prototype with a sample-mode dashboard; it is not a medical or safety-certified device, has no hosted backend, and its hardware peripherals are pending board verification. Demo: https://monitor.joalvergs.tech'],
  miow: ['MIOW (MSU-IIT IDS Online Workspace) is an LMS for student, teacher, and administrator workflows, using React, TypeScript, TanStack Start, and PostgreSQL/Supabase. Explore: https://miow-lms.ter-ids.online'],
  oddjobs: ['oddJobs is a campus-focused student task marketplace for peer errands and gigs. Explore: https://oddjobs.joalvergs.tech'],
  barangay: ['Barangay Connect is a civic-management web app for incident reports, document requests, and community polls. It won 2nd Best Innovation and 3rd Best Pitch at TechShowcase 2025. Demo: https://barangay-connect.joalvergs.tech'],
  assessment: ['CMU Assessment Hub is an academic pilot for CSV score import, rubric review, and weighted grade export. It uses fictional sample records and browser-local storage; there is no backend or accounts. Demo: https://cmu-assessment-hub.joalvergs.tech'],
  mpdetect: ['MP-Detect is an offline Python desktop GUI for microplastic detection and quantification using Kivy, ONNX Runtime, and OpenCV. Repository: https://github.com/Joal0816/Mp-Detect'],
  snake: ['Snake OS is an embedded HMI game built with Renesas RA6M3, RT-Thread, and LVGL. Hackster write-up: https://www.hackster.io/josephalanvergara/snake-os-interactive-hmi-game-on-rt-thread-f8b988'],
  oven: ['Industrial Oven Simulation & Control is a virtual CODESYS PLC/HMI project with ladder logic, heating control, safety interlocks, and threshold alarms. Repository: https://github.com/Joal0816/CODESYS-Industrial-Oven-HMI'],
  kinesis: ['Kinesis pairs an STM32F407 activity-recognition pipeline with a PWA; its described logistic-regression result is a 99.98% benchmark on the Kaggle Run-or-Walk dataset. Explore: https://kinesis.joalvergs.tech'],
  vault: ['Vault is an in-progress offline-first expense and family-planning PWA with transaction parsing and local encryption. Explore: https://vault.joalvergs.tech'],
  pulse: ['Pulse is a telemetry and observability platform for visitor and deployment signals across web apps. Explore: https://pulse.joalvergs.tech'],
}

const JOAL: ReplySet = {
  greeting: ['Hello! Ask me about a project, my embedded/AI stack, education, OJT availability, or contact details.', 'Hi there—want to explore a project, check my résumé, or ask about my OJT search?'],
  who: [`I’m Joal’s portfolio companion. Joal is Joseph Alan B. Vergara, a fourth-year BS Computer Applications student majoring in Embedded Systems at MSU-IIT.`, 'I’m the chat guide; Joal is a fourth-year Embedded Systems major at MSU-IIT who builds web/mobile apps, AI/vision workflows, firmware, and hardware-connected systems.'],
  project: ['The portfolio spans full-stack apps, computer vision, IoT telemetry, and embedded firmware. Ask about TerraImpact, UNICHAT, O.I.N.K., S.L.I.D.E., ARUGA, or another project by name.', 'There are web apps, applied-AI projects, and embedded prototypes here. Name a project and I’ll give you its purpose, status, and a useful link when available.'],
  ...projectReplies,
  skills: ['Joal works with C/C++, Python, TypeScript/JavaScript, React/Next.js, Flutter, PostgreSQL/Supabase, OpenCV and MediaPipe. Embedded work includes STM32, ESP32, AVR, Renesas RA6M3, FreeRTOS/RT-Thread, and I²C, SPI, UART, CAN, MQTT, REST, and WebSockets.', 'The stack spans C/C++ and Python through TypeScript/React/Next.js and Flutter; embedded tools include STM32, ESP32, AVR, FreeRTOS, RT-Thread, and common I²C/SPI/UART/CAN/MQTT links.'],
  awards: ['Recognition includes the NASA Space Apps Challenge Iligan City 2026 Certificate of Recognition and KadaKareer X LDN 2026 1st Place in “AI: Eyy or Ayy?”. Barangay Connect also earned 2nd Best Innovation and 3rd Best Pitch at TechShowcase 2025.', 'Recent highlights: NASA Space Apps Challenge Iligan City 2026 Certificate of Recognition; 1st Place in KadaKareer’s 2026 “AI: Eyy or Ayy?”; and Barangay Connect awards at TechShowcase 2025.'],
  education: ['Joal is a 4th-year BS Computer Applications student, majoring in Embedded Systems at Mindanao State University–Iligan Institute of Technology (MSU-IIT). His listed CGPA is 1.96.', 'At MSU-IIT, Joal is completing a BS in Computer Applications with an Embedded Systems major. He is in 4th year; the portfolio lists a 1.96 CGPA.'],
  availability: ['Joal is seeking a 700-hour OJT placement at 40 hours per week in software development, applied AI/ML, or software-hardware integration.', 'For OJT, Joal is available for the required 700 hours at 40 hours/week, especially in software development, applied AI/ML, or software-hardware integration.'],
  location: ['Joal is based in Iligan City, Philippines.', 'He’s based in Iligan City, Philippines.'],
  contact: [`Reach Joal at ${profile.email} or ${profile.personalEmail}. LinkedIn: https://www.linkedin.com/in/joseph-alan-vergara-638803348/ · GitHub: https://github.com/Joal0816`, `Email ${profile.email} or ${profile.personalEmail}; connect on LinkedIn at https://www.linkedin.com/in/joseph-alan-vergara-638803348/ and browse code at https://github.com/Joal0816.`],
  resume: ['Download Joal’s résumé: https://joalvergs.tech/resume.pdf or CV: https://joalvergs.tech/cv.pdf', 'Résumé: https://joalvergs.tech/resume.pdf · Full CV: https://joalvergs.tech/cv.pdf'],
  pets: ['Rera is the orange cat and Area is the tabby. Their specialties are, respectively, energetic mischief and strategic napping.', 'Rera brings the zoomies; Area brings the tabby supervision. Both are important lab morale officers.'],
  joke: ['Why did the microcontroller stay calm? It knew how to handle its interrupts.', 'Why did the embedded engineer bring a pencil? To draw a better circuit—and erase the bugs.'],
  help: ['I can summarize named projects, skills, recognition, education, OJT availability, location, contact routes, and résumé links. Try “NASA Space Apps,” “OJT availability,” or “contact Joal.”', 'Try a project name, “What is your stack?”, “How can I contact Joal?”, or “What is his OJT availability?” I can also introduce the cats.'],
  fallback: ['I’m not sure about that one. I can help with Joal’s projects, skills, education, OJT availability, contact details, or résumé.', 'I didn’t find that in the portfolio facts. Ask about a named project, skills, recognition, school, OJT, or contact links.'],
}

function catVoices(character: 'rera' | 'area'): ReplySet {
  const rera = character === 'rera'
  const prefix = rera ? 'Mrrp! ' : '*slow blink* '
  const suffix = rera ? ' Now, where are the treats?' : ' I shall return to my sunbeam.'
  return Object.fromEntries(Object.entries(JOAL).map(([key, replies]) => [key,
    (replies as string[]).map((reply) => {
      if (key === 'pets' || key === 'joke' || key === 'greeting' || key === 'who' || key === 'help' || key === 'fallback') return `${prefix}${reply}${suffix}`
      return rera ? `${prefix}${reply} Joal’s work is impressive, but I remain the star.` : `${prefix}${reply} A useful summary, even if humans do overcomplicate things.`
    }),
  ])) as ReplySet
}

const REPLIES: Record<CharacterId, ReplySet> = { joal: JOAL, rera: catVoices('rera'), area: catVoices('area') }
const INTENT_ORDER: Intent[] = ['terra','educctv','thesis','unichat','oink','slide','aruga','agap','parcelsense','labsentinel','monitor','miow','oddjobs','barangay','assessment','mpdetect','snake','oven','kinesis','vault','pulse','availability','education','awards','resume','contact','location','skills','project','pets','joke','who','greeting','help']

function pickRandom(items: string[]): string {
  return items[Math.floor(Math.random() * items.length)] ?? items[0] ?? 'Ask me about Joal’s portfolio.'
}

export function getReply(character: CharacterId, message: string): string {
  const id: CharacterId = CHARACTERS[character] ? character : 'joal'
  const text = typeof message === 'string' ? message.trim() : ''
  if (!text) return pickRandom(REPLIES[id].fallback)
  const ranked = INTENT_ORDER.flatMap((intent, order) => {
    const pattern = INTENT_PATTERNS[intent]
    pattern.lastIndex = 0
    const matches = [...text.matchAll(new RegExp(pattern.source, pattern.flags.replace('g', '') + 'g'))]
    return matches.length ? [{ intent, score: matches.length, order }] : []
  }).sort((a, b) => b.score - a.score || a.order - b.order)
  const intent = ranked[0]?.intent
  return pickRandom(intent ? REPLIES[id][intent] : REPLIES[id].fallback)
}
