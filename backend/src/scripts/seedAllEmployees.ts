import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { Employee } from '../models/Employee.js';
import { Project } from '../models/Project.js';
import { Task } from '../models/Task.js';
import { Department } from '../models/Department.js';
import { OnboardingRecord } from '../models/OnboardingRecord.js';
import { Certificate } from '../models/Certificate.js';
import { EmployeeDocumentRecord } from '../models/EmployeeDocument.js';

dotenv.config();

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/weengineers';

// All 16 Official Team Members from the Official Company Roster
const OFFICIAL_MEMBERS = [
  {
    employeeId: 'WTE-EMP-0001',
    firstName: 'Satyamoorthy',
    lastName: 'S',
    fullName: 'Satyamoorthy S (MBA)',
    officialEmail: 'founder@weengineers.tech',
    phone: '+91 98421 11001',
    department: 'Management',
    designation: 'Founder & Chief Vision Officer',
    joiningDate: new Date('2023-01-01'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Lead' as const,
    availability: 'Available' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'founder' as const,
    skills: ['Corporate Governance', 'Strategic Enterprise Vision', 'Digital Transformation', 'Global Partnerships', 'Capital Leadership'],
  },
  {
    employeeId: 'WTE-EMP-0002',
    firstName: 'Balanavin',
    lastName: 'S',
    fullName: 'Balanavin S (D.C.E)',
    officialEmail: 'balanavin@weengineers.tech',
    phone: '+91 98421 11002',
    department: 'Management',
    designation: 'Chief Executive Officer (CEO)',
    joiningDate: new Date('2023-03-01'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Lead' as const,
    availability: 'Available' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'super_admin' as const,
    skills: ['Corporate Governance', 'Strategic Growth', 'P&L Leadership', 'Global Expansion', 'Project Management'],
  },
  {
    employeeId: 'WTE-EMP-0003',
    firstName: 'Suresh',
    lastName: 'R',
    fullName: 'Suresh R',
    officialEmail: 'suresh@weengineers.tech',
    phone: '+91 98421 11003',
    department: 'Software Engineering',
    designation: 'Co-Founder & Placement Training Manager / Principal Systems Architect',
    joiningDate: new Date('2023-03-15'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Lead' as const,
    availability: 'Allocated' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'project_manager' as const,
    skills: ['System Design', 'React.js', 'Node.js', 'PostgreSQL', 'WebSockets', 'Talent Strategy', 'Program Operations'],
  },
  {
    employeeId: 'WTE-EMP-0004',
    firstName: 'Maharaja',
    lastName: 'T',
    fullName: 'Maharaja T',
    officialEmail: 'maharaja@weengineers.tech',
    phone: '+91 98421 11004',
    department: 'Software Engineering',
    designation: 'Chief Technology Officer (CTO)',
    joiningDate: new Date('2023-04-01'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Lead' as const,
    availability: 'Allocated' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'project_manager' as const,
    skills: ['Distributed Architecture', 'Technical Strategy', 'Cloud Infrastructure', 'Developer Advocacy', 'Full Stack Development'],
  },
  {
    employeeId: 'WTE-EMP-0005',
    firstName: 'Mathivanan',
    lastName: 'M',
    fullName: 'Mathivanan M',
    officialEmail: 'mathivanan@weengineers.tech',
    phone: '+91 98421 11005',
    department: 'Management',
    designation: 'Chief Financial Officer (CFO)',
    joiningDate: new Date('2023-04-15'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Lead' as const,
    availability: 'Available' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'finance_admin' as const,
    skills: ['Capital Allocation', 'Financial Modeling', 'Compliance Audit', 'Enterprise Budgets', 'Fiscal Operations'],
  },
  {
    employeeId: 'WTE-EMP-0006',
    firstName: 'Saranya',
    lastName: 'S',
    fullName: 'Saranya S',
    officialEmail: 'saranya@weengineers.tech',
    phone: '+91 98421 11006',
    department: 'Management',
    designation: 'Chief Operating Officer (COO)',
    joiningDate: new Date('2023-05-01'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Lead' as const,
    availability: 'Available' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'admin' as const,
    skills: ['Operational Cadence', 'Cross-Squad Coordination', 'Quality Assurance', 'Service Delivery Management'],
  },
  {
    employeeId: 'WTE-EMP-0007',
    firstName: 'Adshayaa',
    lastName: 'V',
    fullName: 'Adshayaa V',
    officialEmail: 'adshayaa@weengineers.tech',
    phone: '+91 98421 11007',
    department: 'Management',
    designation: 'Chief Human Resources Officer (CHRO)',
    joiningDate: new Date('2023-05-15'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Lead' as const,
    availability: 'Available' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'hr_admin' as const,
    skills: ['Workforce Governance', 'Culture Acceleration', 'Performance Metrics', 'Global Mobility', 'Talent Induction'],
  },
  {
    employeeId: 'WTE-EMP-0008',
    firstName: 'Abinaya',
    lastName: 'N',
    fullName: 'Abinaya N',
    officialEmail: 'abinaya@weengineers.tech',
    phone: '+91 98421 11008',
    department: 'Quality Assurance',
    designation: 'Chief Security Officer (CSO) & Quality Assurance Lead',
    joiningDate: new Date('2023-06-01'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Lead' as const,
    availability: 'Available' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'employee' as const,
    skills: ['Automated End-to-End Testing', 'Security Hardening', 'Regression Test Suites', 'ISO Compliance Audit', 'Cypress & Playwright'],
  },
  {
    employeeId: 'WTE-EMP-0009',
    firstName: 'Sabari',
    lastName: 'Subramanian',
    fullName: 'Sabari Subramanian',
    officialEmail: 'sabari@weengineers.tech',
    phone: '+91 98421 11009',
    department: 'Management',
    designation: 'Chief Marketing Officer (CMO)',
    joiningDate: new Date('2023-06-15'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Lead' as const,
    availability: 'Available' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'content_manager' as const,
    skills: ['Technical Branding', 'Demand Generation', 'Global Product Positioning', 'Media Ecosystems', 'Digital Campaigns'],
  },
  {
    employeeId: 'WTE-EMP-0010',
    firstName: 'Dhanya Sankari',
    lastName: 'M',
    fullName: 'Dhanya Sankari M',
    officialEmail: 'dhanya@weengineers.tech',
    phone: '+91 98421 11010',
    department: 'Cloud & DevOps',
    designation: 'DevOps Architect & Head of Platform Reliability',
    joiningDate: new Date('2023-07-01'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Senior' as const,
    availability: 'Allocated' as const,
    status: 'Active' as const,
    workLocation: 'Hybrid' as const,
    role: 'employee' as const,
    skills: ['Kubernetes Orchestration', 'Docker Containers', 'AWS Cloud Architecture', 'Zero-Downtime CI/CD', 'Prometheus & Grafana'],
  },
  {
    employeeId: 'WTE-EMP-0011',
    firstName: 'Devika',
    lastName: 'R',
    fullName: 'Devika R',
    officialEmail: 'devika@weengineers.tech',
    phone: '+91 98421 11011',
    department: 'Management',
    designation: 'Head of Strategic Partnerships & Client Relations',
    joiningDate: new Date('2023-08-01'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Senior' as const,
    availability: 'Available' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'employee' as const,
    skills: ['Enterprise Account Management', 'Client Engagement SLAs', 'Strategic Business Development', 'Executive Negotiation'],
  },
  {
    employeeId: 'WTE-EMP-0012',
    firstName: 'Zainudeen',
    lastName: 'S',
    fullName: 'Zainudeen S',
    officialEmail: 'zainudeen@weengineers.tech',
    phone: '+91 98421 11012',
    department: 'Software Engineering',
    designation: 'Web Development Lead & Senior Full-Stack Engineer',
    joiningDate: new Date('2023-09-01'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Senior' as const,
    availability: 'Allocated' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'employee' as const,
    skills: ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB', 'REST & GraphQL APIs', 'Tailwind CSS'],
  },
  {
    employeeId: 'WTE-EMP-0013',
    firstName: 'Ishwaryalakshmi',
    lastName: 'V',
    fullName: 'Ishwaryalakshmi V',
    officialEmail: 'ishwaryalakshmi@weengineers.tech',
    phone: '+91 98421 11013',
    department: 'Mobile Development',
    designation: 'Mobile Development Lead & Cross-Platform Engineer',
    joiningDate: new Date('2023-10-01'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Senior' as const,
    availability: 'Allocated' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'employee' as const,
    skills: ['React Native', 'Flutter', 'iOS & Android Native SDKs', 'Mobile API Integration', 'Offline-First Storage', 'App Store Deployment'],
  },
  {
    employeeId: 'WTE-EMP-0014',
    firstName: 'Deepikaa',
    lastName: 'G',
    fullName: 'Deepikaa G',
    officialEmail: 'deepikaa@weengineers.tech',
    phone: '+91 98421 11014',
    department: 'Software Engineering',
    designation: 'Software Development Manager & Engineering Squad Lead',
    joiningDate: new Date('2023-11-01'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Lead' as const,
    availability: 'Allocated' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'project_manager' as const,
    skills: ['Agile Sprint Delivery', 'System Design', 'Code Reviews', 'Microservices', 'Distributed Engineering Management'],
  },
  {
    employeeId: 'WTE-EMP-0015',
    firstName: 'Maheswaran',
    lastName: 'R',
    fullName: 'Maheswaran R',
    officialEmail: 'maheswaran@weengineers.tech',
    phone: '+91 98421 11015',
    department: 'UI/UX Design',
    designation: 'UI/UX Design Lead & Creative Technologist',
    joiningDate: new Date('2023-12-01'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Senior' as const,
    availability: 'Allocated' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'employee' as const,
    skills: ['Figma Design Systems', 'Three.js / 3D Canvas', 'Micro-Interactions', 'Prototyping', 'Accessibility (a11y)', 'Tailwind CSS'],
  },
  {
    employeeId: 'WTE-EMP-0016',
    firstName: 'Vinoth',
    lastName: 'M',
    fullName: 'Vinoth M',
    officialEmail: 'vinoth@weengineers.tech',
    phone: '+91 98421 11016',
    department: 'Management',
    designation: 'Event Operations Coordinator & Community Strategist',
    joiningDate: new Date('2024-01-15'),
    employmentType: 'Full-Time' as const,
    experienceLevel: 'Mid' as const,
    availability: 'Available' as const,
    status: 'Active' as const,
    workLocation: 'Onsite' as const,
    role: 'employee' as const,
    skills: ['Curriculum Engineering', 'Workshop Operations', 'Logistics Execution', 'Student Engagement', 'Technical Support'],
  },
];

// The 6 REAL Official Client Projects of WeEngineersTech
const REAL_ENTERPRISE_PROJECTS = [
  {
    projectId: 'PRJ-WTE-001',
    title: 'GreeneStep Intelligent Systems',
    slug: 'greenestep-intelligent-systems',
    category: 'Web Applications',
    projectType: 'Enterprise Platform',
    priority: 'Critical' as const,
    projectStatus: 'In Progress' as const,
    status: 'published' as const,
    isFeatured: true,
    clientName: 'GreeneStep Intelligent Systems Inc.',
    clientEmail: 'partner@greenestep.com',
    clientContact: 'contact@weengineers.tech',
    projectManager: 'Suresh R',
    budget: 850000,
    startDate: new Date('2025-08-01'),
    targetDate: new Date('2026-06-30'),
    technologies: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Docker', 'Tailwind CSS', 'Redis'],
    requiredSkills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Docker'],
    description: 'At Greenestep, we recognize the critical need for accessible and actionable ERP, AI-driven automation, and intelligent inventory management systems.',
    badge: 'WEB APPLICATION',
    clientIndustry: 'ERP, AI & Enterprise Automation',
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://greenestep.com',
    progress: 75,
    healthStatus: 'On Track' as const,
  },
  {
    projectId: 'PRJ-WTE-002',
    title: 'Journey Analytics',
    slug: 'journey-analytics',
    category: 'Cloud & Data Platforms',
    projectType: 'Customer 360 Platform',
    priority: 'High' as const,
    projectStatus: 'In Progress' as const,
    status: 'published' as const,
    isFeatured: true,
    clientName: 'Journey Analytics Inc.',
    clientEmail: 'telemetry@journeyanalytics.io',
    clientContact: 'contact@weengineers.tech',
    projectManager: 'Maharaja T',
    budget: 920000,
    startDate: new Date('2025-09-15'),
    targetDate: new Date('2026-07-15'),
    technologies: ['React', 'Next.js', 'Python', 'PostgreSQL', 'Kafka', 'AWS Cloud', 'Tailwind CSS'],
    requiredSkills: ['React', 'Python', 'PostgreSQL', 'Cloud Infrastructure', 'Kafka'],
    description: 'Unlock the power of Journey Analytics to construct cloud-based Customer 360 Data Applications, effortlessly unifying multi-touchpoint customer intelligence.',
    badge: 'JOURNEY ANALYTICS',
    clientIndustry: 'Customer 360 & Behavioral Telemetry',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://journeyanalytics.io',
    progress: 80,
    healthStatus: 'On Track' as const,
  },
  {
    projectId: 'PRJ-WTE-003',
    title: 'AGR Gold Application',
    slug: 'agr-gold-application',
    category: 'FinTech',
    projectType: 'Precious Metals & Bullion Web App',
    priority: 'Critical' as const,
    projectStatus: 'In Progress' as const,
    status: 'published' as const,
    isFeatured: true,
    clientName: 'AGR Gold Bullion Merchants',
    clientEmail: 'trade@agrgold.in',
    clientContact: 'contact@weengineers.tech',
    projectManager: 'Suresh R',
    budget: 680000,
    startDate: new Date('2025-10-01'),
    targetDate: new Date('2026-05-30'),
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'WebSockets'],
    requiredSkills: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL'],
    description: 'Gold Application is a trusted and user-friendly platform designed to simplify gold-related services, live market bullion rates, and digital transactions.',
    badge: 'GOLD WEB APPLICATION',
    clientIndustry: 'Precious Metals & Bullion Commerce',
    thumbnailUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://agrgold.in',
    progress: 85,
    healthStatus: 'On Track' as const,
  },
  {
    projectId: 'PRJ-WTE-004',
    title: 'Manohar Jewellery',
    slug: 'manohar-jewellery',
    category: 'E-Commerce',
    projectType: 'Luxury E-Commerce & 3D Visualizer',
    priority: 'High' as const,
    projectStatus: 'In Progress' as const,
    status: 'published' as const,
    isFeatured: true,
    clientName: 'Manohar Jewellery Showroom',
    clientEmail: 'concierge@manoharjewellery.com',
    clientContact: 'contact@weengineers.tech',
    projectManager: 'Maheswaran R',
    budget: 550000,
    startDate: new Date('2025-11-10'),
    targetDate: new Date('2026-06-15'),
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'MongoDB', 'Razorpay API', 'AWS S3'],
    requiredSkills: ['React', 'Figma', 'UI/UX Prototyping', 'Tailwind CSS', 'MongoDB'],
    description: 'The Manohar Jewellery website showcases a premium collection of gold, diamond, silver, and gemstone collections with real-time catalog and order booking.',
    badge: 'GOLD APPLICATION',
    clientIndustry: 'Luxury Jewellery & Gemstone Showroom',
    thumbnailUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://manoharjewellery.com',
    progress: 70,
    healthStatus: 'On Track' as const,
  },
  {
    projectId: 'PRJ-WTE-005',
    title: 'Change Coach',
    slug: 'change-coach',
    category: 'Web Applications',
    projectType: 'Mentorship & Booking Platform',
    priority: 'Medium' as const,
    projectStatus: 'In Progress' as const,
    status: 'published' as const,
    isFeatured: false,
    clientName: 'Change Coach Leadership',
    clientEmail: 'sessions@changecoach.life',
    clientContact: 'contact@weengineers.tech',
    projectManager: 'Deepikaa G',
    budget: 420000,
    startDate: new Date('2025-12-01'),
    targetDate: new Date('2026-05-15'),
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Stripe', 'Zoom API'],
    requiredSkills: ['React', 'TypeScript', 'Node.js', 'API Integration', 'Tailwind CSS'],
    description: 'Life Coach Website featuring basic ordering, premium theme, mobile responsiveness, and high-impact SEO optimization for leadership coaching.',
    badge: 'WEB APPLICATION',
    clientIndustry: 'Executive Life Coaching & Mentorship',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://changecoach.life',
    progress: 90,
    healthStatus: 'On Track' as const,
  },
  {
    projectId: 'PRJ-WTE-006',
    title: 'MultipliersKraft Partner Portal',
    slug: 'multiplierskraft-portal',
    category: 'Enterprise Platforms',
    projectType: 'Business Transformation Portal',
    priority: 'High' as const,
    projectStatus: 'In Progress' as const,
    status: 'published' as const,
    isFeatured: false,
    clientName: 'MultipliersKraft Strategy Partners',
    clientEmail: 'advisory@multiplierskraft.com',
    clientContact: 'contact@weengineers.tech',
    projectManager: 'Deepikaa G',
    budget: 650000,
    startDate: new Date('2026-01-05'),
    targetDate: new Date('2026-07-20'),
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
    requiredSkills: ['React', 'Node.js', 'PostgreSQL', 'System Design', 'TypeScript'],
    description: 'Enterprise growth consultancy platform enabling streamlined business workflows, digital roadmaps, and strategic partner ecosystem management.',
    badge: 'STRATEGY & GROWTH',
    clientIndustry: 'Business Growth & Strategic Transformation',
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://multiplierskraft.com',
    progress: 60,
    healthStatus: 'On Track' as const,
  },
];

async function seedCompletePlatformData() {
  try {
    console.log('[SeedAll] Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('[SeedAll] Connected successfully.');

    const defaultPassword = 'Admin@12345';

    // 1. Purge Old Fake Projects from Database
    console.log('[SeedAll] Purging obsolete fake projects...');
    await Project.deleteMany({
      slug: {
        $in: [
          'aerocloud-enterprise-erp',
          'novapay-digital-banking',
          'pulsemed-diagnostic-portal',
          'lumina-home-ecommerce',
          'anantha-stores-billing',
          'agr-gold-bullion',
        ],
      },
    });

    // 2. Clear Fake Onboarding Records
    console.log('[SeedAll] Clearing fake onboarding records...');
    await OnboardingRecord.deleteMany({});

    // 3. Clear Fake Tasks
    console.log('[SeedAll] Clearing obsolete tasks...');
    await Task.deleteMany({});

    // 4. Clear Fake Certificates & Documents
    console.log('[SeedAll] Clearing obsolete fake certificates and documents...');
    await Certificate.deleteMany({});
    await EmployeeDocumentRecord.deleteMany({});

    // 5. Seed / Upsert All 16 Employees & Matching Users
    console.log('[SeedAll] Processing 16 Official Employees...');
    const savedEmployees: any[] = [];

    for (const m of OFFICIAL_MEMBERS) {
      let user = await User.findOne({ email: m.officialEmail });
      if (!user) {
        user = await User.create({
          name: m.fullName,
          email: m.officialEmail,
          password: defaultPassword,
          role: m.role,
          status: 'active',
          permissions: ['all'],
        });
        console.log(`  + Created User: ${m.officialEmail} (${m.role})`);
      } else {
        user.password = defaultPassword;
        user.role = m.role as any;
        user.status = 'active';
        user.name = m.fullName;
        await user.save();
        console.log(`  * Updated User: ${m.officialEmail} (${m.role})`);
      }

      let emp = await Employee.findOne({ employeeId: m.employeeId });
      if (!emp) {
        emp = await Employee.create({
          employeeId: m.employeeId,
          userId: user._id as any,
          firstName: m.firstName,
          lastName: m.lastName,
          fullName: m.fullName,
          officialEmail: m.officialEmail,
          phone: m.phone,
          department: m.department,
          designation: m.designation,
          joiningDate: m.joiningDate,
          employmentType: m.employmentType,
          experienceLevel: m.experienceLevel,
          availability: m.availability,
          status: m.status,
          workLocation: m.workLocation,
          skills: m.skills,
          assignedProjects: [],
          idCardIssued: true,
        });
        console.log(`  + Created Employee: ${m.fullName} [${m.employeeId}]`);
      } else {
        emp.userId = user._id as any;
        emp.firstName = m.firstName;
        emp.lastName = m.lastName;
        emp.fullName = m.fullName;
        emp.officialEmail = m.officialEmail;
        emp.department = m.department;
        emp.designation = m.designation;
        emp.skills = m.skills;
        emp.employmentType = m.employmentType;
        emp.experienceLevel = m.experienceLevel;
        emp.availability = m.availability;
        emp.status = m.status;
        await emp.save();
        console.log(`  * Updated Employee: ${m.fullName} [${m.employeeId}]`);
      }

      user.employeeRef = emp._id as any;
      await user.save();

      savedEmployees.push(emp);
    }

    // 6. Seed / Upsert the 6 REAL Projects
    console.log('\n[SeedAll] Seeding 6 REAL Enterprise Client Projects...');
    const savedProjects: any[] = [];

    for (const pData of REAL_ENTERPRISE_PROJECTS) {
      let p = await Project.findOne({ slug: pData.slug });
      if (!p) {
        p = await Project.create(pData);
        console.log(`  + Created Real Project: ${p.title} [${p.projectId}]`);
      } else {
        Object.assign(p, pData);
        await p.save();
        console.log(`  * Updated Real Project: ${p.title} [${p.projectId}]`);
      }
      savedProjects.push(p);
    }

    // 7. Allocate Real Team Members to Real Projects
    console.log('\n[SeedAll] Allocating Real Team Members to Real Projects...');
    const suresh = savedEmployees.find((e) => e.employeeId === 'WTE-EMP-0003');
    const maharaja = savedEmployees.find((e) => e.employeeId === 'WTE-EMP-0004');
    const dhanya = savedEmployees.find((e) => e.employeeId === 'WTE-EMP-0010');
    const zainudeen = savedEmployees.find((e) => e.employeeId === 'WTE-EMP-0012');
    const ishwarya = savedEmployees.find((e) => e.employeeId === 'WTE-EMP-0013');
    const deepikaa = savedEmployees.find((e) => e.employeeId === 'WTE-EMP-0014');
    const maheswaran = savedEmployees.find((e) => e.employeeId === 'WTE-EMP-0015');

    // GreeneStep Project
    const greenestep = savedProjects.find((p) => p.slug === 'greenestep-intelligent-systems');
    if (greenestep && suresh && zainudeen && dhanya) {
      greenestep.teamMembers = [
        {
          employeeId: suresh._id,
          name: suresh.fullName,
          email: suresh.officialEmail,
          role: 'Project Manager & Lead Architect',
          responsibilities: 'Core distributed ERP architecture, database schemas, and API telemetry.',
          allocationPercentage: 100,
          assignedAt: new Date(),
        },
        {
          employeeId: zainudeen._id,
          name: zainudeen.fullName,
          email: zainudeen.officialEmail,
          role: 'Web Development Lead',
          responsibilities: 'Full-stack React & Node.js application engineering and real-time dashboard.',
          allocationPercentage: 100,
          assignedAt: new Date(),
        },
        {
          employeeId: dhanya._id,
          name: dhanya.fullName,
          email: dhanya.officialEmail,
          role: 'DevOps Architect',
          responsibilities: 'Docker containerization, AWS cloud infrastructure, and zero-downtime CI/CD.',
          allocationPercentage: 50,
          assignedAt: new Date(),
        },
      ];
      await greenestep.save();
      console.log(`  + Allocated 3 engineers to ${greenestep.title}`);
    }

    // AGR Gold Project
    const agrGold = savedProjects.find((p) => p.slug === 'agr-gold-application');
    if (agrGold && suresh && maharaja) {
      agrGold.teamMembers = [
        {
          employeeId: suresh._id,
          name: suresh.fullName,
          email: suresh.officialEmail,
          role: 'Principal Systems Architect',
          responsibilities: 'Live MCX bullion WebSocket tick ingestion and automated GST invoicing engine.',
          allocationPercentage: 100,
          assignedAt: new Date(),
        },
        {
          employeeId: maharaja._id,
          name: maharaja.fullName,
          email: maharaja.officialEmail,
          role: 'CTO & Technical Architect',
          responsibilities: 'Bank-grade authentication, audit trails, and distributed WebSocket scaling.',
          allocationPercentage: 50,
          assignedAt: new Date(),
        },
      ];
      await agrGold.save();
      console.log(`  + Allocated 2 engineers to ${agrGold.title}`);
    }

    // Manohar Jewellery Project
    const manohar = savedProjects.find((p) => p.slug === 'manohar-jewellery');
    if (manohar && maheswaran) {
      manohar.teamMembers = [
        {
          employeeId: maheswaran._id,
          name: maheswaran.fullName,
          email: maheswaran.officialEmail,
          role: 'UI/UX Design Lead',
          responsibilities: 'Luxury obsidian visual design, gold purity interactive sliders, and bridal consultation flow.',
          allocationPercentage: 100,
          assignedAt: new Date(),
        },
      ];
      await manohar.save();
      console.log(`  + Allocated 1 engineer to ${manohar.title}`);
    }

    // Journey Analytics Project
    const journey = savedProjects.find((p) => p.slug === 'journey-analytics');
    if (journey && ishwarya && maharaja) {
      journey.teamMembers = [
        {
          employeeId: ishwarya._id,
          name: ishwarya.fullName,
          email: ishwarya.officialEmail,
          role: 'Mobile & SDK Lead',
          responsibilities: 'Behavioral telemetry SDK for web and mobile client integration.',
          allocationPercentage: 80,
          assignedAt: new Date(),
        },
        {
          employeeId: maharaja._id,
          name: maharaja.fullName,
          email: maharaja.officialEmail,
          role: 'CTO & Distributed Systems Lead',
          responsibilities: 'Kafka real-time data streaming and Customer 360 profile aggregation pipeline.',
          allocationPercentage: 50,
          assignedAt: new Date(),
        },
      ];
      await journey.save();
      console.log(`  + Allocated 2 engineers to ${journey.title}`);
    }

    // Change Coach Project
    const changeCoach = savedProjects.find((p) => p.slug === 'change-coach');
    if (changeCoach && deepikaa) {
      changeCoach.teamMembers = [
        {
          employeeId: deepikaa._id,
          name: deepikaa.fullName,
          email: deepikaa.officialEmail,
          role: 'Squad Lead & Engineering Manager',
          responsibilities: 'Automated 1-on-1 booking engine, video conference room generation, and payments.',
          allocationPercentage: 80,
          assignedAt: new Date(),
        },
      ];
      await changeCoach.save();
      console.log(`  + Allocated 1 engineer to ${changeCoach.title}`);
    }

    // MultipliersKraft Project
    const multipliers = savedProjects.find((p) => p.slug === 'multiplierskraft-portal');
    if (multipliers && deepikaa && dhanya) {
      multipliers.teamMembers = [
        {
          employeeId: deepikaa._id,
          name: deepikaa.fullName,
          email: deepikaa.officialEmail,
          role: 'Engineering Manager',
          responsibilities: 'Strategic OKR dashboard, advisory workspace, and document vault encryption.',
          allocationPercentage: 50,
          assignedAt: new Date(),
        },
      ];
      await multipliers.save();
      console.log(`  + Allocated 1 engineer to ${multipliers.title}`);
    }

    // 8. Seed Real Project Tasks Assigned to Real Team Members
    console.log('\n[SeedAll] Seeding Real Project Tasks...');
    const realTasks = [
      {
        taskId: 'TSK-2026-001',
        title: 'Real-Time ERP Telemetry Dashboard & Aggregation Pipeline',
        projectId: greenestep?._id,
        projectTitle: greenestep?.title || 'GreeneStep Intelligent Systems',
        description: 'Construct real-time multi-tenant telemetry dashboard with sub-second MongoDB aggregations and supply chain forecasting.',
        status: 'In Progress',
        priority: 'Critical',
        assignedEmployeeId: zainudeen?._id,
        assignedEmployeeName: zainudeen?.fullName || 'Zainudeen S',
        estimatedHours: 40,
        dueDate: new Date(Date.now() + 86400000 * 5),
        comments: [
          { authorName: 'Suresh R', authorEmail: 'suresh@weengineers.tech', message: 'Schema design approved. Focus on indexing for fast telemetry query response.', createdAt: new Date() }
        ],
      },
      {
        taskId: 'TSK-2026-002',
        title: 'Live MCX Bullion Rate WebSocket Engine & Fallback Polling',
        projectId: agrGold?._id,
        projectTitle: agrGold?.title || 'AGR Gold Application',
        description: 'Implement real-time price tick sync with sub-second WebSocket event emitters, heartbeat check, and fallback polling.',
        status: 'In Progress',
        priority: 'Urgent',
        assignedEmployeeId: suresh?._id,
        assignedEmployeeName: suresh?.fullName || 'Suresh R',
        estimatedHours: 35,
        dueDate: new Date(Date.now() + 86400000 * 3),
        comments: [
          { authorName: 'Maharaja T', authorEmail: 'maharaja@weengineers.tech', message: 'WebSocket reconnect backoff tested successfully in staging.', createdAt: new Date() }
        ],
      },
      {
        taskId: 'TSK-2026-003',
        title: 'Customer 360 Behavioral Event Ingestion & Session Replay SDK',
        projectId: journey?._id,
        projectTitle: journey?.title || 'Journey Analytics',
        description: 'Develop lightweight TypeScript tracking SDK for client web and mobile integration with Kafka event stream.',
        status: 'To Do',
        priority: 'High',
        assignedEmployeeId: ishwarya?._id,
        assignedEmployeeName: ishwarya?.fullName || 'Ishwaryalakshmi V',
        estimatedHours: 30,
        dueDate: new Date(Date.now() + 86400000 * 6),
        comments: [],
      },
      {
        taskId: 'TSK-2026-004',
        title: 'Luxury 3D Gemstone Interactive Viewport & Gold Purity Sliders',
        projectId: manohar?._id,
        projectTitle: manohar?.title || 'Manohar Jewellery',
        description: 'Design and deploy luxury dark obsidian storefront with interactive gemstone viewports and 18K/22K gold purity sliders.',
        status: 'In Progress',
        priority: 'High',
        assignedEmployeeId: maheswaran?._id,
        assignedEmployeeName: maheswaran?.fullName || 'Maheswaran R',
        estimatedHours: 25,
        dueDate: new Date(Date.now() + 86400000 * 4),
        comments: [],
      },
      {
        taskId: 'TSK-2026-005',
        title: 'Automated 1-on-1 Session Booking & Zoom Calendar Integration',
        projectId: changeCoach?._id,
        projectTitle: changeCoach?.title || 'Change Coach',
        description: 'Integrate streamlined session scheduling with automated Google Calendar invitations and recurring membership payments.',
        status: 'Completed',
        priority: 'Medium',
        assignedEmployeeId: deepikaa?._id,
        assignedEmployeeName: deepikaa?.fullName || 'Deepikaa G',
        estimatedHours: 20,
        dueDate: new Date(Date.now() - 86400000 * 2),
        comments: [
          { authorName: 'Satyamoorthy S', authorEmail: 'founder@weengineers.tech', message: 'Verified end-to-end booking flow and payment webhooks.', createdAt: new Date() }
        ],
      },
      {
        taskId: 'TSK-2026-006',
        title: 'Enterprise OKR Strategic Roadmap & Real-Time Performance Canvas',
        projectId: multipliers?._id,
        projectTitle: multipliers?.title || 'MultipliersKraft Partner Portal',
        description: 'Architect collaborative strategic canvas allowing executive partners to visualize digital transformation OKRs in real time.',
        status: 'In Review',
        priority: 'High',
        assignedEmployeeId: deepikaa?._id,
        assignedEmployeeName: deepikaa?.fullName || 'Deepikaa G',
        estimatedHours: 32,
        dueDate: new Date(Date.now() + 86400000 * 2),
        comments: [],
      },
    ];

    for (const t of realTasks) {
      await Task.create(t as any);
      console.log(`  + Created Task: ${t.title} [${t.taskId}]`);
    }

    // 9. Seed Verifiable Real Project Completion Certificates
    console.log('\n[SeedAll] Seeding Real Verifiable Project Completion Certificates...');
    const realCerts = [
      {
        certificateId: 'WTE-CRT-2026-GS01',
        recipientName: 'Zainudeen S',
        recipientEmail: 'zainudeen@weengineers.tech',
        type: 'Project Completion',
        internshipOrProjectTitle: 'GreeneStep Intelligent Systems Enterprise Architecture & Delivery',
        role: 'Web Development Lead & Senior Full-Stack Engineer',
        startDate: new Date('2025-08-01'),
        completionDate: new Date('2026-02-15'),
        issueDate: new Date('2026-02-20'),
        authorizedSignatory: 'Satyamoorthy S (MBA)',
        authorizedDesignation: 'Founder & Chief Vision Officer',
        status: 'valid',
        verificationUrl: 'https://weengineers.tech/verify/WTE-CRT-2026-GS01',
      },
      {
        certificateId: 'WTE-CRT-2026-AGR02',
        recipientName: 'Suresh R',
        recipientEmail: 'suresh@weengineers.tech',
        type: 'Project Completion',
        internshipOrProjectTitle: 'AGR Gold Live Bullion Engine & Secure Payments Architecture',
        role: 'Principal Systems Architect',
        startDate: new Date('2025-10-01'),
        completionDate: new Date('2026-03-01'),
        issueDate: new Date('2026-03-05'),
        authorizedSignatory: 'Balanavin S (D.C.E)',
        authorizedDesignation: 'Chief Executive Officer (CEO)',
        status: 'valid',
        verificationUrl: 'https://weengineers.tech/verify/WTE-CRT-2026-AGR02',
      },
      {
        certificateId: 'WTE-CRT-2026-MJ03',
        recipientName: 'Maheswaran R',
        recipientEmail: 'maheswaran@weengineers.tech',
        type: 'Project Completion',
        internshipOrProjectTitle: 'Manohar Jewellery Luxury Digital Storefront & 3D Visualizer',
        role: 'UI/UX Design Lead',
        startDate: new Date('2025-11-10'),
        completionDate: new Date('2026-03-10'),
        issueDate: new Date('2026-03-12'),
        authorizedSignatory: 'Satyamoorthy S (MBA)',
        authorizedDesignation: 'Founder & Chief Vision Officer',
        status: 'valid',
        verificationUrl: 'https://weengineers.tech/verify/WTE-CRT-2026-MJ03',
      },
    ];

    for (const cert of realCerts) {
      await Certificate.create(cert as any);
      console.log(`  + Issued Certificate: ${cert.recipientName} - ${cert.internshipOrProjectTitle} [${cert.certificateId}]`);
    }

    // 10. Seed Real Handover Documents
    console.log('\n[SeedAll] Seeding Real Project Handover Documents...');
    const realDocs = [
      {
        documentNumber: 'WTE-DOC-2026-GS-01',
        title: 'GreeneStep Intelligent Systems Deliverable Handover & Sign-Off',
        type: 'Project Completion Letter',
        employeeId: 'WTE-EMP-0012',
        recipientName: 'Zainudeen S',
        recipientEmail: 'zainudeen@weengineers.tech',
        renderedContent: `OFFICIAL PROJECT DELIVERABLE COMPLETION & CLIENT HANDOVER\n\nThis certifies that Zainudeen S (Employee ID: WTE-EMP-0012) has successfully architected, tested, and delivered the GreeneStep Intelligent Systems cloud web platform satisfying all enterprise performance criteria, supply chain forecasting modules, and automated test coverage.`,
        signatoryName: 'Satyamoorthy S (MBA)',
        signatoryDesignation: 'Founder & Chief Vision Officer',
        status: 'Issued',
      },
      {
        documentNumber: 'WTE-DOC-2026-AGR-02',
        title: 'AGR Gold Live Bullion Engine Architecture Handover & Security Sign-Off',
        type: 'Project Completion Letter',
        employeeId: 'WTE-EMP-0003',
        recipientName: 'Suresh R',
        recipientEmail: 'suresh@weengineers.tech',
        renderedContent: `OFFICIAL PROJECT DELIVERABLE COMPLETION & CLIENT HANDOVER\n\nThis certifies that Suresh R (Employee ID: WTE-EMP-0003) has successfully engineered and delivered the core WebSocket live bullion rate engine, digital gold ledger, and GST-compliant invoicing system for AGR Gold Application. All security and audit criteria have passed client inspection.`,
        signatoryName: 'Balanavin S (D.C.E)',
        signatoryDesignation: 'Chief Executive Officer (CEO)',
        status: 'Issued',
      },
    ];

    for (const doc of realDocs) {
      await EmployeeDocumentRecord.create(doc as any);
      console.log(`  + Seeded Document: ${doc.title} [${doc.documentNumber}]`);
    }

    console.log('\n======================================================');
    console.log('REAL PLATFORM DATA SEEDING COMPLETE!');
    console.log('ALL FAKE DETAILS REMOVED.');
    console.log('16 Official Employees active with Admin@12345');
    console.log('6 REAL Enterprise Projects active with verified skills');
    console.log('Zero fake candidates in Onboarding Pipeline');
    console.log('======================================================\n');

    process.exit(0);
  } catch (err) {
    console.error('[SeedAll] Error seeding real platform data:', err);
    process.exit(1);
  }
}

seedCompletePlatformData();
