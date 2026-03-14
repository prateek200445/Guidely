// ---- Courses ----
export interface Course {
  id: string
  title: string
  category: string
  level: string
  modules: number
  duration: string
  description: string
  image: string
  progress?: number
}

export const courses: Course[] = [
  { id: "intro-coding", title: "Intro to Coding", category: "Technology", level: "Class 8-10", modules: 12, duration: "6 weeks", description: "Learn the basics of programming with Python and Scratch.", image: "/placeholder.svg", progress: 45 },
  { id: "science-experiments", title: "Science Experiment Lab", category: "Science", level: "Class 8-10", modules: 8, duration: "4 weeks", description: "Hands-on experiments in physics and chemistry.", image: "/placeholder.svg" },
  { id: "maths-problem-solving", title: "Maths Problem Solving", category: "Mathematics", level: "Class 8-10", modules: 15, duration: "8 weeks", description: "Master problem solving techniques for competitive maths.", image: "/placeholder.svg" },
  { id: "career-exploration", title: "Career Exploration Mini Course", category: "Career", level: "Class 8-10", modules: 6, duration: "3 weeks", description: "Discover different career paths and what suits you.", image: "/placeholder.svg" },
  { id: "communication-skills", title: "Communication Skills", category: "Soft Skills", level: "Class 8-10", modules: 10, duration: "5 weeks", description: "Build effective communication and public speaking skills.", image: "/placeholder.svg" },
  { id: "jee-foundation", title: "JEE Foundation", category: "Engineering", level: "Class 11-12", modules: 24, duration: "16 weeks", description: "Comprehensive JEE preparation from basics to advanced.", image: "/placeholder.svg", progress: 30 },
  { id: "neet-biology", title: "NEET Biology Mastery", category: "Medical", level: "Class 11-12", modules: 20, duration: "14 weeks", description: "Complete biology syllabus for NEET preparation.", image: "/placeholder.svg" },
  { id: "cuet-prep", title: "CUET Prep", category: "Entrance Exam", level: "Class 11-12", modules: 18, duration: "12 weeks", description: "CUET exam preparation with mock tests and practice.", image: "/placeholder.svg" },
  { id: "commerce-ca", title: "Commerce Basics for CA", category: "Commerce", level: "Class 11-12", modules: 14, duration: "10 weeks", description: "Foundation course for aspiring Chartered Accountants.", image: "/placeholder.svg" },
  { id: "web-dev", title: "Web Development", category: "Technology", level: "College", modules: 30, duration: "20 weeks", description: "Full-stack web development with React, Node.js, and databases.", image: "/placeholder.svg", progress: 60 },
  { id: "ai-ml", title: "AI & Machine Learning", category: "Technology", level: "College", modules: 25, duration: "18 weeks", description: "Introduction to AI, ML, deep learning, and data science.", image: "/placeholder.svg" },
  { id: "interview-prep", title: "Interview Preparation", category: "Career", level: "College", modules: 10, duration: "4 weeks", description: "Ace your placement interviews with mock sessions.", image: "/placeholder.svg" },
]

// ---- Career Paths ----
export interface CareerPath {
  id: string
  title: string
  level: string
  timeline: string
  difficulty: "Easy" | "Medium" | "Hard"
  salaryRange: string
  description: string
  skills: string[]
  exams: string[]
  probability: "High" | "Medium" | "Low"
}

