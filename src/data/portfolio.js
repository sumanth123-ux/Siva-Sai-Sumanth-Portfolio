export const PROFILE = {
  fullName: 'Pentakota Siva Sai Sumanth',
  shortName: 'Siva Sai Sumanth',
  roleTitle: 'Java Full-Stack Developer',
  location: 'Hyderabad, Telangana',
  email: 'saivignesh430@gmail.com',
  phoneDisplay: '+91 9581064141',
  phoneHref: 'tel:+919581064141',
  linkedinUrl: 'https://linkedin.com/in/siva-sai-sumanth-pentakota-79863026a',
  githubUrl: 'https://github.com/sumanth123-ux',
  photoSrc: '/assets/aistudio/ForProfile1_7a57f7b5.jpg',
  resumePdfSrc: '/assets/aistudio/Siva_Sai_Resume_Fsd_eba735df.pdf',
  resumeDownloadName: 'Pentakota_Siva_Sai_Sumanth_Resume.pdf',
  headline: 'Building reliable Java backends and responsive web interfaces.',
  lead: 'Computer Science graduate (2025) with hands-on experience in Spring Boot, Spring Security, Hibernate ORM, REST APIs, ReactJS, and MySQL across two software internships and intensive full-stack training.',
  summary:
    'Computer Science graduate (2025) with hands-on experience in Java Full Stack Development through internships, projects, and professional training. Skilled in Java, Spring Boot, Spring Security, Hibernate, REST APIs, ReactJS, MySQL, and SQL. Developed full-stack web applications and backend REST services with authentication, CRUD operations, and database integration. Seeking an entry-level Software Engineer, Java Developer, Backend Developer, or Full Stack Developer role.',
  targetRoles: [
    'Software Engineer',
    'Java Developer',
    'Backend Developer',
    'Full-Stack Developer',
  ],
  availabilityNote: 'Based in Hyderabad, Telangana · Open to entry-level roles',
};

export const STACK_RIBBON_ITEMS = [
  'Java',
  'Spring Boot',
  'Spring Security',
  'JWT Authentication',
  'Hibernate ORM',
  'RESTful APIs',
  'ReactJS',
  'Tailwind CSS',
  'JavaScript',
  'Axios',
  'MySQL',
  'Oracle SQL',
  'Maven',
  'Tomcat Server',
  'Git & GitHub',
  'Postman',
];

