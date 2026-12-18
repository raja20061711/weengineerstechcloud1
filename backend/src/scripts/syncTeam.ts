import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { TeamMember } from '../models/TeamMember.js';

dotenv.config();

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/weengineers';

export const OFFICIAL_TEAM_MEMBERS = [
  {
    name: 'Balanavin S (D.C.E)',
    designation: 'Chief Executive Officer (CEO)',
    order: 1,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Suresh R',
    designation: 'Co-Founder • Placement Training Manager',
    order: 2,
    isVisible: true,
    isFounder: true,
  },
  {
    name: 'Maharaja T',
    designation: 'Chief Technology Officer (CTO) • Social Media Manager',
    order: 3,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Mathivanan M',
    designation: 'Chief Financial Officer (CFO)',
    order: 4,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Saranya S',
    designation: 'Chief Operating Officer (COO) • Technical Training Manager',
    order: 5,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Adshayaa V',
    designation: 'Chief Human Resources Officer (CHRO) • Cybersecurity Specialist',
    order: 6,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Abinaya N',
    designation: 'Chief Strategy Officer (CSO) • Quality Assurance Manager',
    order: 7,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Sabari Subramanian',
    designation: 'Chief Marketing Officer (CMO) • Technical Instructor',
    order: 8,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Dhanya Sankari M',
    designation: 'Chief DevOps & Cloud Engineer • Business Development Manager',
    order: 9,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Devika R',
    designation: 'Chief Non-Technical Lead • Sponsorship & Partnerships Coordinator',
    order: 10,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Zainudeen S',
    designation: 'Web Development Lead • General Administration Manager',
    order: 11,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Ishwaryalakshmi V',
    designation: 'Mobile App Development Lead • Database Administrator',
    order: 12,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Deepikaa G',
    designation: 'Software Development Manager • Aptitude & Soft Skills Trainer',
    order: 13,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Maheswaran R',
    designation: 'Chief Events Manager • UI/UX Design Lead',
    order: 14,
    isVisible: true,
    isFounder: false,
  },
  {
    name: 'Vinoth M',
    designation: 'Event Operations Coordinator • Curriculum & Learning Designer',
    order: 15,
    isVisible: true,
    isFounder: false,
  },
];

async function syncTeam() {
  try {
    console.log('[SyncTeam] Connecting to database...');
    await mongoose.connect(mongoUri);
    console.log('[SyncTeam] Connected to MongoDB.');

    // Remove only TeamMember collection records
    const deleteResult = await TeamMember.deleteMany({});
    console.log(`[SyncTeam] Removed ${deleteResult.deletedCount} old team records.`);

    // Insert the exact official executive members
    const insertResult = await TeamMember.insertMany(OFFICIAL_TEAM_MEMBERS);
    console.log(`[SyncTeam] Successfully inserted ${insertResult.length} official executive members:`);
    insertResult.forEach((m) => {
      console.log(`  #${m.order} ${m.name} — ${m.designation}`);
    });

    await mongoose.disconnect();
    console.log('[SyncTeam] Done.');
  } catch (err) {
    console.error('[SyncTeam] Error syncing team members:', err);
    process.exit(1);
  }
}

syncTeam();

