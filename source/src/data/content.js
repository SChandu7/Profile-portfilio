// ==================================================================
//  ALL THE TEXT OF THE PORTFOLIO IS IN THIS ONE FILE.
//
//  To add a project, certificate or achievement: copy one line,
//  paste it below, change the words, save. Order here = order on the site.
//
//  To put it online, open a terminal in the "source" folder:
//      npm run deploy
//  then commit and push (see README.md).
//
//  Pictures: put the file in  source/public/img  and write '/img/name.webp'.
// ==================================================================

export const site = {
  title: 'S Chandra Sekhar | Software Developer',
  description: 'Software developer from Andhra Pradesh, India. I build mobile apps, websites, cloud servers and drones with Flutter, Django and AWS. See my live apps, certificates and achievements.',
  name: 'S Chandra Sekhar',
  role: ['Software', 'Developer'],
  heroLines: [
    'Transforming ideas into powerful applications,',
    'I develop web, mobile, and desktop applications',
    'with the frontend frameworks of Flutter and React Native,',
    'seamlessly integrating database management.',
    'My expertise ensures every project is built with the',
    'intelligence, scalability, and precision from concept to deployment.',
  ],
  heroPhone: [
    'Experienced developer with a proven',
    'track record of delivering high-performance,',
    'scalable applications. Skilled in leveraging',
    'modern technologies such as Flutter, Django,',
    'PostgreSQL, and AWS to build robust and',
    'user-friendly solutions.',
  ],
  study: ['Pursuing B.Tech (AI & ML) in', 'Acharya Nagarjuna University, Guntur'],
  knowsAbout: ['Flutter', 'Django', 'React Native', 'AWS', 'Drones', 'IoT', 'Machine Learning'],
};

export const links = {
  whatsapp: 'https://wa.me/919949597079',
  linkedin: 'https://www.linkedin.com/in/chandus7',
  github: 'https://github.com/SChandu7',
  x: 'https://x.com/Chandu18499814',
  email: 'dev@chandus7.in',
  cv: '/resume.pdf', // to change the CV, replace the file  source/public/resume.pdf
};

export const nav = [
  ['home', 'Home'],
  ['about', 'About us'],
  ['projects', 'Projects'],
  ['certifications', 'Certifications'],
  ['achievements', 'Achievements'],
];

// ------------------------------------------------------------ side menu
export const contact = [
  ['Contact', '+91 9949597079'],
  ['Email', 'dev@chandus7.in'],
  ['LinkedIn', '@chandus7'],
  ['Github', '@SChandu7'],
];

// name, percent, icon (a file  img/skill-<icon>.webp)
export const levels = [
  ['C,C++', 85, 'progcpp'],
  ['Html/Css', 70, 'html'],
  ['Java', 95, 'java'],
  ['Python', 70, 'python'],
  ['Dart', 90, 'dart'],
  ['Flutter', 70, 'flutter'],
  ['React Native', 60, 'bloc'],
  ['Django Rest Api', 70, 'python'],
  ['Firebase', 70, 'firebase'],
  ['MySql', 85, 'mysql2'],
  ['AWS', 65, 'aws'],
  ['Responsive Design', 80, 'flutter'],
  ['Clean Architecture', 90, 'flutter'],
];

export const knowledge = [
  'Frontend Frameworks',
  'Backend Maintenance',
  'Database Handling',
  'Apps/Web Server Deployment',
  'AI Model Training/Development',
  'ML/DL Robotic Integration',
  'Computer Concepts (CN, OS, ARCH)',
  'Git, Github Version Control',
];