export const PROJECTS = [
  {
    id: 'airline-reservation',
    number: '01',
    title: 'Airline Reservation System',
    category: 'full-stack',
    categoryLabel: 'Full-Stack Web Application',
    period: 'Jan 2026 – Feb 2026',
    stack: ['Java', 'Spring Boot', 'Hibernate ORM', 'ReactJS', 'Axios', 'MySQL', 'REST API'],
    summary:
      'End-to-end flight booking application pairing a ReactJS interface with Spring Boot REST services, user authentication, relational persistence in MySQL, and real-time seat availability validation.',
    highlights: [
      'Designed RESTful APIs for user authentication, flight management, ticket booking, and cancellation using Spring Boot and Hibernate.',
      'Added real-time seat availability validation prior to booking confirmation to prevent double-booking and overbooking conflicts.',
      'Connected the ReactJS frontend with backend services via Axios and modeled relational database tables with Hibernate ORM CRUD workflows.',
    ],
    caseStudy: {
      overview:
        'Built to bring together full-stack Java concepts into a single transactional workflow. Passengers authenticate, search scheduled routes, inspect live cabin availability, reserve seats, and manage cancellations, while backend entities preserve referential consistency across flights and tickets.',
      challenge:
        'Booking systems break down quickly if two reservation attempts claim the same seat or if cancellations fail to return inventory cleanly. The backend needed structured entity mappings, predictable REST contracts, and explicit availability checks inside the reservation lifecycle.',
      implementation: [
        {
          step: '01',
          title: 'Relational Schema & Entity Mapping',
          detail:
            'Modeled normalized MySQL tables for users, flights, seats, and bookings using Hibernate ORM annotations and foreign-key relationships.',
        },
        {
          step: '02',
          title: 'Spring Boot REST Service Layer',
          detail:
            'Built controller and service endpoints covering login and registration, flight CRUD management, seat availability checks, booking confirmation, and ticket cancellation.',
        },
        {
          step: '03',
          title: 'Real-Time Seat Availability Guard',
          detail:
            'Validated current seat allocation against persisted booking state before writing new reservations and released capacity cleanly upon cancellation.',
        },
        {
          step: '04',
          title: 'ReactJS Client & Axios Integration',
          detail:
            'Connected responsive booking views to JSON endpoints through Axios with structured validation feedback and clear booking state updates.',
        },
      ],
      componentsTitle: 'Core Domain Entities',
      components: [
        {
          name: 'User',
          description:
            'Stores passenger credentials, contact details, and access context for authenticated requests.',
        },
        {
          name: 'Flight',
          description:
            'Tracks flight numbers, origin and destination codes, departure schedule, fare, and total capacity.',
        },
        {
          name: 'Seat Inventory',
          description:
            'Maintains per-flight seat codes and availability status queried prior to reservation write.',
        },
        {
          name: 'Booking',
          description:
            'Links user, flight, assigned seat, booking status, and cancellation timestamps via Hibernate mappings.',
        },
      ],
      // Add your Airline Reservation System GitHub repository URL here once uploaded
      repoUrl: '',
    },
  },
  {
    id: 'vehicle-detection',
    number: '02',
    title: 'Vehicle Detection and Classification System',
    category: 'computer-vision',
    categoryLabel: 'Computer Vision',
    period: 'Dec 2024 – Apr 2025',
    stack: ['Python', 'Deep Learning', 'YOLOv8', 'RT-DETR', 'OpenCV', 'Roboflow'],
    summary:
      'Real-time traffic monitoring pipeline built with YOLOv8 and RT-DETR to detect and classify cars, buses, trucks, and bikes from roadway footage for congestion analysis and automated tolling.',
    highlights: [
      'Trained and evaluated both convolutional (YOLOv8) and transformer-based (RT-DETR) object detectors on multi-class roadway scenes.',
      'Curated, preprocessed, and annotated a custom four-class vehicle dataset using Roboflow and OpenCV.',
      'Structured outputs to support practical smart-city use cases including lane traffic congestion management and automated toll classification.',
    ],
    caseStudy: {
      overview:
        'Developed as a final-year B.Tech Computer Science engineering project exploring real-time multi-class vehicle recognition. Comparing YOLOv8 and RT-DETR side by side allowed structured evaluation across dense roadway traffic containing distinct vehicle silhouettes.',
      challenge:
        'Real-world traffic footage includes varying vehicle scales, partial occlusion between adjacent lanes, and diverse lighting. Off-the-shelf samples needed curated, consistently labeled frames focused on four primary road classes: cars, buses, trucks, and bikes.',
      implementation: [
        {
          step: '01',
          title: 'Frame Acquisition & Preprocessing',
          detail:
            'Extracted roadway frames using OpenCV, normalized input dimensions, and filtered redundant or blurred captures.',
        },
        {
          step: '02',
          title: 'Custom Dataset Curation',
          detail:
            'Annotated bounding boxes across four target classes (car, bus, truck, bike) in Roboflow and prepared balanced training and validation splits.',
        },
        {
          step: '03',
          title: 'Dual-Architecture Detection',
          detail:
            'Ran inference workflows using YOLOv8 for fast single-stage detection alongside RT-DETR for transformer-driven global scene reasoning.',
        },
        {
          step: '04',
          title: 'Traffic & Toll Output Framing',
          detail:
            'Mapped detected class labels and live per-frame tallies toward congestion monitoring and automated axle/vehicle category tolling scenarios.',
        },
      ],
      componentsTitle: 'Target Vehicle Classes & Applications',
      components: [
        {
          name: 'Cars',
          description:
            'Standard passenger vehicles tracked for baseline lane density and flow estimation.',
        },
        {
          name: 'Buses',
          description:
            'High-occupancy transit vehicles separated for priority corridor analysis and toll tiers.',
        },
        {
          name: 'Trucks',
          description:
            'Commercial heavy freight vehicles distinguished for automated toll calculation and load routing.',
        },
        {
          name: 'Bikes',
          description:
            'Compact two-wheelers localized in mixed-lane urban traffic where small-object detection matters.',
        },
      ],
      repoUrl: PROFILE.githubUrl,
    },
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    category: 'Programming Languages',
    domain: 'backend',
    scope: 'Application logic, scripting, and relational querying',
    items: ['Java', 'JavaScript', 'SQL'],
  },
  {
    id: 'core-java',
    category: 'Core Java Foundations',
    domain: 'backend',
    scope: 'Object-oriented architecture and JVM concurrency fundamentals',
    items: [
      'OOP (Inheritance, Polymorphism, Abstraction, Encapsulation)',
      'Collections Framework',
      'Exception Handling',
      'Multithreading',
    ],
  },
  {
    id: 'backend',
    category: 'Backend & Frameworks',
    domain: 'backend',
    scope: 'Enterprise server development, persistence, and auth flows',
    items: [
      'Spring Boot',
      'Spring Framework (Core, MVC)',
      'Spring Security',
      'JWT Authentication',
      'Hibernate (ORM)',
      'JDBC',
      'Servlets',
      'JSP',
    ],
  },
  {
    id: 'apis',
    category: 'API Development',
    domain: 'backend',
    scope: 'Structured client-server contracts and service validation',
    items: ['RESTful Web Services', 'REST APIs', 'JSON', 'CRUD Operations'],
  },
  {
    id: 'frontend',
    category: 'Frontend Engineering',
    domain: 'frontend',
    scope: 'Responsive layouts, component interfaces, and HTTP clients',
    items: ['ReactJS', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'Axios'],
  },
  {
    id: 'databases',
    category: 'Databases',
    domain: 'data-tools',
    scope: 'Schema modeling, joins, constraints, and transactional data',
    items: ['MySQL', 'Oracle SQL'],
  },
  {
    id: 'tools',
    category: 'Tools & Platforms',
    domain: 'data-tools',
    scope: 'Version control, local servers, build lifecycle, and API testing',
    items: ['Git', 'GitHub', 'Postman', 'Maven', 'Tomcat Server', 'VS Code', 'Eclipse'],
  },
];

