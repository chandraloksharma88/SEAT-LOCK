import { College, Course, Testimonial } from './types';

export const COLLEGES: College[] = [
  {
    id: 'iit-delhi',
    name: 'Indian Institute of Technology (IIT), Delhi',
    location: 'Hauz Khas, New Delhi',
    rating: 4.9,
    type: 'Engineering',
    established: 1961,
    campusSize: '325 Acres',
    averagePackage: 'INR 21.9 LPA',
    highestPackage: 'INR 2.0 Crore PA',
    coursesOffered: ['B.Tech Computer Science', 'B.Tech Electrical', 'M.Tech', 'MBA'],
    logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop&q=80',
    description: 'IIT Delhi is one of the premier public research universities and technical institutes in India. Located in the capital city, it has consistently ranked among the top engineering colleges globally, offering world-class infrastructure and stellar campus placements.',
    rank: 'NIRF #2 (Engineering)',
    keyHighlights: [
      'Top-tier faculty with active global research collaborations',
      'Stellar placement record with top Fortune 500 recruiters',
      'Cutting-edge incubation and start-up support ecosystems',
      'Located in the heart of South Delhi with robust connectivity'
    ]
  },
  {
    id: 'vit-vellore',
    name: 'Vellore Institute of Technology (VIT)',
    location: 'Vellore, Tamil Nadu',
    rating: 4.5,
    type: 'Engineering',
    established: 1984,
    campusSize: '370 Acres',
    averagePackage: 'INR 9.2 LPA',
    highestPackage: 'INR 1.02 Crore PA',
    coursesOffered: ['B.Tech CSE', 'B.Tech ECE', 'B.Tech Mechanical', 'MCA', 'MBA'],
    logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80',
    description: 'Vellore Institute of Technology is a highly acclaimed private research university offering advanced multi-disciplinary programs. VIT has been ranked as the #1 private engineering institution in India, widely recognized for its robust curriculum and vibrant multicultural campus.',
    rank: 'NIRF #11 (Engineering)',
    keyHighlights: [
      'Fully Flexible Credit System (FFCS) for customized learning',
      'Over 900+ global corporate recruiters visiting the campus yearly',
      'State-of-the-art laboratory and experimental facilities',
      'Strong international transfer and study abroad opportunities'
    ]
  },
  {
    id: 'sibm-pune',
    name: 'Symbiosis Institute of Business Management (SIBM)',
    location: 'Lavale, Pune',
    rating: 4.7,
    type: 'Management',
    established: 1978,
    campusSize: '350 Acres',
    averagePackage: 'INR 26.8 LPA',
    highestPackage: 'INR 49.0 LPA',
    coursesOffered: ['MBA Finance', 'MBA Marketing', 'MBA HR', 'MBA Operations'],
    logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5c?w=800&auto=format&fit=crop&q=80',
    description: 'SIBM Pune is one of India\'s highly coveted business schools, known for producing exceptional industry leaders. Set in a breathtaking hilltop campus in Pune, it offers a rigorous practical business curriculum driven by global industry trends.',
    rank: 'NIRF #17 (Management)',
    keyHighlights: [
      'Breathtaking eco-friendly hilltop campus at Lavale, Pune',
      '100% placement track record in premium FMCG, Tech, and Consulting firms',
      'Distinguished alumni network occupying global leadership roles',
      'Intense corporate interactions, guest lectures, and live case-studies'
    ]
  },
  {
    id: 'kmc-manipal',
    name: 'Kasturba Medical College (KMC)',
    location: 'Manipal, Karnataka',
    rating: 4.8,
    type: 'Medical',
    established: 1953,
    campusSize: '600 Acres',
    averagePackage: 'INR 14.0 LPA',
    highestPackage: 'INR 28.0 LPA',
    coursesOffered: ['MBBS', 'MD Pediatrics', 'MS Orthopaedics', 'B.Sc Allied Health'],
    logo: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80',
    description: 'Kasturba Medical College is one of the most prestigious medical colleges in India, recognized globally for producing world-class medical practitioners. It features a massive super-specialty teaching hospital, rendering incredible clinical exposure.',
    rank: 'NIRF #9 (Medical)',
    keyHighlights: [
      'Recognized by WHO, GMC UK, and medical councils worldwide',
      'Immense clinical exposure in 2030-bed multi-specialty hospital',
      'Outstanding alumni footprints in US, UK, and Australian healthcare systems',
      'Rich multi-disciplinary research funding and modern simulation labs'
    ]
  },
  {
    id: 'sharda-univ',
    name: 'Sharda University',
    location: 'Greater Noida, Delhi NCR',
    rating: 4.2,
    type: 'Science',
    established: 2009,
    campusSize: '63 Acres',
    averagePackage: 'INR 6.5 LPA',
    highestPackage: 'INR 45.0 LPA',
    coursesOffered: ['B.Tech CSE', 'MBA Global Business', 'MBBS', 'B.Design'],
    logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format&fit=crop&q=80',
    description: 'Sharda University is a leading global multidisciplinary university in Northern India. Recognized for its commitment to global diversity, the university has over 95+ national/international university tie-ups and students from 80+ countries.',
    rank: 'A+ Grade NAAC Accredited',
    keyHighlights: [
      'Strong global curriculum with students representing 85+ countries',
      'Over 150+ international partnerships and student swap programs',
      'On-campus 1200+ bed Sharda Super-specialty Hospital for medical training',
      'Over 100% multi-job placement offers for technical departments'
    ]
  },
  {
    id: 'rvce-blr',
    name: 'RV College of Engineering (RVCE)',
    location: 'Mysuru Road, Bengaluru',
    rating: 4.6,
    type: 'Engineering',
    established: 1963,
    campusSize: '50 Acres',
    averagePackage: 'INR 11.4 LPA',
    highestPackage: 'INR 62.0 LPA',
    coursesOffered: ['B.E. Computer Science', 'B.E. Information Science', 'M.Tech'],
    logo: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=120&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1598986646512-93d5be160d75?w=800&auto=format&fit=crop&q=80',
    description: 'RV College of Engineering is an elite self-financing engineering institution located in Bengaluru, the Silicon Valley of India. Run by the Rashtreeya Sikshana Samithi Trust, RVCE has pioneered engineering excellence with extensive industry partnerships.',
    rank: 'Ranked in Top 10 Private Colleges',
    keyHighlights: [
      'Unmatched location advantage in the IT Hub of India (Bengaluru)',
      'Exceptional internship and pre-placement offers from top tech giants',
      'Extensive collaborative projects with agencies like ISRO, DRDO, and Wipro',
      'Active student-run research clubs designing electric and hybrid cars'
    ]
  }
];