export const careerPaths: CareerPath[] = [
  { id: "science-stream", title: "Science Stream Path", level: "Class 8-10", timeline: "After Class 10", difficulty: "Medium", salaryRange: "Varies", description: "Choose PCM or PCB and open doors to engineering or medical careers.", skills: ["Analytical Thinking", "Problem Solving", "Lab Skills"], exams: ["Board Exams", "Olympiads"], probability: "High" },
  { id: "commerce-stream", title: "Commerce Stream Path", level: "Class 8-10", timeline: "After Class 10", difficulty: "Medium", salaryRange: "Varies", description: "Explore accounting, business, and economics career paths.", skills: ["Numerical Ability", "Business Acumen", "Communication"], exams: ["Board Exams"], probability: "High" },
  { id: "arts-stream", title: "Arts Stream Path", level: "Class 8-10", timeline: "After Class 10", difficulty: "Easy", salaryRange: "Varies", description: "Pursue humanities, law, civil services, or creative careers.", skills: ["Critical Thinking", "Writing", "Research"], exams: ["Board Exams"], probability: "High" },
  { id: "polytechnic", title: "Polytechnic / Diploma Path", level: "Class 8-10", timeline: "After Class 10", difficulty: "Easy", salaryRange: "3-8 LPA", description: "Get job-ready with a diploma in engineering trades.", skills: ["Technical Skills", "Practical Knowledge"], exams: ["State CET"], probability: "High" },
  { id: "jee-engineer", title: "JEE Engineer Path", level: "Class 11-12", timeline: "2-3 years", difficulty: "Hard", salaryRange: "6-30 LPA", description: "Crack JEE and get into top IITs, NITs, and IIITs.", skills: ["Physics", "Chemistry", "Mathematics", "Problem Solving"], exams: ["JEE Main", "JEE Advanced"], probability: "Medium" },
  { id: "neet-doctor", title: "NEET Doctor Path", level: "Class 11-12", timeline: "5.5 years (MBBS)", difficulty: "Hard", salaryRange: "8-25 LPA", description: "Become a doctor by cracking NEET and completing MBBS.", skills: ["Biology", "Chemistry", "Memory", "Patience"], exams: ["NEET-UG"], probability: "Medium" },
  { id: "ca-path", title: "CA Path", level: "Class 11-12", timeline: "4-5 years", difficulty: "Hard", salaryRange: "7-20 LPA", description: "Become a Chartered Accountant through ICAI exams.", skills: ["Accounting", "Tax Law", "Auditing", "Analytics"], exams: ["CA Foundation", "CA Intermediate", "CA Final"], probability: "Medium" },
  { id: "nda-army", title: "NDA Army Path", level: "Class 11-12", timeline: "3 years training", difficulty: "Hard", salaryRange: "8-15 LPA", description: "Join Indian Armed Forces through NDA entrance exam.", skills: ["Physical Fitness", "Leadership", "Discipline"], exams: ["NDA Exam", "SSB Interview"], probability: "Low" },
  { id: "internship-job", title: "Internship to Job Roadmap", level: "College", timeline: "6-12 months", difficulty: "Medium", salaryRange: "4-15 LPA", description: "Build your career from internships to full-time placements.", skills: ["Domain Skills", "Communication", "Resume Building"], exams: ["Campus Placement Tests"], probability: "High" },
  { id: "mba-roadmap", title: "MBA Roadmap", level: "College", timeline: "2 years MBA", difficulty: "Medium", salaryRange: "10-30 LPA", description: "Pursue MBA from top B-schools for management careers.", skills: ["Leadership", "Analytics", "Communication"], exams: ["CAT", "XAT", "GMAT"], probability: "Medium" },
  { id: "govt-exams", title: "Government Exams Roadmap", level: "College", timeline: "1-3 years prep", difficulty: "Hard", salaryRange: "5-15 LPA", description: "Prepare for UPSC, SSC, Banking, and State PSC exams.", skills: ["General Knowledge", "Reasoning", "Current Affairs"], exams: ["UPSC", "SSC CGL", "Bank PO"], probability: "Low" },
]

// ---- Mentors ----
export interface Mentor {
  id: string
  name: string
  title: string
  college: string
  specialization: string
  rating: number
  reviews: number
  sessions: number
  languages: string[]
  fee: string
  available: boolean
  image: string
  bio: string
  experience: string
}