export const EXPERIENCES = [
  {
    id: 'skybrisk',
    kind: 'Internship',
    role: 'Full Stack Java Developer Intern',
    organization: 'The Skybrisk',
    period: 'Nov 2025 – Feb 2026',
    location: 'Hyderabad, Telangana',
    credentialRef: 'ID EMP20250320-0885',
    certificateId: 'cert-skybrisk',
    points: [
      'Developed backend modules using Spring Boot, Hibernate, MySQL, and REST APIs.',
      'Implemented CRUD operations, relational entity mapping, and REST API endpoints for web applications.',
      'Tested REST API endpoints using Postman and resolved backend issues through systematic debugging and code optimization.',
    ],
    stack: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'REST APIs', 'Postman'],
  },
  {
    id: 'jspiders',
    kind: 'Training',
    role: 'Full Stack Java Development Training',
    organization: 'JSpiders',
    period: 'May 2025 – Jan 2026',
    location: 'Hyderabad, India',
    credentialRef: 'Ref 256225',
    certificateId: 'cert-jspiders',
    points: [
      'Completed structured full-stack program covering Core Java, Advanced Java, JDBC, Servlets, JSP, Hibernate, Spring Framework, Spring Boot, and REST APIs.',
      'Built responsive frontend modules using ReactJS, HTML, CSS, and JavaScript integrated with SQL and MySQL databases using Git and GitHub workflows.',
    ],
    stack: [
      'Core & Advanced Java',
      'Spring Boot',
      'Hibernate',
      'SQL',
      'ReactJS',
      'Web Technologies',
    ],
  },
  {
    id: 'hmi',
    kind: 'Internship',
    role: 'Full Stack Development Intern',
    organization: 'HMI Engineering Services',
    period: 'May 2023 – Aug 2023',
    location: 'Visakhapatnam, Andhra Pradesh',
    credentialRef: 'Grade A+ · ID HMIES2023FSJ6328',
    certificateId: 'cert-hmi',
    points: [
      'Developed Java web applications using Java, HTML, CSS, JavaScript, and MySQL.',
      'Implemented CRUD operations using Hibernate ORM and SQL, earning an A+ grade on industrial internship evaluation.',
    ],
    stack: ['Java', 'Hibernate ORM', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'SQL'],
  },
];