// ------------------------------------------------------------ about page
export const about = {
  intro: 'Experienced full-stack developer with a proven track record of delivering high-performance, scalable applications. Skilled in leveraging modern technologies such as Flutter, Django, PostgreSQL and AWS to build robust and user-friendly solutions, with hands-on work in drones and IoT.',
  education: [
    ['B.Tech in AI & ML', 'Acharya Nagarjuna University (2024 - 2027).'],
    ['Diploma in CSE', 'RVIT College, Chebrolu (2021 - 2024).'],
  ],
  skills: [
    'C, C++', 'Java J2EE', 'Python', 'Dart', 'Flutter', 'Android', 'Django', 'React Native',
    'Node.js', 'JavaScript', 'HTML / CSS', 'MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'AWS',
    'TensorFlow', 'OpenCV', 'Gemini API', 'IoT / Sensors', 'ESP32', 'Arduino', 'Raspberry Pi', 'ArduPilot',
    'MAVLink', 'FPV Drones', 'REST APIs', 'Git, GitHub',
  ],
  journey: [
    'Dec 2026 - Taught a 6-day PM USHA drone workshop as Resource Person @ Govt. Degree College, V. Madugula (50 students)',
    'Aug 2026 - Launched the official Alumni App @ Acharya Nagarjuna University',
    'Aug 2026 - Joined the "Drones in Agriculture" programme @ Delhi Public School, Amaravati',
    'May 2026 - Built an FPV drone @ State GIS & UAV Centre, Shillong, Meghalaya',
    'Apr 2026 - Started my own software business, InfuTechz',
    '2026 - Indian Army: Full-Stack Developer, software project',
    'Dec 2025 - Worked as Software Developer (Full Stack) @ NIT Raipur, up to Apr 2026',
    'Dec 2025 - Built the FPV drone racing website for Techfest @ IIT Bombay, Mumbai',
    'Nov 2025 - Secured 3rd Prize @ RVR & JC College for IEEE IES Day',
    'Oct 2025 - Participated in the 24 Hrs HACKORBITAL Hackathon @ IIST, Kerala',
    'Oct 2025 - Participated in the 48 Hrs Deviathon Hackathon @ GLA University, Mathura, near Delhi',
    'Aug 2025 - Reached the final round of the 36 Hrs SUNHACKS International Hackathon @ Sandip University, Nashik',
    'Aug 2025 - Presented Kisan Konnect to the District Collector @ Collector Office, Vijayawada',
    'May 2025 - Did an internship as Software Trainee @ ConnectEk, Vijayawada',
    'Feb 2025 - Led my team in the CodeDale Hackathon @ GITAM University, Hyderabad',
    'Jan 2025 - Attended the Round Table Conference on Drone Ecosystem Development @ Novotel, Vijayawada',
    'Jan 2024 - Did a 3-month hardware training @ Schneider Electric, Hyderabad',
  ],
  philosophy: 'I believe in building fearlessly and learning endlessly. Open for freelance collaborations and love helping startups turn bold ideas into real digital products.',
  outside: 'When I’m not coding, I build and fly drones, teach students, design creative user experiences, and experiment with futuristic technologies.',
};

export const stats = [
  ['7', 'Live Android Apps'],
  ['15', 'Live Websites'],
  ['15', 'Competitions'],
  ['50', 'Students Trained'],
];

// ------------------------------------------------------------ projects
// play = Play Store link, live = website link, code = GitHub link (use the ones you have)
const store = (id) => `https://play.google.com/store/apps/details?id=${id}`;
const git = (repo) => `https://github.com/SChandu7/${repo}`;

