import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { User, type UserRole } from '../models/User.js';
import { Employee } from '../models/Employee.js';

dotenv.config();

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/weengineers';
type StandardUser = {
  email: string;
  name: string;
  role: UserRole;
  status: 'active';
  permissions: string[];
};

async function syncAllAccounts() {
  try {
    console.log('[Sync] Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('[Sync] Connected.');

    const defaultPassword = 'Admin@12345';
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    // List of standard users for every single role
    const standardUsers: StandardUser[] = [
      {
        email: 'founder@weengineers.tech',
        name: 'Executive Founder',
        role: 'founder',
        status: 'active',
        permissions: ['all'],
      },
      {
        email: 'superadmin@weengineers.tech',
        name: 'Super Administrator',
        role: 'super_admin',
        status: 'active',
        permissions: ['all'],
      },
      {
        email: 'admin@weengineers.tech',
        name: 'Technical Administrator',
        role: 'admin',
        status: 'active',
        permissions: ['projects', 'services', 'enquiries', 'reviews', 'content', 'employees', 'tasks'],
      },
      {
        email: 'pm@weengineers.tech',
        name: 'Project Manager Lead',
        role: 'project_manager',
        status: 'active',
        permissions: ['projects', 'tasks', 'team'],
      },
      {
        email: 'manager@weengineers.tech',
        name: 'Project Manager',
        role: 'project_manager',
        status: 'active',
        permissions: ['projects', 'tasks', 'team'],
      },
      {
        email: 'suresh@weengineers.tech',
        name: 'Suresh R',
        role: 'employee',
        status: 'active',
        permissions: ['tasks', 'documents', 'leaves'],
      },
      {
        email: 'employee@weengineers.tech',
        name: 'Staff Engineer',
        role: 'employee',
        status: 'active',
        permissions: ['tasks', 'documents', 'leaves'],
      },
      {
        email: 'aditi@weengineers.tech',
        name: 'Aditi Sharma',
        role: 'employee',
        status: 'active',
        permissions: ['tasks', 'documents', 'leaves'],
      },
      {
        email: 'intern@weengineers.tech',
        name: 'Engineering Intern',
        role: 'intern',
        status: 'active',
        permissions: ['tasks', 'documents'],
      },
      {
        email: 'karthik.intern@weengineers.tech',
        name: 'Karthik Subramanian',
        role: 'intern',
        status: 'active',
        permissions: ['tasks', 'documents'],
      },
    ];

    for (const u of standardUsers) {
      const existing = await User.findOne({ email: u.email });
      if (existing) {
        existing.password = defaultPassword; // Pre-save hook will hash it!
        existing.role = u.role as any;
        existing.status = 'active';
        existing.name = u.name;
        existing.permissions = u.permissions;
        await existing.save();
        console.log(`[Sync] Updated & reset password for ${u.email} (${u.role}) -> ${defaultPassword}`);
      } else {
        await User.create({
          ...u,
          password: defaultPassword,
        });
        console.log(`[Sync] Created new account: ${u.email} (${u.role}) -> ${defaultPassword}`);
      }
    }

    // Ensure employees are linked properly
    const emp1 = await Employee.findOne({ officialEmail: 'suresh@weengineers.tech' });
    const userSuresh = await User.findOne({ email: 'suresh@weengineers.tech' });
    if (emp1 && userSuresh) {
      emp1.userId = userSuresh._id as any;
      await emp1.save();
      userSuresh.employeeRef = emp1._id as any;
      await userSuresh.save();
      console.log(`[Sync] Linked Employee WTE-EMP-0001 (Suresh R) to suresh@weengineers.tech`);
    }

    const emp2 = await Employee.findOne({ officialEmail: 'aditi@weengineers.tech' });
    const userAditi = await User.findOne({ email: 'aditi@weengineers.tech' });
    if (emp2 && userAditi) {
      emp2.userId = userAditi._id as any;
      await emp2.save();
      userAditi.employeeRef = emp2._id as any;
      await userAditi.save();
      console.log(`[Sync] Linked Employee WTE-EMP-0002 (Aditi Sharma) to aditi@weengineers.tech`);
    }

    // Create or link Intern Employee for WTE-INT-0001
    let internEmp = await Employee.findOne({ employeeId: 'WTE-INT-0001' });
    const userIntern = await User.findOne({ email: 'intern@weengineers.tech' });
    if (!internEmp) {
      internEmp = await Employee.create({
        employeeId: 'WTE-INT-0001',
        firstName: 'Karthik',
        lastName: 'Subramanian',
        fullName: 'Karthik Subramanian',
        officialEmail: 'intern@weengineers.tech',
        department: 'Software Engineering',
        designation: 'Software Engineering Intern',
        joiningDate: new Date('2025-11-01'),
        employmentType: 'Intern',
        experienceLevel: 'Intern',
        availability: 'Available',
        status: 'Active',
        skills: ['React', 'TypeScript', 'Node.js'],
        userId: userIntern?._id,
      });
      console.log('[Sync] Created Employee record WTE-INT-0001 for Intern');
    }

    console.log('\n=============================================');
    console.log('ALL ACCOUNTS SUCCESSFULLY SYNCHRONIZED!');
    console.log('Default Password for ALL accounts: Admin@12345');
    console.log('=============================================\n');

    process.exit(0);
  } catch (err) {
    console.error('[Sync] Error syncing accounts:', err);
    process.exit(1);
  }
}

syncAllAccounts();