export const EDUCATION = [
  {
    period: '2021 – 2025',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Sanketika Institute of Technology and Management',
    location: 'Visakhapatnam, India',
    scoreLabel: '70%',
  },
  {
    period: '2019 – 2021',
    degree: 'Intermediate (Higher Secondary)',
    institution: 'Sri Chaitanya Jr College',
    location: 'Visakhapatnam, India',
    scoreLabel: '75%',
  },
  {
    period: '2018 – 2019',
    degree: 'Secondary Education (SSC)',
    institution: 'Zilla Parishad High School',
    location: 'Visakhapatnam, India',
    scoreLabel: '90%',
  },
];

export const CERTIFICATES = [
  {
    id: 'cert-skybrisk',
    title: 'Full Stack Java Developer Internship',
    program: 'Certificate of Completion — Batch Nov 20, 2025',
    issuer: 'The Skybrisk',
    category: 'Internship',
    dateLabel: '20 Nov 2025 – 20 Feb 2026',
    credentialId: 'EMP20250320-0885',
    signatory: 'Govind Bhokare, The Skybrisk',
    location: 'Hyderabad, Telangana',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_4.42.45_PM_a37a15bb.jpeg',
    downloadName: 'The_Skybrisk_Internship_Certificate_Siva_Sai_Sumanth.jpeg',
    driveUrl:
      'https://drive.google.com/file/d/164MhmfWyJSvefL9C7NTZM7rgnyMa1j-I/view?usp=drivesdk',
    topics: ['Spring Boot', 'Hibernate ORM', 'REST APIs', 'MySQL', 'Postman Testing'],
  },
  {
    id: 'cert-jspiders',
    title: 'Full Stack Java Development Training',
    program: 'Course Completion Certificate',
    issuer: 'JSpiders (Test Yantra Software Solutions)',
    category: 'Training',
    dateLabel: 'Completed 3 Jan 2026',
    credentialId: 'Ref 256225',
    signatory: 'JSpiders Software Testing & Training Institute',
    location: 'Punjagutta, Hyderabad',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_1.12.21_PM_0ac43840.jpeg',
    downloadName: 'JSpiders_Training_Certificate_Siva_Sai_Sumanth.jpeg',
    driveUrl:
      'https://drive.google.com/file/d/1KKnnkV84AemzLxwcU3VcXxaEIroDogqu/view?usp=drivesdk',
    topics: ['SQL', 'Core Java', 'Web Technologies', 'Advanced Java', 'ReactJS'],
  },
  {
    id: 'cert-hmi',
    title: 'Full Stack Programming Using Java',
    program: 'Industrial Internship Certification (ISO 9001:2015)',
    issuer: 'HMI Engineering Services',
    category: 'Internship',
    dateLabel: '12 Jun 2023 – 28 Jul 2023',
    credentialId: 'HMIES2023FSJ6328',
    grade: 'A+',
    signatory: 'Dinesh Kumar Hirawat, CEO',
    location: 'Visakhapatnam, Andhra Pradesh',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_4.42.46_PM_1687beab.jpeg',
    downloadName: 'HMI_Engineering_Internship_Certificate_Siva_Sai_Sumanth.jpeg',
    driveUrl:
      'https://drive.google.com/file/d/1-4r3qaokA8u4K7fW-51dsQ4ZQF14GwD3/view?usp=drivesdk',
    topics: ['Java Programming', 'Hibernate ORM', 'HTML & CSS', 'JavaScript', 'MySQL'],
  },
];

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#credentials', label: 'Certificates' },
];
