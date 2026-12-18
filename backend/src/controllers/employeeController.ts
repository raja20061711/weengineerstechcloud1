import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware.js';
import { Employee } from '../models/Employee.js';
import { Department } from '../models/Department.js';
import { User } from '../models/User.js';
import { logAudit } from '../utils/audit.js';

// Generate unique sequential Employee ID: WTE-EMP-0001
export const generateNextEmployeeId = async (): Promise<string> => {
  const lastEmp = await Employee.findOne().sort({ createdAt: -1 });
  if (!lastEmp || !lastEmp.employeeId) {
    return 'WTE-EMP-0001';
  }
  const match = lastEmp.employeeId.match(/WTE-EMP-(\d+)/);
  if (match) {
    const nextSeq = parseInt(match[1], 10) + 1;
    return `WTE-EMP-${String(nextSeq).padStart(4, '0')}`;
  }
  return `WTE-EMP-${Date.now().toString().slice(-4)}`;
};

export const getEmployees = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { department, status, employmentType, search, page = '1', limit = '20' } = req.query;
    const filter: any = {};

    if (department && department !== 'all') filter.department = department;
    if (status && status !== 'all') filter.status = status;
    if (employmentType && employmentType !== 'all') filter.employmentType = employmentType;
    if (search) {
      filter.$or = [
        { fullName: { $regex: String(search), $options: 'i' } },
        { officialEmail: { $regex: String(search), $options: 'i' } },
        { employeeId: { $regex: String(search), $options: 'i' } },
        { designation: { $regex: String(search), $options: 'i' } },
      ];
    }

    const pageNum = parseInt(String(page), 10);
    const limitNum = parseInt(String(limit), 10);
    const skip = (pageNum - 1) * limitNum;

    const [employees, total, departments] = await Promise.all([
      Employee.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum).lean(),
      Employee.countDocuments(filter),
      Department.find({ isActive: true }).select('name code'),
    ]);

    // Check which employees have an active login account
    const employeeEmails = employees.map(e => e.officialEmail.toLowerCase());
    const users = await User.find({ email: { $in: employeeEmails } }).select('email role status').lean();
    const userMap = new Map(users.map(u => [u.email.toLowerCase(), u]));

    const employeesWithLoginStatus = employees.map(e => ({
      ...e,
      hasPortalAccess: !!userMap.get(e.officialEmail.toLowerCase()),
      portalUserRole: userMap.get(e.officialEmail.toLowerCase())?.role || null,
    }));

    res.json({
      success: true,
      employees: employeesWithLoginStatus,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      departments,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching employees' });
  }
};

export const getEmployeeById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const employee = await Employee.findById(req.params.id).populate('assignedProjects');
    if (!employee) {
      res.status(404).json({ success: false, message: 'Employee not found' });
      return;
    }
    res.json({ success: true, employee });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching employee details' });
  }
};

export const createEmployee = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      firstName,
      lastName,
      officialEmail,
      personalEmail,
      phone,
      department,
      designation,
      reportingManager,
      joiningDate,
      employmentType,
      status,
      workLocation,
      skills,
      emergencyContact,
      photoUrl,
      password, // Optional portal login password
      grantPortalAccess,
    } = req.body;

    const cleanEmail = officialEmail.toLowerCase().trim();
    const existing = await Employee.findOne({ officialEmail: cleanEmail });
    if (existing) {
      res.status(400).json({ success: false, message: 'An employee with this official email already exists.' });
      return;
    }

    const employeeId = await generateNextEmployeeId();
    const fullName = `${firstName.trim()} ${lastName.trim()}`;

    const employee = await Employee.create({
      employeeId,
      firstName,
      lastName,
      fullName,
      officialEmail: cleanEmail,
      personalEmail,
      phone,
      department,
      designation,
      reportingManager,
      joiningDate: new Date(joiningDate),
      employmentType: employmentType || 'Full-Time',
      status: status || 'Active',
      workLocation: workLocation || 'Hybrid',
      skills: Array.isArray(skills) ? skills : (skills ? skills.split(',').map((s: string) => s.trim()) : []),
      emergencyContact,
      photoUrl,
    });

    // If login password provided or portal access granted, provision the User login account
    if (password && (grantPortalAccess !== false)) {
      const existingUser = await User.findOne({ email: cleanEmail });
      if (!existingUser) {
        await User.create({
          name: fullName,
          email: cleanEmail,
          password: String(password).trim(),
          role: 'employee',
          status: 'active',
          employeeRef: employee._id,
        });
      }
    }

    await logAudit(
      req.user?._id?.toString() || 'system',
      'CREATE_EMPLOYEE',
      'Employee',
      employee._id.toString(),
      { employeeId, fullName, department, portalProvisioned: !!password },
      req.ip || '127.0.0.1'
    );

    res.status(201).json({ success: true, message: 'Employee registered successfully', employee });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error registering employee' });
  }
};

export const updateEmployee = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);
    if (!employee) {
      res.status(404).json({ success: false, message: 'Employee not found' });
      return;
    }

    if (req.body.firstName || req.body.lastName) {
      const fName = req.body.firstName || employee.firstName;
      const lName = req.body.lastName || employee.lastName;
      req.body.fullName = `${fName} ${lName}`;
    }

    if (req.body.skills && typeof req.body.skills === 'string') {
      req.body.skills = req.body.skills.split(',').map((s: string) => s.trim());
    }

    // Handle Portal Login Password Update
    if (req.body.portalPassword) {
      const cleanEmail = employee.officialEmail.toLowerCase().trim();
      let user = await User.findOne({ email: cleanEmail });
      if (user) {
        user.password = String(req.body.portalPassword).trim();
        await user.save();
      } else {
        await User.create({
          name: employee.fullName,
          email: cleanEmail,
          password: String(req.body.portalPassword).trim(),
          role: 'employee',
          status: 'active',
          employeeRef: employee._id,
        });
      }
    }

    const updated = await Employee.findByIdAndUpdate(id, { $set: req.body }, { new: true });

    await logAudit(
      req.user?._id?.toString() || 'system',
      'UPDATE_EMPLOYEE',
      'Employee',
      String(id),
      { changes: req.body, passwordReset: !!req.body.portalPassword },
      req.ip || '127.0.0.1'
    );

    res.json({ success: true, message: 'Employee details updated successfully', employee: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating employee' });
  }
};

export const deleteEmployee = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);
    if (!employee) {
      res.status(404).json({ success: false, message: 'Employee not found' });
      return;
    }

    // Soft delete/archive to preserve historical records
    employee.status = 'Archived';
    await employee.save();

    await logAudit(
      req.user?._id?.toString() || 'system',
      'ARCHIVE_EMPLOYEE',
      'Employee',
      String(id),
      { employeeId: employee.employeeId },
      req.ip || '127.0.0.1'
    );

    res.json({ success: true, message: 'Employee profile archived safely' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error archiving employee' });
  }
};
