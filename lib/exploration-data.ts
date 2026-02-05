export type Stream = 'science' | 'commerce' | 'arts' | 'vocational' | 'skill' | 'sports'

export interface ExplorationItem {
  id: string
  name: string
  stream: Stream
  type: 'exam' | 'course' | 'certification' | 'training'
  description: string
  eligibility: string[]
  entranceExams: string[]
  duration: string
  feeRange: string
  careerOpportunities: string[]
  applicationProcess: string[]
  certificationValue: string
  topInstitutes: Institute[]
  highlights: string[]
}

export interface Institute {
  id: string
  name: string
  location: string
  rating: number
  fees: string
  placements: string
  courses: string[]
  facilities: string[]
  accreditation: string
}

export interface UserPreferences {
  stream: Stream | null
  interests: string[]
  location: string
  budget: string
  careerGoals: string[]
}

export const streams: { id: Stream; name: string; icon: string; description: string; color: string }[] = [
  {
    id: 'science',
    name: 'Science',
    icon: 'flask',
    description: 'Physics, Chemistry, Biology, Mathematics - Path to Engineering, Medicine, Research',
    color: 'bg-blue-500'
  },
  {
    id: 'commerce',
    name: 'Commerce',
    icon: 'briefcase',
    description: 'Accountancy, Business Studies, Economics - Path to CA, MBA, Banking',
    color: 'bg-teal-500'
  },
  {
    id: 'arts',
    name: 'Arts/Humanities',
    icon: 'palette',
    description: 'History, Political Science, Psychology, Literature - Path to Law, Civil Services, Media',
    color: 'bg-purple-500'
  },
  {
    id: 'vocational',
    name: 'Vocational',
    icon: 'wrench',
    description: 'ITI, Polytechnic, Diploma courses - Practical skill-based education',
    color: 'bg-amber-500'
  },
  {
    id: 'skill',
    name: 'Skill-based',
    icon: 'code',
    description: 'Digital Marketing, Coding, Design - Industry-ready certifications',
    color: 'bg-pink-500'
  },
  {
    id: 'sports',
    name: 'Sports',
    icon: 'trophy',
    description: 'Professional Sports, Physical Education, Sports Management',
    color: 'bg-red-500'
  }
]

