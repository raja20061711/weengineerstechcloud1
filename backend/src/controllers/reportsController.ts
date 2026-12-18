import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware.js';
import { Employee } from '../models/Employee.js';
import { Project } from '../models/Project.js';
import { Task } from '../models/Task.js';
import { Enquiry } from '../models/Enquiry.js';
import { JobApplication } from '../models/JobApplication.js';
import { EmployeeDocumentRecord } from '../models/EmployeeDocument.js';
import { Certificate } from '../models/Certificate.js';
import { Invoice } from '../models/Invoice.js';
import { LeaveRequest } from '../models/LeaveRequest.js';
import { Client } from '../models/Client.js';

export const getPlatformMetrics = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const now = new Date();

    const [
      totalEmployees,
      activeEmployees,
      activeProjects,
      completedProjects,
      overdueTasks,
      totalTasks,
      completedTasks,
      newEnquiries,
      pendingApplications,
      documentsAwaitingApproval,
      certificatesIssued,
      invoices,
      pendingLeaves,
      totalClients,
    ] = await Promise.all([
      Employee.countDocuments(),
      Employee.countDocuments({ status: 'Active' }),
      Project.countDocuments({ status: { $in: ['published', 'draft'] } }),
      Project.countDocuments({ status: 'archived' }),
      Task.countDocuments({ status: { $ne: 'Completed' }, dueDate: { $lt: now } }),
      Task.countDocuments(),
      Task.countDocuments({ status: 'Completed' }),
      Enquiry.countDocuments({ status: 'New' }),
      JobApplication.countDocuments({ status: { $in: ['Applied', 'Screening', 'Shortlisted', 'Interview'] } }),
      EmployeeDocumentRecord.countDocuments({ status: 'Pending Approval' }),
      Certificate.countDocuments({ status: 'valid' }),
      Invoice.find().select('totalAmount paidAmount balanceAmount status'),
      LeaveRequest.countDocuments({ status: 'Pending' }),
      Client.countDocuments({ status: 'active' }),
    ]);

    const totalRevenue = invoices.reduce((sum, inv) => sum + (inv.paidAmount || 0), 0);
    const outstandingInvoices = invoices.reduce((sum, inv) => sum + (inv.balanceAmount || 0), 0);

    res.json({
      success: true,
      metrics: {
        totalEmployees,
        activeEmployees,
        activeProjects,
        completedProjects,
        overdueTasks,
        totalTasks,
        completedTasks,
        newEnquiries,
        pendingApplications,
        documentsAwaitingApproval,
        certificatesIssued,
        totalRevenue,
        outstandingInvoices,
        pendingLeaves,
        totalClients,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching metrics' });
  }
};

