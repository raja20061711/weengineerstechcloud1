import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware.js';
import { Employee } from '../models/Employee.js';
import { Project } from '../models/Project.js';
import { Task } from '../models/Task.js';
import { LeaveRequest } from '../models/LeaveRequest.js';
import { AttendanceRecord } from '../models/AttendanceRecord.js';
import { EmployeeDocumentRecord } from '../models/EmployeeDocument.js';
import { Certificate } from '../models/Certificate.js';
import { SupportTicket } from '../models/SupportTicket.js';

export const generateNextTicketId = async (): Promise<string> => {
  const year = new Date().getFullYear();
  const count = await SupportTicket.countDocuments();
  return `WTE-TCK-${year}-${String(count + 1).padStart(4, '0')}`;
};

export const generateNextLeaveId = async (): Promise<string> => {
  const year = new Date().getFullYear();
  const count = await LeaveRequest.countDocuments();
  return `WTE-LEV-${year}-${String(count + 1).padStart(4, '0')}`;
};

const getTodayDateString = (): string => {
  const now = new Date();
  return now.toISOString().split('T')[0];
};

// EMPLOYEE PORTAL DATA
export const getEmployeePortalData = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required to access the Employee Portal.' });
      return;
    }

    let employee = null;
    if (req.user?.employeeRef) {
      employee = await Employee.findById(req.user.employeeRef);
    }
    if (!employee && req.user?.email) {
      employee = await Employee.findOne({ officialEmail: req.user.email.toLowerCase() });
    }

    // Only allow admin or founder preview fallback; employees must match their account
    if (!employee && (req.user.role === 'admin' || req.user.role === 'founder' || req.user.role === 'super_admin')) {
      employee = await Employee.findOne({ status: 'Active' }).sort({ createdAt: -1 });
    }

    if (!employee) {
      res.status(404).json({
        success: false,
        message: 'No active employee profile linked to your credentials. Contact HR or Administrator.',
      });
      return;
    }

    const todayStr = getTodayDateString();

    const [projects, tasks, leaves, attendanceToday, documents, certificates] = await Promise.all([
      Project.find({
        $or: [
          { _id: { $in: employee.assignedProjects } },
          { 'teamMembers.email': employee.officialEmail.toLowerCase() },
          { 'teamMembers.employeeId': employee._id },
        ],
      }).sort({ updatedAt: -1 }),
      Task.find({ assignedEmployeeId: employee.employeeId }).sort({ dueDate: 1, createdAt: -1 }),
      LeaveRequest.find({ employeeId: employee.employeeId }).sort({ createdAt: -1 }),
      AttendanceRecord.findOne({ employeeId: employee.employeeId, dateString: todayStr }),
      EmployeeDocumentRecord.find({
        $or: [{ employeeId: employee.employeeId }, { recipientEmail: employee.officialEmail }],
      }).sort({ createdAt: -1 }),
      Certificate.find({ recipientEmail: employee.officialEmail }).sort({ createdAt: -1 }),
    ]);

    res.json({
      success: true,
      employee,
      projects,
      tasks,
      leaves,
      attendanceToday,
      documents,
      certificates,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching portal data' });
  }
};

// PROJECT MANAGER PORTAL DATA
export const getProjectManagerPortalData = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required for Project Manager Portal.' });
      return;
    }

    const userEmail = req.user.email?.toLowerCase();
    const userName = req.user.name;

    // PM can view projects where they are assigned as PM or in teamMembers with role Project Manager, or all projects if admin/founder
    const isElevated =
      req.user.role === 'admin' || req.user.role === 'founder' || req.user.role === 'super_admin';

    const projectFilter = isElevated
      ? {}
      : {
          $or: [
            { projectManager: userName },
            { projectManagerId: req.user._id },
            { 'teamMembers.email': userEmail, 'teamMembers.role': 'Project Manager' },
          ],
        };

    const projects = await Project.find(projectFilter).sort({ updatedAt: -1 });
    const projectIds = projects.map((p) => p._id);

    const [tasks, employees] = await Promise.all([
      Task.find({ projectId: { $in: projectIds } }).sort({ dueDate: 1, createdAt: -1 }),
      Employee.find({ status: 'Active' }),
    ]);

    // Aggregate team members across all managed projects
    const teamMap: Record<string, any> = {};
    projects.forEach((proj) => {
      (proj.teamMembers || []).forEach((tm) => {
        if (tm.email && !teamMap[tm.email]) {
          teamMap[tm.email] = {
            name: tm.name,
            email: tm.email,
            role: tm.role,
            employeeId: tm.employeeId,
            projectTitles: [proj.title],
          };
        } else if (tm.email && teamMap[tm.email]) {
          if (!teamMap[tm.email].projectTitles.includes(proj.title)) {
            teamMap[tm.email].projectTitles.push(proj.title);
          }
        }
      });
    });

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.status === 'Completed').length;
    const pendingTasks = totalTasks - completedTasks;
    const activeTasks = tasks.filter((t) => t.status === 'In Progress' || t.status === 'Under Review').length;

    res.json({
      success: true,
      manager: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
      projects,
      tasks,
      teamMembers: Object.values(teamMap),
      availableEmployees: employees,
      metrics: {
        totalProjects: projects.length,
        totalTasks,
        completedTasks,
        pendingTasks,
        activeTasks,
        velocityRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching manager portal data' });
  }
};

// ATTENDANCE CHECK-IN / CHECK-OUT
export const checkInAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { employeeId, employeeName, workMode, notes } = req.body;
    const empId = employeeId || 'WTE-EMP-0001';
    const empName = employeeName || req.user?.name || 'Engineer';
    const todayStr = getTodayDateString();

    let record = await AttendanceRecord.findOne({ employeeId: empId, dateString: todayStr });
    if (record) {
      if (record.checkInTime) {
        res.status(400).json({ success: false, message: 'Check-in already logged for today.', record });
        return;
      }
      record.checkInTime = new Date();
      record.workMode = workMode || 'Onsite';
      if (notes) record.notes = notes;
      await record.save();
    } else {
      record = await AttendanceRecord.create({
        employeeId: empId,
        employeeName: empName,
        dateString: todayStr,
        checkInTime: new Date(),
        status: 'Present',
        workMode: workMode || 'Onsite',
        notes,
      });
    }

    res.json({ success: true, message: 'Check-in recorded successfully.', record });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error checking in' });
  }
};