export const projects = [
  { name: 'Exerlio', image: '/img/p-exerlio.webp', play: store('com.fitzz.app'), live: 'https://exerlio.com',
    text: 'Fitness app made for how India trains and eats. Follow workout plans, record runs with GPS, take a photo of a meal to log its calories, and track recovery and progress in one place.' },
  { name: 'ANGRAU DAATTC', image: '/img/p-daattc.webp', play: store('com.angraudaattc.app'),
    text: 'Crop advisory app for Acharya N.G. Ranga Agricultural University. Farmers get scientific guidance for sugarcane, rice, maize and more in English and Telugu. 100+ downloads.' },
  { name: 'ANU Alumni App', image: '/img/p-alumni.webp', play: store('com.anualumini.app'),
    text: 'Official alumni app of Acharya Nagarjuna University, launched on 15 August 2026. Alumni register, take membership, join events and get their digital certificate.' },
  { name: 'InfuMedz', image: '/img/p-infumedz.webp', play: store('com.infumedz.app'), live: 'https://infusionmedz.com',
    text: 'Medical learning platform for doctors and students, on Android and the web. It has cardiology video lectures, concise notes, books, MCQ quizzes and calculators. 100+ downloads.' },
  { name: 'InfoREDZ', image: '/img/p-inforedz.webp', play: store('com.inforedz.app'), live: 'https://inforedz.com',
    text: 'Free platform that connects blood donors, blood banks and people who need help. It has a live map, smart search, blood stock of each centre and direct calls. Android app and website.' },
  { name: 'ANU Hostel System', image: '/img/p-hostel.webp', live: 'https://anuhostel.chandus7.in',
    text: 'Paperless hostel admission for Acharya Nagarjuna University. Students apply once, the warden and officers sign online, and everyone can track the file until the room is allotted.' },
  { name: 'SportsForChange', image: '/img/p-sfc.webp', play: store('com.sportsdemo.app'), code: git('SportsForChange'),
    text: 'School sports app for the Sports for Change programme of HCL Foundation. Trainers send daily ground activities with photos and live location, and admins review them on one dashboard.' },
  { name: 'ANGRAU FarmRadio', image: '/img/p-farmradio.webp', play: store('com.farmradio.app'),
    text: 'Digital farm radio for Acharya N.G. Ranga Agricultural University. Farmers and students listen to expert audio advice, and the staff add new talks from an admin panel. 50+ downloads.' },
  { name: 'ANGRAU Farm Station', image: '/img/p-apsara.webp', live: 'https://schandu7.github.io/angrauagridashboard',
    text: 'Smart farming dashboard for APSARA, the sensor research centre of ANGRAU. It shows weather, soil and crop readings with charts, irrigation advice and pest and disease forecasts.' },
  { name: 'Kisan Konnect', image: '/img/p-kisan.webp', code: git('KisanKonnect'),
    text: 'Digital platform that connects farmers directly with consumers, enabling fair pricing, easy crop sales and transparent transactions without middlemen. Presented to the District Collector, Vijayawada.' },
  { name: 'Landmine Detection', image: '/img/p-landmine.webp', code: git('DronelandmineDetection'), live: 'https://youtu.be/qjFEzs3fINk', liveText: 'Watch Video',
    text: 'AI-powered drone project to make mine-affected areas safer. The drone camera scans the ground, and computer vision marks possible landmines with their coordinates in the app.' },
  { name: 'Steel Plant Delays', image: '/img/p-steel.webp', live: 'https://vspweb.chandus7.in',
    text: 'Centralized delay analysis system designed for Vizag Steel Plant. Each department signs in, records equipment delays and studies the reports in one place.' },
  { name: 'Clinova Journal', image: '/img/p-clinova.webp', live: 'https://clinova.org.in',
    text: 'Website of an open-access medical journal. Authors submit papers online and track them, reviewers do double-blind peer review, and readers search and read articles for free.' },
  { name: 'Skill To Success', image: '/img/p-skill.webp', live: 'https://skilltosuccess.org',
    text: 'Online learning platform for digital skills. It has short lessons, a quiz after every lesson, certificates that employers can verify, UPI and card payments, and referral rewards.' },
  { name: 'NIT Raipur Chapter', image: '/img/p-nitrr.webp', live: 'https://nitrrsw.chandus7.in',
    text: 'Website of the Adi Karmayogi student chapter at NIT Raipur, with programme details, resources, news, sign-up and login for members.' },
  { name: 'Vividha Fashion', image: '/img/p-vividha.webp', live: 'https://vividhaa.com',
    text: 'Online store for women’s ethnic wear such as sarees, kurtis and lehengas. It has categories, search, wishlist, cart, customer login and offers.' },
  { name: 'MustMuscles Cars', image: '/img/p-cars.webp', live: 'https://mustmuscles.chandus7.in',
    text: 'Online store for die-cast toy cars with an animated opening. Collectors browse by brand and category, save a wishlist and order from the cart.' },
  { name: 'SSM Computers', image: '/img/p-ssm.webp', live: 'https://ssmcomputers.chandus7.in',
    text: 'Website for a photo and printing shop in V. Madugula, in English and Telugu. Customers see products, offers and the gallery, and order on WhatsApp.' },
  { name: 'InfuTechz', image: '/img/p-infutechz.webp', live: 'https://chandus7.in',
    text: 'Website of my own registered software business. We build apps, websites, cloud servers, IoT and drone systems for clients.' },
  { name: 'AICTE Approval', image: '/img/p-aicte.webp', live: 'https://aicteapproval.chandus7.in', code: git('aicteapproval'),
    text: 'Prototype of one online system for college approvals. Colleges upload their disclosures, AI checks the risk, and the authority approves or rejects. This is a project demo, not the official AICTE website.' },
  { name: 'Aqua Clear-Drop', image: '/img/p-aqua.webp', code: git('Aqua-Clear-Drop'),
    text: 'Smart water quality tester built with Arduino, ESP32 and sensors. It measures how clear the water is and shows real-time results in the app, easily and accurately.' },
  { name: 'EasyVoice Assist', image: '/img/p-voice.webp', code: git('Voice-Assistant-AI'),
    text: 'Smart real-time voice chatbot built with Flutter and the Perplexity API. It listens to your voice, understands your query and answers instantly in a natural voice, in many languages.' },
  { name: 'AgriNutriTrack', image: '/img/p-agri.webp', code: git('AgriNutriTrack'),
    text: 'App where each vegetable or crop has a QR code showing its quality, nutrients and freshness, while farmers can create produce cards for transparency.' },
  { name: 'HealthTech', image: '/img/p-health.webp', code: git('HealthTech'),
    text: 'Secure digital platform that uses QR codes for fast, paperless access and sharing of medical records between doctors and patients.' },
  { name: 'AI Smart Centre', image: '/img/p-smart.webp', code: git('Ai-Smart-Centre'),
    text: 'Learning hub that combines AI course recommendations, a chatbot assistant, tech news, project collaboration and live study, helping students learn and grow together.' },
  { name: 'Digital Signature', image: '/img/p-sign.webp', code: git('DigitalSignatureApp'),
    text: 'App that signs marksheets, PDFs and images digitally. A passkey protects the signature, so the document can be verified and is hard to change.' },
  { name: 'Medical Assistant', image: '/img/p-medical.webp', code: git('Medical-Prescription'),
    text: 'Smart medical information app. Enter the symptoms and it shows disease details, care instructions and prescription guidance in a clear format.' },
  { name: 'Shopify Store', image: '/img/p-shopify.webp', code: git('ecommerce-shopify-store'),
    text: 'Modern clothing store based on Shopify with product listings, a smart cart, secure checkout and real-time order tracking.' },
];

