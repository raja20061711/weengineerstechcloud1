import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware.js';
import { Task } from '../models/Task.js';
import { Project } from '../models/Project.js';
import { Employee } from '../models/Employee.js';
import { Notification } from '../models/Notification.js';

export const recalculateProjectProgress = async (projectId: any): Promise<void> => {
  if (!projectId) return;
  try {
    const totalTasks = await Task.countDocuments({ projectId });
    if (totalTasks === 0) return;
    const completedTasks = await Task.countDocuments({
      projectId,
      status: 'Completed',
    });
    const progress = Math.round((completedTasks / totalTasks) * 100);
    const project = await Project.findById(projectId);
    if (project) {
      project.progress = progress;
      if (progress === 100) {
        project.projectStatus = 'Completed';
        project.healthStatus = 'Completed';
      } else if (project.targetDate && new Date(project.targetDate) < new Date()) {
        project.healthStatus = 'Delayed';
      } else {
        project.healthStatus = 'On Track';
      }
      await project.save();
    }
  } catch (err) {
    console.warn('Error recalculating project progress:', err);
  }
};

export const generateNextTaskId = async (): Promise<string> => {
  const year = new Date().getFullYear();
  const count = await Task.countDocuments();
  return `WTE-TSK-${year}-${String(count + 1).padStart(4, '0')}`;
};

export const getTasks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { projectId, status, priority, assignedEmployeeId, search } = req.query;
    const filter: any = {};
    if (projectId) filter.projectId = projectId;
    if (status && status !== 'all') filter.status = status;
    if (priority && priority !== 'all') filter.priority = priority;
    if (assignedEmployeeId) filter.assignedEmployeeId = assignedEmployeeId;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { taskId: { $regex: search, $options: 'i' } },
      ];
    }

    const tasks = await Task.find(filter).sort({ dueDate: 1, createdAt: -1 });
    res.json({ success: true, tasks });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching tasks' });
  }
};

export const createTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      projectId,
      projectTitle,
      title,
      description,
      assignedEmployeeId,
      priority,
      startDate,
      dueDate,
      estimatedHours,
      attachments,
      status,
    } = req.body;

    if (!title || !description) {
      res.status(400).json({ success: false, message: 'Task title and description are required.' });
      return;
    }

    let pTitle = projectTitle || 'General Engineering';
    let projDoc = null;
    if (projectId) {
      projDoc = await Project.findById(projectId);
      if (projDoc) pTitle = projDoc.title;
    }

    let empName = '';
    let empEmail = '';
    let empUserRef = null;
    if (assignedEmployeeId) {
      const emp = await Employee.findOne({ employeeId: assignedEmployeeId });
      if (emp) {
        empName = emp.fullName;
        empEmail = emp.officialEmail;
        empUserRef = emp.userId;
      }
    }

    const taskId = await generateNextTaskId();

    const task = await Task.create({
      taskId,
      projectId: projectId || undefined,
      projectTitle: pTitle,
      title,
      description,
      assignedEmployeeId,
      assignedEmployeeName: empName,
      assignedEmployeeEmail: empEmail,
      priority: priority || 'Medium',
      startDate: startDate ? new Date(startDate) : new Date(),
      dueDate: dueDate ? new Date(dueDate) : undefined,
      estimatedHours: estimatedHours ? Number(estimatedHours) : undefined,
      attachments: Array.isArray(attachments) ? attachments : [],
      status: status || 'To Do',
    });

    if (projectId) {
      await recalculateProjectProgress(projectId);
    }

    // Trigger Notification for the assigned employee
    if (empName) {
      await Notification.create({
        title: `New Task Assigned: ${title}`,
        message: `You were assigned task ${taskId} in project "${pTitle}". Priority: ${task.priority}.`,
        type: 'task',
        link: `/employee/tasks`,
        targetRole: 'employee',
        recipientId: empUserRef || undefined,
      });
    }

    res.status(201).json({ success: true, message: 'Task created successfully', task });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error creating task' });
  }
};

export const updateTaskStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const task = await Task.findById(id);
    if (!task) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }

    task.status = status;
    if (status === 'Completed') {
      task.completedAt = new Date();
    } else {
      task.completedAt = undefined;
    }
    await task.save();

    if (task.projectId) {
      await recalculateProjectProgress(task.projectId);
    }

    res.json({ success: true, message: `Task status updated to ${status}`, task });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating task status' });
  }
};

export const updateTaskDetails = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const task = await Task.findById(id);
    if (!task) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }

    if (updateData.assignedEmployeeId && updateData.assignedEmployeeId !== task.assignedEmployeeId) {
      const emp = await Employee.findOne({ employeeId: updateData.assignedEmployeeId });
      if (emp) {
        task.assignedEmployeeId = emp.employeeId;
        task.assignedEmployeeName = emp.fullName;
        task.assignedEmployeeEmail = emp.officialEmail;

        await Notification.create({
          title: `Task Reassigned: ${task.title}`,
          message: `You have been assigned to task ${task.taskId} in "${task.projectTitle}".`,
          type: 'task',
          link: `/employee/tasks`,
          targetRole: 'employee',
          recipientId: emp.userId || undefined,
        });
      }
    }

    if (updateData.title) task.title = updateData.title;
    if (updateData.description) task.description = updateData.description;
    if (updateData.priority) task.priority = updateData.priority;
    if (updateData.status) task.status = updateData.status;
    if (updateData.startDate) task.startDate = new Date(updateData.startDate);
    if (updateData.dueDate) task.dueDate = new Date(updateData.dueDate);
    if (updateData.estimatedHours !== undefined) task.estimatedHours = Number(updateData.estimatedHours);
    if (Array.isArray(updateData.attachments)) task.attachments = updateData.attachments;

    await task.save();

    if (task.projectId) {
      await recalculateProjectProgress(task.projectId);
    }

    res.json({ success: true, message: 'Task details updated', task });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating task' });
  }
};

export const addTaskComment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    if (!message) {
      res.status(400).json({ success: false, message: 'Comment message is required' });
      return;
    }

    const task = await Task.findById(id);
    if (!task) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }

    task.comments.push({
      authorName: req.user?.name || 'Staff Member',
      authorEmail: req.user?.email || 'internal@weengineers.tech',
      message,
      createdAt: new Date(),
    });

    await task.save();

    res.json({ success: true, message: 'Comment added', task });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error adding comment' });
  }
};

export const deleteTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (task?.projectId) {
      await recalculateProjectProgress(task.projectId);
    }
    res.json({ success: true, message: 'Task deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error deleting task' });
  }
};