export const COURSES: Course[] = [
  {
    id: 'btech',
    name: 'B.Tech / B.E.',
    fullName: 'Bachelor of Technology / Engineering',
    duration: '4 Years (8 Semesters)',
    eligibility: '10+2 with Physics, Chemistry, Maths (Min 50-60%) + JEE Main / State Entrance',
    averageFee: 'INR 1.5 - 4.5 Lakhs / Year',
    popularSpecializations: ['Computer Science & Engg', 'Artificial Intelligence & ML', 'Electronics & Comm', 'Information Technology'],
    description: 'The standard undergraduate degree in engineering, focusing on core engineering principles, laboratory training, software development, and technical project implementations.'
  },
  {
    id: 'mba',
    name: 'MBA / PGDM',
    fullName: 'Master of Business Administration',
    duration: '2 Years (4 Semesters)',
    eligibility: 'Graduation in any stream (Min 50%) + CAT / MAT / XAT / CMAT entrance score',
    averageFee: 'INR 3.0 - 12.0 Lakhs / Year',
    popularSpecializations: ['Marketing Management', 'Financial Analysis', 'Human Resource Management', 'Business Analytics & Operations'],
    description: 'A professional postgraduate degree program designed to build core management skills, strategic leadership, financial literacy, entrepreneurial drive, and high-level corporate networking.'
  },
  {
    id: 'mbbs',
    name: 'MBBS',
    fullName: 'Bachelor of Medicine, Bachelor of Surgery',
    duration: '5.5 Years (including 1 Year Internship)',
    eligibility: '10+2 with Biology, Physics, Chemistry (Min 50%) + NEET-UG Qualified',
    averageFee: 'INR 4.0 - 18.0 Lakhs / Year',
    popularSpecializations: ['General Medicine', 'Paediatrics', 'Orthopaedics', 'General Surgery'],
    description: 'The primary medical degree required to practice medicine and surgery in India. Highly structured clinical training with immersive hospital internships.'
  },
  {
    id: 'mca',
    name: 'MCA',
    fullName: 'Master of Computer Applications',
    duration: '2 Years (4 Semesters)',
    eligibility: 'BCA / B.Sc Computer Science / B.Tech or graduation with Mathematics at 10+2 level',
    averageFee: 'INR 1.0 - 2.5 Lakhs / Year',
    popularSpecializations: ['Cloud Computing', 'Full-Stack Development', 'Mobile App Development', 'Cyber Security'],
    description: 'Advanced postgraduate course in computer science focusing on application software development, database designs, enterprise computing, and cloud architectures.'
  },
  {
    id: 'bba',
    name: 'BBA',
    fullName: 'Bachelor of Business Administration',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 from any recognized board in any stream (Min 50%)',
    averageFee: 'INR 1.0 - 3.0 Lakhs / Year',
    popularSpecializations: ['Finance', 'Marketing', 'Digital Business', 'International Business'],
    description: 'A versatile undergraduate program providing foundational knowledge of business structures, operations, management principles, and early exposure to corporate strategies.'
  },
  {
    id: 'bca',
    name: 'BCA',
    fullName: 'Bachelor of Computer Applications',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 with English and Mathematics / Computer Science as subject',
    averageFee: 'INR 0.8 - 2.0 Lakhs / Year',
    popularSpecializations: ['Data Science', 'Web Development', 'Software Engineering', 'Networking'],
    description: 'A popular undergraduate course that introduces students to software engineering, internet technologies, databases, and computer programming languages.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    studentName: 'Rahul Verma',
    collegeName: 'IIT Delhi',
    courseName: 'B.Tech CSE',
    yearOfAdmission: 2024,
    feedback: 'SEAT LOCK cleared all my doubts regarding eligibility, cut-offs, and branches. Their counselor patiently guided me through the counseling stages and kept me updated. Absolutely recommended!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: '2',
    studentName: 'Sneha Deshmukh',
    collegeName: 'SIBM Pune',
    courseName: 'MBA Finance',
    yearOfAdmission: 2025,
    feedback: 'I was extremely stressed during MBA admissions. The counselors at SEAT LOCK helped me with my college shortlisting and interview preparations. I got converted in my dream institution!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: '3',
    studentName: 'Anshul Sharma',
    collegeName: 'KMC Manipal',
    courseName: 'MBBS',
    yearOfAdmission: 2023,
    feedback: 'Medical counseling is highly complex with multiple rounds and state-wise quotas. SEAT LOCK made the choice-filling so easy, helping me secure my medical seat flawlessly. Thank you team!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
  }
];

export const SERVICES = [
  {
    title: 'Career Assessment',
    description: 'Detailed analysis of interests, strengths, and goals to match you with the exact right streams.'
  },
  {
    title: 'College Selection',
    description: 'Dynamic comparisons of 500+ Indian & global institutes based on ranking, real fees, placements, and reviews.'
  },
  {
    title: 'Form Assistance',
    description: 'Step-by-step guidance on application processes, documentation, registration portals, and dates.'
  },
  {
    title: 'Counseling & Allotment',
    description: 'Expert strategies for choice-filling, seat freezes, floats, rounds, and physical document verification.'
  }
];