export const mentors: Mentor[] = [
  { id: "m1", name: "Dr. Priya Sharma", title: "Career Counselor", college: "IIT Delhi", specialization: "Engineering & JEE Guidance", rating: 4.9, reviews: 128, sessions: 340, languages: ["English", "Hindi"], fee: "Free", available: true, image: "/placeholder-user.jpg", bio: "Former IIT Delhi student with 8+ years guiding students through JEE preparation and engineering career decisions. Helped 300+ students crack JEE.", experience: "8 years" },
  { id: "m2", name: "Rahul Verma", title: "NEET Mentor", college: "AIIMS Delhi", specialization: "Medical Career Guidance", rating: 4.8, reviews: 95, sessions: 210, languages: ["English", "Hindi"], fee: "₹200/session", available: true, image: "/placeholder-user.jpg", bio: "AIIMS-trained doctor with a passion for mentoring NEET aspirants. Helped 200+ students secure MBBS seats in top medical colleges across India.", experience: "6 years" },
  { id: "m3", name: "Ananya Gupta", title: "CA & Commerce Expert", college: "SRCC Delhi", specialization: "Commerce & CA Preparation", rating: 4.7, reviews: 72, sessions: 150, languages: ["English", "Hindi"], fee: "₹150/session", available: false, image: "/placeholder-user.jpg", bio: "Qualified CA and SRCC alumna with expertise in CA Foundation, Intermediate preparation and commerce career guidance.", experience: "5 years" },
  { id: "m4", name: "Vikram Singh", title: "Tech Career Coach", college: "IIT Bombay", specialization: "Software & AI Careers", rating: 4.9, reviews: 200, sessions: 500, languages: ["English", "Hindi"], fee: "₹300/session", available: true, image: "/placeholder-user.jpg", bio: "Senior Software Engineer at Google with IIT Bombay background. Expert in tech placements, AI/ML career guidance, and coding interview preparation.", experience: "10 years" },
  { id: "m5", name: "Dr. Meena Patel", title: "Wellness Counselor", college: "NIMHANS Bangalore", specialization: "Student Mental Health & Stress", rating: 4.8, reviews: 180, sessions: 420, languages: ["English", "Hindi", "Gujarati"], fee: "Free", available: true, image: "/placeholder-user.jpg", bio: "NIMHANS-certified psychologist specializing in student mental health, exam anxiety, and stress management techniques for academic success.", experience: "12 years" },
  { id: "m6", name: "Arjun Reddy", title: "UPSC Mentor", college: "JNU Delhi", specialization: "Civil Services Preparation", rating: 4.6, reviews: 60, sessions: 90, languages: ["English", "Hindi", "Telugu"], fee: "₹250/session", available: true, image: "/placeholder-user.jpg", bio: "IAS officer (2019 batch) turned mentor. Guided 50+ students to clear UPSC Prelims and Mains with focused preparation strategies and answer writing workshops.", experience: "7 years" },
  { id: "m7", name: "Preethi Nair", title: "NEET Biology Expert", college: "Government Medical College, Kochi", specialization: "Medical Career Guidance", rating: 4.7, reviews: 88, sessions: 175, languages: ["English", "Hindi", "Malayalam"], fee: "₹150/session", available: true, image: "/placeholder-user.jpg", bio: "Experienced biology teacher turned NEET mentor with a track record of helping students improve NEET Biology scores by 50+ marks.", experience: "9 years" },
  { id: "m8", name: "Manish Agarwal", title: "JEE Advanced Coach", college: "IIT Kharagpur", specialization: "Engineering & JEE Guidance", rating: 4.8, reviews: 145, sessions: 280, languages: ["English", "Hindi"], fee: "₹250/session", available: true, image: "/placeholder-user.jpg", bio: "IIT Kharagpur graduate with expert coaching in JEE Advanced Mathematics and Physics. 95%+ of students see significant rank improvement.", experience: "11 years" },
  { id: "m9", name: "Sheryl D'Souza", title: "Stress & Mindfulness Coach", college: "TISS Mumbai", specialization: "Student Mental Health & Stress", rating: 4.9, reviews: 210, sessions: 380, languages: ["English", "Hindi", "Marathi"], fee: "₹150/session", available: true, image: "/placeholder-user.jpg", bio: "TISS-trained counselor specializing in mindfulness, resilience, and academic burnout recovery. Created a 6-week student wellness program adopted by 15+ schools.", experience: "10 years" },
  { id: "m10", name: "Rajesh Kumar", title: "Banking & Finance Mentor", college: "IIM Ahmedabad", specialization: "Commerce & CA Preparation", rating: 4.6, reviews: 55, sessions: 110, languages: ["English", "Hindi"], fee: "₹200/session", available: true, image: "/placeholder-user.jpg", bio: "IIM-A MBA and ex-banker offering expert guidance in banking exam preparation (IBPS, SBI PO) and commerce career planning.", experience: "8 years" },
]

