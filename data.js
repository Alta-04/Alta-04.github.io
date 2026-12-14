// All portfolio content, taken from the master resume. Every version renders from this.
export const D = {
  name: 'Roger E',
  roles: ['Full-Stack Developer', 'XR/Game Developer', 'Robotics & Automation', 'AI & Computer Vision', 'UI/UX Designer'],
  summary: 'Third-year CSE student and Student Research Intern at the ABB Robotics Centre of Excellence, building across the whole stack: web and mobile apps, robotics and automation, edge and IoT devices, and games. I learn new tools by shipping with them, use AI tools deliberately to move faster, and do my best work on an unfamiliar problem with a deadline.',
  contact: {
    city: 'Chennai, India',
    email: 'rogerworksofficial@gmail.com',
    github: 'https://github.com/Alta-04',
    linkedin: 'https://www.linkedin.com/in/roger-e-a41075328/'
  },
  projects: [
    { id: 'ukiyo', t: 'Ukiyo', sub: 'Full-body motion game controller', cat: ['xr', 'ai'],
      st: ['Python', 'OpenCV', 'MediaPipe', 'Godot 4', 'pydirectinput', 'vgamepad'],
      lead: 'Turns a plain webcam into a game controller. You walk, jump, crouch, dodge and swing, and real games respond.',
      pts: ['Tracks full body and both hands at 14–18 FPS and detects walk, jog, sprint, jump, crouch, dodge, head turn, weapon swings and hand gestures.',
            'Four-layer pipeline with swappable JSON per-game profiles, proven in a native Godot 4 runner, Minecraft (keyboard and mouse emulation) and Ghost of Tsushima (virtual Xbox gamepad).',
            'Control app with a live input HUD, calibration and profile switching, plus hands-free calibrate, pause and quit gestures.',
            'Released open source on GitHub (Alta-04/project-ukiyo) under a licence and announced on Reddit, so others can use, review and improve it.'],
      why: 'Ghost of Tsushima gets a virtual gamepad instead of keys: walking pace and head turn are continuous signals that map onto analog sticks, and keys would flatten them to on or off.',
      sfx: 'JUMP!' },
    { id: 'gofa', t: 'GoFa VR Teleoperation', sub: 'Move a cobot with your hand', cat: ['robo', 'xr'],
      st: ['Godot 4 (OpenXR)', 'Python', 'RAPID', 'RobotStudio', 'Meta Quest 2'],
      lead: 'Move an ABB GoFa collaborative robot with your own hand through a Meta Quest 2, with a virtual FlexPendant floating beside you.',
      pts: ['A pinch-to-engage clutch maps hand motion to robot targets through a Python bridge with workspace, speed and watchdog safety limits.',
            'VR FlexPendant panel and a live digital twin fed by Robot Web Services, validated end-to-end on the RobotStudio virtual controller over a RAPID socket link.'],
      why: 'The robot follows relative hand movement from the moment you pinch, not your absolute hand position, so letting go or losing tracking stops it in place.',
      sfx: 'PINCH' },
    { id: 'stelee', t: 'STELEE', sub: 'Privacy-first agentic browser', cat: ['ai', 'web'],
      st: ['JavaScript (Chrome MV3)', 'Python', 'Ollama', 'Qwen 8B', 'Ministral 8B', 'ONNX Runtime Web', 'Tesseract.js'],
      lead: 'An AI agent that fills forms, searches and navigates for you without ever seeing your personal data.',
      pts: ['The AI plans with field types and placeholders; real values from a local vault are filled in by code at execution.',
            'On-device redaction blurs faces with an Ultra-Light RFB-320 detector (1.2 MB, ONNX Runtime Web) and masks sensitive text in screenshots through Tesseract.js OCR.',
            'A rule engine classifies every field as Safe, Sensitive or High-risk; planning runs on local 8B LLMs, Qwen and Ministral, compared head to head.',
            'Co-built with a friend and released open source on GitHub under a licence, so the community can test it and send fixes.'],
      why: 'Privacy is enforced by architecture, not by trusting the model: the AI never receives a real value, so there is nothing for it to leak.',
      sfx: 'REDACT' },
    { id: 'aqua', t: 'AquaQuest', sub: 'Gamified groundwater conservation', cat: ['web', 'design'],
      st: ['MongoDB', 'Express', 'React', 'Node.js'],
      lead: 'A full-stack platform where students complete photo-verified water-saving challenges and compete on school leaderboards.',
      pts: ['Built and deployed with points, badges, levels, and school and community leaderboards.',
            'District groundwater map dashboard, quizzes, learning modules, admin alerts and a retro pixel-art game UI.'],
      sfx: 'SPLASH' },
    { id: 'coe', t: 'ABB Robotics COE Website', sub: 'Lab landing page', cat: ['web', 'design'],
      st: ['HTML', 'CSS', 'JavaScript'],
      lead: 'Designed and built the Centre of Excellence landing page, with a design language drawn from Apple, Stripe and ABB.',
      pts: ['Dark mode by default, scroll-reveal animations, a frosted-glass navigation pill and an embedded 360° lab tour.',
            'Plain HTML, CSS and JavaScript on purpose: a static landing page needs no app state, so it ships no framework bundle and no build step.'],
      sfx: 'LIVE' },
    { id: 'xbox', t: 'Xbox Robot Teleoperation', sub: 'Gamepad to industrial robot', cat: ['robo', 'xr'],
      st: ['Godot 4', 'GDScript', 'RAPID', 'RobotStudio', 'TCP sockets'],
      lead: 'An Xbox controller drives an ABB IRB 1600 industrial robot through a live Godot digital twin.',
      pts: ['Joint angles stream at 10 Hz over TCP to a custom RAPID socket server that moves the robot with MoveAbsJ.',
            'Enable switch, dead-zones, speed scaling and joint limits; the same approach later drove the GoFa cobot.'],
      sfx: 'VRRM' },
    { id: 'nav', t: 'Navaratri VR', sub: 'Cultural VR experience', cat: ['xr', 'design'],
      st: ['Godot 4', 'Blender'],
      lead: 'Four interactive stations (temple bells, Golu, diya, kolam), a temple history hall and a finale.',
      pts: ['Playable on a VR headset or with keyboard and mouse, from one scene.'],
      sfx: 'DONG' },
    { id: 'eyantra', t: 'e-Yantra Robots', sub: 'Autonomous robots in simulation', cat: ['robo', 'ai'],
      st: ['Python', 'CoppeliaSim'],
      lead: 'A Q-learning line follower and a PID pick-and-place robot, in CoppeliaSim simulation.',
      pts: ['The line follower handles a track with inverted-colour halves; the pick-and-place robot sorts red and blue boxes with a two-lap state machine.'],
      sfx: 'ZOOM' },
    { id: 'safety', t: 'Robotic Cell Safety', sub: 'Work in progress', cat: ['robo', 'ai', 'web'], wip: true,
      st: ['Python', 'YOLO', 'OpenCV', 'RFID/NFC', 'React'],
      lead: 'An early demo of a worker-safety system for robotic cells.',
      pts: ['Aiming at AI PPE detection, RFID worker verification, cell-entry monitoring and a live safety dashboard.'],
      sfx: 'BEEP' }
  ],
  experience: [
    { role: 'Student Research Intern', org: 'ABB Robotics Centre of Excellence, Easwari Engineering College', when: 'Mar 2026 – Present',
      pts: ['Web developer and VR supervisor for the lab team; designed and built the COE public website.',
            'Built a Godot 4 VR tour of the lab with 20+ 360° scenes, hotspot navigation and controller raycasting.',
            'Develop the lab’s XR and robot-control software: VR hand-tracked teleoperation of a GoFa cobot and gamepad control of ABB arms.',
            'Short product builds in the Ciklum, QNX and Motherson labs.'] },
    { role: 'Tutor', org: 'Aarthi Tuition Centre, Chennai', when: 'Feb 2025 – May 2025',
      pts: ['Taught school students one-on-one and in small groups, focusing on concept clarity.'] }
  ],
  skills: [
    ['Languages', 'Python, JavaScript, C#, Java, C, SQL, GDScript, RAPID, Dart'],
    ['Web & mobile', 'React, Node.js, Express, MongoDB, REST APIs, WebSockets, HTML, CSS, Chrome Extensions (MV3), Flutter'],
    ['Game dev & XR', 'Godot 4 (OpenXR, Jolt Physics), Unity, Blender, Meta Quest'],
    ['AI & vision', 'OpenCV, MediaPipe, YOLO, local LLMs (Ollama: Qwen, Ministral), OCR, face detection, ONNX Runtime, Q-learning'],
    ['Robotics & systems', 'ABB RobotStudio, Robot Web Services, EGM, CoppeliaSim, PID control, RFID/NFC, TCP/UDP sockets, Linux'],
    ['Design & tools', 'UI/UX design, Photoshop, After Effects, Premiere Pro, DaVinci Resolve, Final Cut Pro, Affinity Designer, Git'],
    ['Music & audio', 'Ableton Live, Logic Pro X, FL Studio, sound design, mixing']
  ],
  education: [
    ['B.E. Computer Science & Engineering', 'Easwari Engineering College (SRM), Chennai', '2024 – 2028'],
    ['Higher Secondary (Class XII)', 'Vani Vidyalaya, Chennai', '2022 – 2024'],
    ['Schooling (up to Class X)', 'La Chatelaine Junior College, Chennai', '2010 – 2022']
  ],
  recognition: [
    ['Smart India Hackathon 2026', 'Submitted Ukiyo and STELEE', 'Results awaited'],
    ['e-Yantra (eYRC & eLSI), IIT Bombay', 'Participated', 'Round 3'],
    ['MongoDB: NoSQL Modelling & CRUD', 'Certification', 'Jun 2025'],
    ['Cisco: Python, Networking Basics', 'Certifications', '2024'],
    ['Beyond code', 'Electronic music orchestra performer, karate competition winner, Junior NBA inter-school runner-up', '']
  ]
};

// Escape helper: all content goes through this before joining HTML strings.
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Category labels and how many projects back each one (used honestly as "stats").
export const CATS = { web: 'Full-Stack', xr: 'XR / Game', robo: 'Robotics', ai: 'AI & Vision', design: 'UI/UX' };
export const catCount = k => D.projects.filter(p => p.cat.includes(k)).length;

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