// ------------------------------------------------------------ certificates (newest first)
export const certificates = [
  { name: 'NASA Space Apps Challenge 2025', by: 'NASA Space Apps', date: 'OCT 2025', skills: 'Space Tech . Software', image: '/img/c-nasa.webp' },
  { name: 'HACKORBITAL 24hr Hackathon', by: 'IIST, Kerala', date: 'OCT 2025', skills: 'Agritech . Hardware . Software', image: '/img/c-hackorbital.webp' },
  { name: 'Deviathon 48hr Hackathon', by: 'GLA University, Mathura', date: 'OCT 2025', skills: 'IoT . Electronics . Networking', image: '/img/c-deviathon.webp' },
  { name: 'Bharatiya Antariksh Hackathon', by: 'ISRO / H2S', date: 'SEP 2025', skills: 'Space Tech . Software', image: '/img/c-isro.webp' },
  { name: 'SUNHACKS 36hr Hackathon', by: 'Sandip University, Nashik', date: 'AUG 2025', skills: 'Healthtech . Software', image: '/img/c-sunhacks.webp' },
  { name: 'ANU Mahotsav, Partial Coding', by: 'Acharya Nagarjuna Univ.', date: 'APR 2025', skills: 'Programming . Java . Python', image: '/img/c-mahotsav.webp' },
  { name: 'Drone Fusion 24hr Hackathon', by: 'VRSEC, Vijayawada', date: 'APR 2025', skills: 'Drones . Electronics . Hardware', image: '/img/c-dronefusion.webp' },
  { name: 'BECTAGON 2K25, Code Rivalry', by: 'Bapatla Engg College', date: 'MAR 2025', skills: 'Programming . Java . Python', image: '/img/c-bectagon.webp' },
  { name: 'AI Quest, Chatbot Development', by: 'KITS College, Guntur', date: 'FEB 2025', skills: 'AI . Flutter . ML', image: '/img/c-aiquest.webp' },
  { name: 'CodeDale 24hr Hackathon', by: 'GITAM, Hyderabad', date: 'FEB 2025', skills: 'AI . Flutter . Java', image: '/img/c-codedale.webp' },
  { name: 'Technology Development Symposium', by: 'University of Hyderabad', date: 'JAN 2025', skills: 'Technology . Patents', image: '/img/c-dst.webp' },
  { name: 'Computer Hardware & Networking', by: 'Raga Tech Source, Tirupati', date: 'JAN 2024', skills: 'Hardware . Networking' },
  { name: 'Artificial Intelligence Internship', by: 'Academor', date: 'NOV 2023', skills: 'AI Fundamentals . Python', image: '/img/c-ai.webp' },
  { name: 'Getting Started with Flutter', by: 'Google Cloud, Coursera', date: 'AUG 2023', skills: 'Flutter . Dart', image: '/img/c-flutter.webp' },
  { name: 'Android App Development', by: 'Academor', date: 'JUL 2023', skills: 'Java . XML . Android', image: '/img/c-android.webp' },
  { name: 'Flutter REST Movie App', by: 'Udemy', date: 'JUL 2023', skills: 'Flutter . REST API . Cloud', image: '/img/c-rest.webp' },
  { name: 'OOPs in Java', by: 'Great Learning', date: 'JUL 2023', skills: 'Java . OOP . Programming', image: '/img/c-java.webp' },
  { name: 'Network Defense Essentials (NDE)', by: 'EC-Council', date: 'JUL 2023', skills: 'Cyber Security . Networking', image: '/img/c-nde.webp' },
  { name: 'Basics of Python Programming', by: 'OpenWeaver', date: 'FEB 2023', skills: 'Programming . Python', image: '/img/c-python.webp' },
  { name: 'Basics of JavaScript', by: 'OpenWeaver', date: 'FEB 2023', skills: 'HTML . JavaScript', image: '/img/c-javascript.webp' },
  { name: 'Competitive Programming Live', by: 'GeeksforGeeks', date: '10 WEEKS', skills: 'DSA . Problem Solving', image: '/img/c-gfg.webp' },
];