// ---- Exams ----
export interface Exam {
  id: string
  name: string
  fullName: string
  eligibility: string
  syllabus: string[]
  pattern: string
  prepTime: string
  difficulty: "Easy" | "Medium" | "Hard"
  salaryAfter: string
  topColleges: string[]
}

export const exams: Exam[] = [
  { id: "jee", name: "JEE", fullName: "Joint Entrance Examination", eligibility: "Class 12 with PCM, min 75%", syllabus: ["Physics", "Chemistry", "Mathematics"], pattern: "300 marks, 90 questions, 3 hours", prepTime: "1-2 years", difficulty: "Hard", salaryAfter: "6-30 LPA", topColleges: ["IIT Bombay", "IIT Delhi", "IIT Madras", "NIT Trichy"] },
  { id: "neet", name: "NEET", fullName: "National Eligibility cum Entrance Test", eligibility: "Class 12 with PCB, min 50%", syllabus: ["Physics", "Chemistry", "Biology"], pattern: "720 marks, 200 questions, 3.5 hours", prepTime: "1-2 years", difficulty: "Hard", salaryAfter: "8-25 LPA", topColleges: ["AIIMS Delhi", "CMC Vellore", "JIPMER", "Maulana Azad MC"] },
  { id: "cuet", name: "CUET", fullName: "Common University Entrance Test", eligibility: "Class 12 in any stream", syllabus: ["Domain Subjects", "General Test", "Languages"], pattern: "Multiple sections, MCQ format", prepTime: "6-12 months", difficulty: "Medium", salaryAfter: "Varies", topColleges: ["DU", "JNU", "BHU", "Jamia Millia"] },
  { id: "clat", name: "CLAT", fullName: "Common Law Admission Test", eligibility: "Class 12, min 45%", syllabus: ["English", "GK", "Reasoning", "Legal Aptitude", "Maths"], pattern: "150 questions, 2 hours", prepTime: "1 year", difficulty: "Medium", salaryAfter: "8-25 LPA", topColleges: ["NLSIU Bangalore", "NALSAR Hyderabad", "NLU Delhi"] },
  { id: "nda", name: "NDA", fullName: "National Defence Academy", eligibility: "Class 12, age 16.5-19.5", syllabus: ["Maths", "General Ability Test"], pattern: "900 marks written + SSB", prepTime: "6-12 months", difficulty: "Hard", salaryAfter: "8-15 LPA", topColleges: ["NDA Khadakwasla", "IMA Dehradun"] },
  { id: "ca-foundation", name: "CA Foundation", fullName: "Chartered Accountancy Foundation", eligibility: "Class 12 passed", syllabus: ["Accounting", "Business Law", "Maths & Statistics", "Business Economics"], pattern: "4 papers, 400 marks", prepTime: "4-8 months", difficulty: "Medium", salaryAfter: "7-20 LPA", topColleges: ["ICAI Chapters across India"] },
]

// ---- Deadlines ----
export interface Deadline {
  id: string
  title: string
  date: string
  category: "exam" | "application" | "scholarship" | "event" | "personal"
  priority: "high" | "medium" | "low"
}

export const deadlines: Deadline[] = [
  { id: "d1", title: "JEE Main Registration", date: "2026-03-15", category: "exam", priority: "high" },
  { id: "d2", title: "MBA Application - IIM", date: "2026-03-20", category: "application", priority: "high" },
  { id: "d3", title: "Python Certification Exam", date: "2026-04-01", category: "exam", priority: "medium" },
  { id: "d4", title: "National Scholarship Deadline", date: "2026-04-10", category: "scholarship", priority: "high" },
  { id: "d5", title: "College Fest Registration", date: "2026-03-28", category: "event", priority: "low" },
  { id: "d6", title: "Board Exam - Physics", date: "2026-03-05", category: "exam", priority: "high" },
  { id: "d7", title: "NEET Mock Test Series", date: "2026-03-12", category: "exam", priority: "medium" },
  { id: "d8", title: "Internship Application - Google", date: "2026-04-15", category: "application", priority: "medium" },
]

// ---- Resources ----
export interface Resource {
  id: string
  title: string
  type: "notes" | "pdf" | "video" | "template" | "book" | "guide"
  category: string
  level: string
  downloads: number
  rating: number
}

