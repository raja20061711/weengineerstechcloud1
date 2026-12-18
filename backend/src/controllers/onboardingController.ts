import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware.js';
import { OnboardingRecord } from '../models/OnboardingRecord.js';
import { Employee } from '../models/Employee.js';
import { generateNextEmployeeId } from './employeeController.js';
import { logAudit } from '../utils/audit.js';

export const getOnboardingRecordsAdmin = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const records = await OnboardingRecord.find().sort({ createdAt: -1 });
    res.json({ success: true, records });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching onboarding records' });
  }
};

export const updateChecklistTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { taskId, completed, notes } = req.body;

    const record = await OnboardingRecord.findById(id);
    if (!record) {
      res.status(404).json({ success: false, message: 'Onboarding record not found' });
      return;
    }

    const task = record.checklist.find((t) => t.id === taskId);
    if (task) {
      task.completed = Boolean(completed);
      task.completedAt = completed ? new Date() : undefined;
      if (notes) task.notes = notes;
    }

    // Auto-update status to In Progress if at least one task is active
    if (record.status === 'Initiated') {
      record.status = 'In Progress';
    }

    await record.save();
    res.json({ success: true, message: 'Task updated', record });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating checklist task' });
  }
};

export const updateOnboardingDocument = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { documentName, status, notes } = req.body;

    const record = await OnboardingRecord.findById(id);
    if (!record) {
      res.status(404).json({ success: false, message: 'Onboarding record not found' });
      return;
    }

    const doc = record.documents.find((d) => d.name === documentName);
    if (doc) {
      doc.status = status;
      if (notes) doc.notes = notes;
    } else {
      record.documents.push({ name: documentName, status, notes });
    }

    await record.save();
    res.json({ success: true, message: 'Document verification updated', record });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating document' });
  }
};

export const finalizeOnboarding = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const record = await OnboardingRecord.findById(id);
    if (!record) {
      res.status(404).json({ success: false, message: 'Onboarding record not found' });
      return;
    }

    if (record.status === 'Completed' && record.employeeId) {
      res.status(400).json({ success: false, message: `Onboarding already finalized with ID ${record.employeeId}` });
      return;
    }

    // Generate unique employee ID
    const employeeId = await generateNextEmployeeId();
    const names = record.candidateName.split(' ');
    const firstName = names[0] || record.candidateName;
    const lastName = names.slice(1).join(' ') || 'Engineer';

    const employee = await Employee.create({
      employeeId,
      firstName,
      lastName,
      fullName: record.candidateName,
      officialEmail: record.email,
      phone: record.phone,
      department: record.department,
      designation: record.designation,
      reportingManager: record.reportingManager,
      joiningDate: record.joiningDate,
      employmentType: 'Full-Time',
      status: 'Active',
      workLocation: 'Hybrid',
      skills: ['Software Engineering'],
    });

    record.status = 'Completed';
    record.employeeId = employeeId;
    await record.save();

    await logAudit(
      req.user?._id?.toString() || 'system',
      'FINALIZE_ONBOARDING',
      'Employee',
      employee._id.toString(),
      { employeeId, candidateName: record.candidateName },
      req.ip || '127.0.0.1'
    );

    res.json({
      success: true,
      message: `Onboarding completed successfully. Employee ID ${employeeId} generated.`,
      employee,
      record,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error finalizing onboarding' });
  }
};