// ------------------------------------------------------------ achievements and experience
// tag + value is the white and grey line, image = certificate picture, link + linkText = button
export const achievements = [
  { title: 'Work Experience', items: [
    { name: 'Drone Workshop Trainer', by: 'V. Madugula College', date: 'DEC 2026', tag: 'Role', value: 'Resource Person, 50 students',
      text: 'Taught a 6-day PM USHA course on drone theory, F450 parts, simulator practice and safe flying. Felicitated by the Government Degree College.' },
    { name: 'Software Developer (Full Stack)', by: 'NIT Raipur', date: 'DEC 2025 - APR 2026', tag: 'Place', value: 'Raipur, Chhattisgarh',
      text: 'Worked on a UNICEF-sponsored project at the National Institute of Technology.' },
    { name: 'Full-Stack Developer', by: 'Indian Army', date: '2026', tag: 'Work', value: 'Software project', text: '' },
    { name: 'ANU Alumni App Launch', by: 'ANU, Guntur', date: 'AUG 2026', tag: 'Role', value: 'App Developer',
      text: 'Built the official alumni app, launched by Acharya Nagarjuna University on 15 August 2026.', link: store('com.anualumini.app'), linkText: 'Open App' },
    { name: 'InfuTechz Software Services', by: 'Own Business', date: 'APR 2026', tag: 'Role', value: 'Founder',
      text: 'Registered software business for apps, websites, cloud servers, IoT and drones.', link: 'https://chandus7.in', linkText: 'Visit Website' },
    { name: 'Sports for Change', by: 'HCL Foundation', date: 'JUN 2025', tag: 'Place', value: 'Tumakuru, Karnataka',
      text: 'Took part in the 7th South Zone Championship with the school sports app that I developed.', link: store('com.sportsdemo.app'), linkText: 'Open App' },
    { name: 'Software Trainee', by: 'ConnectEk', date: 'MAY - JUN 2025', tag: 'Place', value: 'Vijayawada, Andhra Pradesh',
      text: 'One-month internship in Java full stack. Worked on a hospital data management system.' },
    { name: 'Hardware Training', by: 'Schneider Electric', date: 'JAN - MAR 2024', tag: 'Place', value: 'Hyderabad, Telangana',
      text: 'Completed a three-month apprenticeship on hardware.' },
  ] },
  { title: 'Drones and Innovation', items: [
    { name: 'FPV Drone Racing Website', by: 'IIT Bombay, Techfest', date: 'DEC 2025', tag: 'Place', value: 'Mumbai, Maharashtra',
      text: 'Built the website for the FPV drone racing event at Techfest.' },
    { name: 'FPV Drone Building', by: 'State GIS & UAV Centre', date: 'MAY 2026', tag: 'Place', value: 'Shillong, Meghalaya',
      text: 'Assembled an FPV drone and tuned it with Betaflight at the state drone centre.' },
    { name: 'Drones in Agriculture', by: 'Delhi Public School', date: 'AUG 2026', tag: 'Place', value: 'Amaravati, Andhra Pradesh',
      text: 'Drone programme for students of grades 6 to 12, with a farm drone, F450 frames and robot cars.' },
    { name: 'Kisan Konnect', by: 'Collector Office', date: 'AUG 2025', tag: 'Place', value: 'Vijayawada, Andhra Pradesh',
      text: 'Presented our farmer-to-buyer app to the District Collector as the app development head.', link: git('KisanKonnect'), linkText: 'See Project' },
    { name: 'Drone Ecosystem Round Table', by: 'AP Drones Corporation', date: 'JAN 2025', tag: 'Place', value: 'Novotel, Vijayawada',
      text: 'Attended the conference on building the drone ecosystem in Andhra Pradesh.' },
    { name: 'PanIIT Summit 2026', by: 'PanIIT', date: 'OCT 2026', tag: 'Place', value: 'Andhra Pradesh',
      text: 'Attended the Andhra Pradesh summit of the IIT alumni network.' },
  ] },
  { title: 'Hackathons and Competitions', items: [
    { name: 'IEEE IES Day 2025', by: 'RVR & JC College, Guntur', date: 'NOV 2025', tag: 'Result', value: '3rd Prize',
      text: 'Our team won with a smart farming idea in “Smart Solutions for Local Challenges”.' },
    { name: 'SUNHACKS International Hackathon', by: 'Sandip University', date: 'AUG 2025', tag: 'Result', value: 'Final round',
      text: '36-hour hackathon in Nashik, Maharashtra. Our team was selected for the final round.', image: '/img/c-sunhacks.webp' },
    { name: 'Unisys Innovation Program', by: 'UIP Year 16', date: 'FEB 2025', tag: 'Result', value: 'Shortlisted',
      text: 'Our drone project was shortlisted for the first-level discussion.' },
    { name: 'HACKORBITAL, Conscientia 2025', by: 'IIST, Kerala', date: 'OCT 2025', tag: 'Place', value: 'Thiruvananthapuram, Kerala',
      text: '24-hour hackathon at the Indian Institute of Space Science and Technology.', image: '/img/c-hackorbital.webp' },
    { name: 'Deviathon Hackathon', by: 'GLA University', date: 'OCT 2025', tag: 'Place', value: 'Mathura, near Delhi',
      text: '48-hour hackathon in Uttar Pradesh.', image: '/img/c-deviathon.webp' },
    { name: 'NASA Space Apps Challenge', by: 'NASA Space Apps', date: 'OCT 2025', tag: 'Title', value: 'Galactic Problem Solver',
      text: 'International challenge to solve problems we face on Earth and in space.', image: '/img/c-nasa.webp' },
    { name: 'Bharatiya Antariksh Hackathon', by: 'ISRO / H2S', date: 'SEP 2025', tag: 'Result', value: 'Idea submitted',
      text: 'National space hackathon of ISRO.', image: '/img/c-isro.webp' },
    { name: 'CodeDale Hackathon', by: 'GITAM, Hyderabad', date: 'FEB 2025', tag: 'Role', value: 'Team Leader',
      text: '24-hour hackathon. Our team built an AI course recommendation system.', image: '/img/c-codedale.webp' },
    { name: 'Drone Fusion Hackathon', by: 'VRSEC, Vijayawada', date: 'APR 2025', tag: 'Level', value: 'National, 24 hours',
      text: 'Drone hackathon at Siddhartha Academy of Higher Education.', image: '/img/c-dronefusion.webp' },
    { name: 'Amaravati Drone Hackathon', by: 'SRM University AP', date: 'FEB 2025', tag: 'Place', value: 'Amaravati, Andhra Pradesh',
      text: 'Took part with our PetDrone project.' },
    { name: 'AI Quest Symposium', by: 'KITS College, Guntur', date: 'FEB 2025', tag: 'Event', value: 'Chatbot Development',
      text: 'National-level technical symposium.', image: '/img/c-aiquest.webp' },
    { name: 'BECTAGON 2K25', by: 'Bapatla Engg College', date: 'MAR 2025', tag: 'Event', value: 'Code Rivalry',
      text: 'National-level technical and cultural fest.', image: '/img/c-bectagon.webp' },
    { name: 'ANU Mahotsav 2K25', by: 'ANU, Guntur', date: 'APR 2025', tag: 'Event', value: 'Partial Coding',
      text: 'Coding event at the University College of Engineering and Technology.', image: '/img/c-mahotsav.webp' },
    { name: 'ANU ExcelR Hackathon', by: 'ANU, Guntur', date: 'AUG 2026', tag: 'Event', value: 'One-day hackathon',
      text: 'Hackathon held by the university with ExcelR.' },
    { name: 'MindSprint 2K26', by: 'PSCMR College', date: 'DEC 2026', tag: 'Place', value: 'Vijayawada, Andhra Pradesh',
      text: 'Two-day hackathon.' },
  ] },
];