export const resources: Resource[] = [
  { id: "r1", title: "NCERT Physics Class 12 Notes", type: "notes", category: "Physics", level: "Class 12", downloads: 12400, rating: 4.8 },
  { id: "r2", title: "JEE Maths Formula Sheet", type: "pdf", category: "Mathematics", level: "Class 11-12", downloads: 8900, rating: 4.7 },
  { id: "r3", title: "NEET Biology Quick Revision", type: "notes", category: "Biology", level: "Class 11-12", downloads: 7600, rating: 4.6 },
  { id: "r4", title: "Resume Template for Freshers", type: "template", category: "Career", level: "College", downloads: 5200, rating: 4.5 },
  { id: "r5", title: "Career Exploration Video Series", type: "video", category: "Career", level: "Class 8-10", downloads: 3400, rating: 4.9 },
  { id: "r6", title: "Scholarship Application Guide", type: "guide", category: "Scholarship", level: "All", downloads: 6100, rating: 4.7 },
  { id: "r7", title: "CUET English Practice Papers", type: "pdf", category: "English", level: "Class 12", downloads: 4300, rating: 4.4 },
  { id: "r8", title: "Data Science Roadmap PDF", type: "pdf", category: "Technology", level: "College", downloads: 9800, rating: 4.8 },
  { id: "r9", title: "Commerce Basics - NCERT Summary", type: "notes", category: "Commerce", level: "Class 11-12", downloads: 3200, rating: 4.3 },
  { id: "r10", title: "Interview Prep Guide", type: "guide", category: "Career", level: "College", downloads: 7100, rating: 4.6 },
]

// ---- Events ----
export interface EventItem {
  id: string
  title: string
  date: string
  type: "hackathon" | "seminar" | "webinar" | "competition" | "fest" | "workshop"
  location: string
  mode: "online" | "offline" | "hybrid"
  description: string
}

export const events: EventItem[] = [
  { id: "e1", title: "National Coding Hackathon", date: "2026-03-22", type: "hackathon", location: "Online", mode: "online", description: "48-hour coding challenge with prizes worth 5 lakhs." },
  { id: "e2", title: "Career Guidance Seminar", date: "2026-03-18", type: "seminar", location: "Delhi", mode: "offline", description: "Expert talks on choosing the right career path after 12th." },
  { id: "e3", title: "AI & ML Workshop", date: "2026-04-05", type: "workshop", location: "Online", mode: "online", description: "Hands-on workshop on building ML models with Python." },
  { id: "e4", title: "Science Olympiad 2026", date: "2026-04-20", type: "competition", location: "Pan India", mode: "hybrid", description: "National level science competition for Class 8-12 students." },
  { id: "e5", title: "College Fest - Techfest", date: "2026-03-30", type: "fest", location: "Mumbai", mode: "offline", description: "IIT Bombay's annual tech festival with competitions and workshops." },
]

// ---- Certifications ----
export interface Certification {
  id: string
  title: string
  provider: string
  duration: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  cost: string
  value: string
  skills: string[]
}

export const certifications: Certification[] = [
  { id: "c1", title: "Google Cloud Fundamentals", provider: "Google", duration: "4 weeks", difficulty: "Beginner", cost: "Free", value: "High demand in cloud industry", skills: ["Cloud Computing", "GCP", "Networking"] },
  { id: "c2", title: "AWS Solutions Architect", provider: "Amazon", duration: "8 weeks", difficulty: "Intermediate", cost: "Rs 15,000", value: "Top cloud certification globally", skills: ["AWS", "Architecture", "Security"] },
  { id: "c3", title: "Python for Data Science", provider: "IBM", duration: "6 weeks", difficulty: "Beginner", cost: "Free (Coursera)", value: "Foundation for data science career", skills: ["Python", "Pandas", "NumPy"] },
  { id: "c4", title: "UI/UX Design Professional", provider: "Google", duration: "6 months", difficulty: "Intermediate", cost: "Rs 3,000/month", value: "Industry-standard design skills", skills: ["Figma", "User Research", "Prototyping"] },
  { id: "c5", title: "Digital Marketing Specialization", provider: "Google / HubSpot", duration: "3 months", difficulty: "Beginner", cost: "Free", value: "Essential for marketing careers", skills: ["SEO", "SEM", "Social Media", "Analytics"] },
]