export const explorationItems: ExplorationItem[] = [
  // Science Stream
  {
    id: 'jee-main',
    name: 'JEE Main',
    stream: 'science',
    type: 'exam',
    description: 'Joint Entrance Examination for admission to NITs, IIITs, and other engineering colleges',
    eligibility: ['Class 12 passed with Physics, Chemistry, and Mathematics', 'Minimum 75% aggregate (65% for reserved categories)', 'Age limit: 25 years (30 for reserved)'],
    entranceExams: ['JEE Main Paper 1 for B.E./B.Tech', 'JEE Main Paper 2 for B.Arch/B.Planning'],
    duration: 'Exam conducted twice a year (January & April)',
    feeRange: '₹650 - ₹1,300',
    careerOpportunities: ['Software Engineer', 'Civil Engineer', 'Mechanical Engineer', 'Data Scientist', 'Research Scientist'],
    applicationProcess: ['Register on NTA website', 'Fill application form', 'Upload documents', 'Pay examination fee', 'Download admit card'],
    certificationValue: 'Gateway to top engineering colleges in India',
    highlights: ['Computer-based test', '90 questions in 3 hours', 'Percentile-based ranking'],
    topInstitutes: [
      { id: 'nit-trichy', name: 'NIT Trichy', location: 'Tamil Nadu', rating: 4.8, fees: '₹1.5-2 Lakhs/year', placements: '95%+ placement rate', courses: ['B.Tech CSE', 'B.Tech ECE', 'B.Tech Mechanical'], facilities: ['Central Library', 'Sports Complex', 'Hostels'], accreditation: 'NAAC A++' },
      { id: 'nit-warangal', name: 'NIT Warangal', location: 'Telangana', rating: 4.7, fees: '₹1.5-2 Lakhs/year', placements: '90%+ placement rate', courses: ['B.Tech CSE', 'B.Tech EEE', 'B.Tech Civil'], facilities: ['Innovation Hub', 'Research Centers', 'Hostels'], accreditation: 'NAAC A++' }
    ]
  },
  {
    id: 'neet-ug',
    name: 'NEET-UG',
    stream: 'science',
    type: 'exam',
    description: 'National Eligibility cum Entrance Test for MBBS, BDS, and other medical courses',
    eligibility: ['Class 12 passed with Physics, Chemistry, and Biology', 'Minimum 50% aggregate (40% for reserved)', 'Age: 17-25 years'],
    entranceExams: ['Single entrance exam for all medical colleges'],
    duration: 'Exam conducted once a year (May)',
    feeRange: '₹1,600 - ₹1,700',
    careerOpportunities: ['Doctor (MBBS)', 'Dentist (BDS)', 'Veterinary Doctor', 'Pharmacist', 'Medical Researcher'],
    applicationProcess: ['Register on NTA NEET portal', 'Fill application form', 'Upload photo and signature', 'Pay fee online', 'Download admit card'],
    certificationValue: 'Mandatory for admission to all medical colleges in India',
    highlights: ['Pen-paper based exam', '200 questions', '720 marks total'],
    topInstitutes: [
      { id: 'aiims-delhi', name: 'AIIMS Delhi', location: 'New Delhi', rating: 4.9, fees: '₹1,628/year', placements: '100% placement', courses: ['MBBS', 'MD', 'MS'], facilities: ['Super-specialty Hospital', 'Research Labs', 'Library'], accreditation: 'Institute of National Importance' }
    ]
  },
  {
    id: 'bsc-physics',
    name: 'B.Sc Physics',
    stream: 'science',
    type: 'course',
    description: 'Undergraduate degree in Physics covering mechanics, thermodynamics, optics, and modern physics',
    eligibility: ['Class 12 with Physics and Mathematics', 'Minimum 50% aggregate'],
    entranceExams: ['CUET-UG', 'University-specific entrance tests'],
    duration: '3 years',
    feeRange: '₹15,000 - ₹2,00,000/year',
    careerOpportunities: ['Research Scientist', 'Data Analyst', 'Lab Technician', 'Science Teacher', 'Nuclear Physicist'],
    applicationProcess: ['Apply through CUET or university portal', 'Submit documents', 'Attend counselling'],
    certificationValue: 'Foundation for M.Sc and research careers',
    highlights: ['Practical lab work', 'Research opportunities', 'Industry internships'],
    topInstitutes: [
      { id: 'st-stephens', name: "St. Stephen's College", location: 'Delhi', rating: 4.8, fees: '₹25,000/year', placements: 'Strong alumni network', courses: ['B.Sc Physics', 'B.Sc Chemistry'], facilities: ['Modern Labs', 'Library', 'Sports'], accreditation: 'NAAC A++' }
    ]
  },
  {
    id: 'data-science-cert',
    name: 'Data Science Certification',
    stream: 'science',
    type: 'certification',
    description: 'Professional certification in data science, machine learning, and analytics',
    eligibility: ['Basic knowledge of mathematics and statistics', 'Programming fundamentals helpful'],
    entranceExams: ['No entrance exam required'],
    duration: '3-12 months',
    feeRange: '₹20,000 - ₹2,00,000',
    careerOpportunities: ['Data Scientist', 'ML Engineer', 'Business Analyst', 'AI Researcher'],
    applicationProcess: ['Choose platform (Coursera, edX, etc.)', 'Enroll in course', 'Complete assignments', 'Get certified'],
    certificationValue: 'Industry-recognized credential for tech careers',
    highlights: ['Hands-on projects', 'Industry mentorship', 'Flexible learning'],
    topInstitutes: [
      { id: 'iitm-online', name: 'IIT Madras Online', location: 'Online', rating: 4.7, fees: '₹3,00,000', placements: 'Career support provided', courses: ['BS in Data Science'], facilities: ['Online Labs', 'Mentorship', 'Projects'], accreditation: 'IIT Madras' }
    ]
  },
  // Commerce Stream
  {
    id: 'ca-foundation',
    name: 'CA Foundation',
    stream: 'commerce',
    type: 'exam',
    description: 'Entry-level examination for Chartered Accountancy course by ICAI',
    eligibility: ['Class 12 passed in Commerce/Science/Arts', 'No minimum percentage required'],
    entranceExams: ['CA Foundation Exam (4 papers)'],
    duration: 'Foundation: 4 months | Intermediate: 8 months | Final: 2.5 years',
    feeRange: '₹11,200 for Foundation',
    careerOpportunities: ['Chartered Accountant', 'Financial Analyst', 'Auditor', 'Tax Consultant', 'CFO'],
    applicationProcess: ['Register with ICAI', 'Complete 4 months study period', 'Appear for exam', 'Clear all 4 papers'],
    certificationValue: 'Most prestigious accounting qualification in India',
    highlights: ['Self-paced learning', 'Article ship training', 'Global recognition'],
    topInstitutes: [
      { id: 'icai', name: 'ICAI Chapters', location: 'Pan India', rating: 4.9, fees: '₹35,000 total course', placements: '100% employable', courses: ['CA Foundation', 'CA Intermediate', 'CA Final'], facilities: ['Study Materials', 'Mock Tests', 'Coaching'], accreditation: 'ICAI' }
    ]
  },
  {
    id: 'bcom-hons',
    name: 'B.Com (Hons)',
    stream: 'commerce',
    type: 'course',
    description: 'Bachelor of Commerce with specialization in Accounting, Finance, or Business',
    eligibility: ['Class 12 with Commerce', 'Minimum 50% aggregate', 'Mathematics/Business Maths preferred'],
    entranceExams: ['CUET-UG', 'DU JAT', 'University entrance tests'],
    duration: '3 years',
    feeRange: '₹10,000 - ₹3,00,000/year',
    careerOpportunities: ['Accountant', 'Financial Analyst', 'Bank Manager', 'Business Consultant', 'Entrepreneur'],
    applicationProcess: ['Apply through CUET', 'Submit academic documents', 'Attend counselling', 'Confirm admission'],
    certificationValue: 'Foundation for MBA, CA, and corporate careers',
    highlights: ['Internship opportunities', 'Industry exposure', 'Placement support'],
    topInstitutes: [
      { id: 'srcc', name: 'SRCC Delhi', location: 'Delhi', rating: 4.9, fees: '₹35,000/year', placements: '100% placement', courses: ['B.Com Hons', 'Economics Hons'], facilities: ['Library', 'Auditorium', 'Placement Cell'], accreditation: 'NAAC A++' }
    ]
  },
  {
    id: 'cma',
    name: 'CMA (Cost Management Accountant)',
    stream: 'commerce',
    type: 'certification',
    description: 'Professional certification in cost and management accounting',
    eligibility: ['Class 12 passed', 'Graduation for intermediate level'],
    entranceExams: ['CMA Foundation Exam'],
    duration: 'Foundation: 8 months | Intermediate: 10 months | Final: 18 months',
    feeRange: '₹6,000 - ₹25,000',
    careerOpportunities: ['Cost Accountant', 'Management Accountant', 'Financial Controller', 'CFO'],
    applicationProcess: ['Register with ICMAI', 'Complete study period', 'Appear for exams'],
    certificationValue: 'Recognized globally for cost management expertise',
    highlights: ['Industry-relevant curriculum', 'Practical training', 'Government recognition'],
    topInstitutes: [
      { id: 'icmai', name: 'ICMAI Chapters', location: 'Pan India', rating: 4.6, fees: '₹25,000 total', placements: 'High demand in industry', courses: ['CMA Foundation', 'CMA Intermediate', 'CMA Final'], facilities: ['Study Materials', 'Online Classes'], accreditation: 'ICMAI' }
    ]
  },
  // Arts/Humanities Stream
  {
    id: 'clat',
    name: 'CLAT (Law Entrance)',
    stream: 'arts',
    type: 'exam',
    description: 'Common Law Admission Test for admission to National Law Universities',
    eligibility: ['Class 12 passed in any stream', 'Minimum 45% aggregate (40% for reserved)', 'Age limit: 20 years for UG'],
    entranceExams: ['CLAT UG for 5-year LLB', 'CLAT PG for LLM'],
    duration: 'Exam conducted once a year (December)',
    feeRange: '₹4,000 - ₹4,500',
    careerOpportunities: ['Advocate', 'Corporate Lawyer', 'Judge', 'Legal Advisor', 'Legal Journalist'],
    applicationProcess: ['Register on CLAT website', 'Fill application form', 'Upload documents', 'Pay fee', 'Download admit card'],
    certificationValue: 'Gateway to top law schools in India',
    highlights: ['150 questions in 2 hours', 'Sections: English, GK, Reasoning, Maths, Legal Aptitude'],
    topInstitutes: [
      { id: 'nlsiu', name: 'NLSIU Bangalore', location: 'Karnataka', rating: 4.9, fees: '₹2.5 Lakhs/year', placements: '100% placement', courses: ['BA LLB', 'LLM'], facilities: ['Moot Court', 'Legal Aid Centre', 'Library'], accreditation: 'Bar Council of India' }
    ]
  },
  {
    id: 'ba-psychology',
    name: 'BA Psychology',
    stream: 'arts',
    type: 'course',
    description: 'Undergraduate degree exploring human behavior, cognition, and mental processes',
    eligibility: ['Class 12 in any stream', 'Minimum 50% aggregate'],
    entranceExams: ['CUET-UG', 'University entrance tests'],
    duration: '3 years',
    feeRange: '₹20,000 - ₹2,00,000/year',
    careerOpportunities: ['Clinical Psychologist', 'Counselor', 'HR Professional', 'Research Psychologist', 'Therapist'],
    applicationProcess: ['Apply through CUET', 'Submit documents', 'Merit-based admission'],
    certificationValue: 'Foundation for MA Psychology and clinical practice',
    highlights: ['Practical training', 'Internship opportunities', 'Research projects'],
    topInstitutes: [
      { id: 'lsr', name: 'Lady Shri Ram College', location: 'Delhi', rating: 4.8, fees: '₹30,000/year', placements: 'Strong placement record', courses: ['BA Psychology', 'MA Psychology'], facilities: ['Psychology Lab', 'Counselling Centre'], accreditation: 'NAAC A++' }
    ]
  },
  {
    id: 'upsc-prep',
    name: 'UPSC Civil Services Preparation',
    stream: 'arts',
    type: 'training',
    description: 'Comprehensive preparation program for UPSC Civil Services Examination',
    eligibility: ['Graduate in any discipline', 'Age: 21-32 years (relaxation for reserved)'],
    entranceExams: ['UPSC Prelims', 'UPSC Mains', 'Interview'],
    duration: '1-2 years preparation',
    feeRange: '₹50,000 - ₹2,00,000',
    careerOpportunities: ['IAS Officer', 'IPS Officer', 'IFS Officer', 'IRS Officer'],
    applicationProcess: ['Choose coaching or self-study', 'Create study plan', 'Appear for prelims', 'Clear mains and interview'],
    certificationValue: 'Path to prestigious civil services',
    highlights: ['Optional subject choice', 'Essay and ethics papers', 'Personality test'],
    topInstitutes: [
      { id: 'vajiram', name: 'Vajiram & Ravi', location: 'Delhi', rating: 4.7, fees: '₹1,50,000', placements: 'Highest selections', courses: ['GS Foundation', 'Optional Subjects'], facilities: ['Test Series', 'Interview Guidance'], accreditation: 'Private Institute' }
    ]
  },
  // Vocational Stream
  {
    id: 'iti-electrician',
    name: 'ITI Electrician',
    stream: 'vocational',
    type: 'training',
    description: 'Industrial Training Institute course for electrical trade skills',
    eligibility: ['Class 10 passed', 'Minimum 35% aggregate'],
    entranceExams: ['State ITI entrance test', 'Merit-based admission'],
    duration: '2 years',
    feeRange: '₹2,000 - ₹50,000/year',
    careerOpportunities: ['Electrician', 'Electrical Supervisor', 'Maintenance Technician', 'Self-employed contractor'],
    applicationProcess: ['Apply on state ITI portal', 'Submit documents', 'Attend counselling'],
    certificationValue: 'NCVT/SCVT certified - nationally recognized',
    highlights: ['80% practical training', 'Apprenticeship opportunities', 'Government job eligibility'],
    topInstitutes: [
      { id: 'iti-pusa', name: 'ITI Pusa Delhi', location: 'Delhi', rating: 4.5, fees: '₹5,000/year', placements: '85% placement', courses: ['Electrician', 'Fitter', 'Welder'], facilities: ['Modern Workshops', 'Hostel'], accreditation: 'NCVT' }
    ]
  },
  {
    id: 'polytechnic-diploma',
    name: 'Polytechnic Diploma',
    stream: 'vocational',
    type: 'course',
    description: 'Diploma in Engineering for technical education and practical skills',
    eligibility: ['Class 10 passed with Science and Maths', 'Minimum 35% aggregate'],
    entranceExams: ['State Polytechnic Entrance (CET)', 'Direct admission in some states'],
    duration: '3 years',
    feeRange: '₹10,000 - ₹1,00,000/year',
    careerOpportunities: ['Junior Engineer', 'Technical Supervisor', 'CAD Technician', 'Quality Inspector'],
    applicationProcess: ['Apply on state technical education portal', 'Appear for entrance', 'Counselling-based admission'],
    certificationValue: 'Lateral entry to B.Tech 2nd year possible',
    highlights: ['Industry internships', 'Practical focus', 'Quick employment'],
    topInstitutes: [
      { id: 'pusa-polytechnic', name: 'Pusa Polytechnic', location: 'Delhi', rating: 4.4, fees: '₹25,000/year', placements: '80% placement', courses: ['Civil', 'Electrical', 'Mechanical'], facilities: ['Labs', 'Workshops', 'Library'], accreditation: 'AICTE' }
    ]
  },
  {
    id: 'paramedical-diploma',
    name: 'Paramedical Diploma',
    stream: 'vocational',
    type: 'course',
    description: 'Diploma courses in medical lab technology, radiology, physiotherapy',
    eligibility: ['Class 12 with Science (PCB preferred)', 'Minimum 50% aggregate'],
    entranceExams: ['State paramedical entrance', 'Institute entrance tests'],
    duration: '2-3 years',
    feeRange: '₹30,000 - ₹2,00,000/year',
    careerOpportunities: ['Lab Technician', 'X-Ray Technician', 'Physiotherapist', 'OT Technician'],
    applicationProcess: ['Apply on state health portal', 'Clear entrance exam', 'Document verification'],
    certificationValue: 'Essential for healthcare industry employment',
    highlights: ['Hospital internships', 'Hands-on training', 'Growing demand'],
    topInstitutes: [
      { id: 'aiims-paramedical', name: 'AIIMS School of Paramedical', location: 'Delhi', rating: 4.8, fees: '₹15,000/year', placements: '95% placement', courses: ['MLT', 'Radiology', 'OT Tech'], facilities: ['Hospital Training', 'Modern Labs'], accreditation: 'MCI recognized' }
    ]
  },
  // Skill-based Stream
  {
    id: 'digital-marketing',
    name: 'Digital Marketing Course',
    stream: 'skill',
    type: 'certification',
    description: 'Comprehensive training in SEO, SEM, social media marketing, and analytics',
    eligibility: ['Class 12 passed', 'Basic computer knowledge'],
    entranceExams: ['No entrance exam'],
    duration: '3-6 months',
    feeRange: '₹20,000 - ₹1,50,000',
    careerOpportunities: ['Digital Marketing Manager', 'SEO Specialist', 'Social Media Manager', 'Content Strategist', 'PPC Expert'],
    applicationProcess: ['Choose institute or online platform', 'Enroll in course', 'Complete modules', 'Get certified'],
    certificationValue: 'Google, HubSpot, Meta certifications highly valued',
    highlights: ['Live projects', 'Industry tools training', 'Freelance opportunities'],
    topInstitutes: [
      { id: 'google-cert', name: 'Google Digital Garage', location: 'Online', rating: 4.8, fees: 'Free', placements: 'Self-paced career', courses: ['Fundamentals of Digital Marketing'], facilities: ['Video Lessons', 'Quizzes', 'Certificate'], accreditation: 'Google' }
    ]
  },
  {
    id: 'web-development',
    name: 'Full Stack Web Development',
    stream: 'skill',
    type: 'training',
    description: 'Learn frontend, backend, and database technologies for web development',
    eligibility: ['Class 12 passed', 'Logical thinking ability', 'Basic computer skills'],
    entranceExams: ['Aptitude test by some institutes'],
    duration: '6-12 months',
    feeRange: '₹50,000 - ₹3,00,000',
    careerOpportunities: ['Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'Software Engineer', 'Freelancer'],
    applicationProcess: ['Choose bootcamp or course', 'Complete pre-work', 'Attend classes', 'Build portfolio'],
    certificationValue: 'Portfolio and skills matter more than certificate',
    highlights: ['Project-based learning', 'GitHub portfolio', 'Interview preparation'],
    topInstitutes: [
      { id: 'scaler', name: 'Scaler Academy', location: 'Online', rating: 4.7, fees: '₹3,00,000', placements: '90%+ placement', courses: ['Full Stack', 'Data Science', 'System Design'], facilities: ['Mentorship', 'Career Support', 'Projects'], accreditation: 'Private' }
    ]
  },
  {
    id: 'graphic-design',
    name: 'Graphic Design Certification',
    stream: 'skill',
    type: 'certification',
    description: 'Learn visual design, UI/UX, branding, and creative software tools',
    eligibility: ['Class 12 passed', 'Creative aptitude', 'Portfolio helpful'],
    entranceExams: ['Portfolio review by some institutes'],
    duration: '3-12 months',
    feeRange: '₹30,000 - ₹2,00,000',
    careerOpportunities: ['Graphic Designer', 'UI/UX Designer', 'Brand Designer', 'Art Director', 'Freelance Designer'],
    applicationProcess: ['Choose design school or online course', 'Submit portfolio (if required)', 'Complete course', 'Build professional portfolio'],
    certificationValue: 'Adobe certifications add credibility',
    highlights: ['Software mastery (Adobe Suite)', 'Portfolio development', 'Creative projects'],
    topInstitutes: [
      { id: 'nid', name: 'NID Ahmedabad', location: 'Gujarat', rating: 4.9, fees: '₹3,50,000/year', placements: '100% placement', courses: ['B.Des', 'M.Des'], facilities: ['Design Studios', 'Workshops', 'Exhibition Spaces'], accreditation: 'Institute of National Importance' }
    ]
  },
  // Sports Stream
  {
    id: 'bped',
    name: 'B.P.Ed (Bachelor of Physical Education)',
    stream: 'sports',
    type: 'course',
    description: 'Undergraduate degree in physical education and sports science',
    eligibility: ['Class 12 with 50% aggregate', 'Sports achievement certificate preferred', 'Physical fitness test'],
    entranceExams: ['State B.P.Ed entrance', 'Physical efficiency test'],
    duration: '3-4 years',
    feeRange: '₹20,000 - ₹1,50,000/year',
    careerOpportunities: ['Physical Education Teacher', 'Sports Coach', 'Fitness Trainer', 'Sports Administrator'],
    applicationProcess: ['Apply on university portal', 'Clear written test', 'Pass physical test', 'Interview'],
    certificationValue: 'Mandatory for PE teacher jobs in schools',
    highlights: ['Practical training', 'Coaching certifications', 'School placements'],
    topInstitutes: [
      { id: 'lnipe', name: 'LNIPE Gwalior', location: 'Madhya Pradesh', rating: 4.8, fees: '₹50,000/year', placements: '90% placement', courses: ['B.P.Ed', 'M.P.Ed', 'PhD'], facilities: ['Sports Complex', 'Swimming Pool', 'Gymnasium'], accreditation: 'UGC recognized' }
    ]
  },
  {
    id: 'sports-management',
    name: 'Sports Management Diploma',
    stream: 'sports',
    type: 'certification',
    description: 'Learn sports business, event management, and sports marketing',
    eligibility: ['Graduate in any discipline', 'Sports background preferred'],
    entranceExams: ['NMAT', 'Institute specific tests'],
    duration: '1-2 years',
    feeRange: '₹2,00,000 - ₹15,00,000',
    careerOpportunities: ['Sports Manager', 'Event Coordinator', 'Sports Marketing Manager', 'Team Manager', 'Sports Agent'],
    applicationProcess: ['Apply to sports management institutes', 'Clear entrance/interview', 'Complete course'],
    certificationValue: 'Growing field with excellent opportunities',
    highlights: ['Industry internships', 'Event management', 'Sports business exposure'],
    topInstitutes: [
      { id: 'iism', name: 'IISM Mumbai', location: 'Maharashtra', rating: 4.5, fees: '₹5,00,000', placements: '85% placement', courses: ['PGPSM', 'MBA Sports'], facilities: ['Industry Partnerships', 'Live Events'], accreditation: 'AICTE' }
    ]
  },
  {
    id: 'sports-quota',
    name: 'Sports Quota Admissions',
    stream: 'sports',
    type: 'exam',
    description: 'Special admission category for sports achievers in colleges and government jobs',
    eligibility: ['State/National level sports achievements', 'Valid sports certificates', 'Minimum academic eligibility'],
    entranceExams: ['Sports trials', 'Document verification'],
    duration: 'Admission cycle (varies by institution)',
    feeRange: 'Regular fees with possible scholarships',
    careerOpportunities: ['College admission with relaxed criteria', 'Government job reservations', 'Sports scholarships'],
    applicationProcess: ['Collect sports certificates', 'Apply under sports quota', 'Attend trials', 'Document verification'],
    certificationValue: 'Opens doors to premier institutions',
    highlights: ['Relaxed eligibility', 'Scholarships available', 'Continued sports training'],
    topInstitutes: [
      { id: 'du-sports', name: 'Delhi University Sports Cell', location: 'Delhi', rating: 4.6, fees: 'Standard DU fees', placements: 'DU placement support', courses: ['All UG programs'], facilities: ['Sports Facilities', 'Coaching'], accreditation: 'UGC' }
    ]
  }
]

export const locations = [
  'Pan India',
  'Delhi NCR',
  'Mumbai',
  'Bangalore',
  'Chennai',
  'Kolkata',
  'Hyderabad',
  'Pune',
  'Ahmedabad',
  'Jaipur',
  'Online'
]

export const budgetRanges = [
  { id: 'low', label: 'Below ₹50,000', max: 50000 },
  { id: 'medium', label: '₹50,000 - ₹2,00,000', min: 50000, max: 200000 },
  { id: 'high', label: '₹2,00,000 - ₹5,00,000', min: 200000, max: 500000 },
  { id: 'premium', label: 'Above ₹5,00,000', min: 500000 }
]

export const careerGoalOptions = [
  'High Salary',
  'Job Security',
  'Work-Life Balance',
  'Creative Work',
  'Research & Innovation',
  'Entrepreneurship',
  'Social Impact',
  'Global Opportunities',
  'Quick Employment',
  'Government Job'
]