export const checkOutAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { employeeId } = req.body;
    const empId = employeeId || 'WTE-EMP-0001';
    const todayStr = getTodayDateString();

    const record = await AttendanceRecord.findOne({ employeeId: empId, dateString: todayStr });
    if (!record) {
      res.status(400).json({ success: false, message: 'No check-in record found for today.' });
      return;
    }

    record.checkOutTime = new Date();
    await record.save();

    res.json({ success: true, message: 'Check-out recorded successfully.', record });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error checking out' });
  }
};

// LEAVE REQUESTS
export const submitLeaveRequest = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { employeeId, employeeName, department, leaveType, startDate, endDate, reason } = req.body;

    if (!startDate || !endDate || !reason) {
      res.status(400).json({ success: false, message: 'Start date, end date, and reason are required.' });
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const leaveId = await generateNextLeaveId();

    const leave = await LeaveRequest.create({
      leaveId,
      employeeId: employeeId || 'WTE-EMP-0001',
      employeeName: employeeName || req.user?.name || 'Engineer',
      department: department || 'Engineering',
      leaveType: leaveType || 'Casual Leave',
      startDate: start,
      endDate: end,
      totalDays,
      reason,
      status: 'Pending',
    });

    res.status(201).json({ success: true, message: 'Leave request submitted successfully.', leave });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error submitting leave request' });
  }
};

export const getAllLeavesAdmin = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const leaves = await LeaveRequest.find().sort({ createdAt: -1 });
    res.json({ success: true, leaves });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching leave requests' });
  }
};

export const reviewLeaveRequestAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status, approverComment } = req.body;

    const leave = await LeaveRequest.findById(id);
    if (!leave) {
      res.status(404).json({ success: false, message: 'Leave request not found' });
      return;
    }

    leave.status = status;
    leave.approverName = req.user?.name || 'HR Administrator';
    leave.approverComment = approverComment;
    leave.approvedAt = new Date();
    await leave.save();

    res.json({ success: true, message: `Leave request ${status.toLowerCase()}`, leave });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating leave request' });
  }
};

// SUPPORT TICKETS (Section 16)
export const getSupportTickets = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, priority, category } = req.query;
    const filter: any = {};
    if (status && status !== 'all') filter.status = status;
    if (priority && priority !== 'all') filter.priority = priority;
    if (category && category !== 'all') filter.category = category;

    const tickets = await SupportTicket.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, tickets });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching support tickets' });
  }
};

export const createSupportTicket = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { subject, category, priority, requesterType, requesterName, requesterEmail, message, clientId } = req.body;

    if (!subject || !message) {
      res.status(400).json({ success: false, message: 'Subject and message are required.' });
      return;
    }

    const ticketId = await generateNextTicketId();

    const ticket = await SupportTicket.create({
      ticketId,
      subject,
      category: category || 'General Request',
      priority: priority || 'Medium',
      requesterType: requesterType || 'Client',
      requesterName: requesterName || req.user?.name || 'Client',
      requesterEmail: requesterEmail || req.user?.email || 'client@example.com',
      clientId: clientId || undefined,
      status: 'Open',
      messages: [
        {
          senderName: requesterName || req.user?.name || 'Client',
          senderRole: requesterType || 'Client',
          senderEmail: requesterEmail || req.user?.email || 'client@example.com',
          message,
          createdAt: new Date(),
        },
      ],
    });

    res.status(201).json({ success: true, message: 'Support ticket opened successfully.', ticket });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error creating ticket' });
  }
};

export const replySupportTicket = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    if (!message) {
      res.status(400).json({ success: false, message: 'Reply message cannot be empty.' });
      return;
    }

    const ticket = await SupportTicket.findById(id);
    if (!ticket) {
      res.status(404).json({ success: false, message: 'Support ticket not found' });
      return;
    }

    ticket.messages.push({
      senderName: req.user?.name || 'Support Engineer',
      senderRole: req.user?.role || 'Staff',
      senderEmail: req.user?.email || 'support@weengineers.tech',
      message,
      createdAt: new Date(),
    });

    if (ticket.status === 'Open' || ticket.status === 'Waiting for Client') {
      ticket.status = 'In Progress';
    }

    await ticket.save();

    res.json({ success: true, message: 'Reply sent', ticket });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error adding reply to ticket' });
  }
};

export const updateSupportTicketStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status, resolutionNotes } = req.body;

    const ticket = await SupportTicket.findById(id);
    if (!ticket) {
      res.status(404).json({ success: false, message: 'Support ticket not found' });
      return;
    }

    ticket.status = status;
    if (resolutionNotes) ticket.resolutionNotes = resolutionNotes;
    if (status === 'Resolved' || status === 'Closed') {
      ticket.resolvedAt = new Date();
    }

    await ticket.save();

    res.json({ success: true, message: `Ticket marked as ${status}`, ticket });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating ticket status' });
  }
};

