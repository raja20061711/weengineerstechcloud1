import { Response, NextFunction } from 'express';
import { AuthRequest } from './authMiddleware.js';
import { UserRole } from '../models/User.js';

export const requireRole = (allowedRoles: (UserRole | string)[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required.',
      });
      return;
    }

    // 'founder' and 'super_admin' possess superuser privilege across all authorized systems
    if (req.user.role === 'founder' || req.user.role === 'super_admin') {
      return next();
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: 'Forbidden. You do not possess the required privilege level to access this resource.',
      });
      return;
    }

    next();
  };
};

export const founderOnly = requireRole(['founder', 'super_admin']);
export const adminOrFounder = requireRole(['founder', 'super_admin', 'admin']);
export const hrAdminAccess = requireRole(['founder', 'super_admin', 'admin', 'hr_admin']);
export const projectManagerAccess = requireRole(['founder', 'super_admin', 'admin', 'project_manager']);
export const financeAdminAccess = requireRole(['founder', 'super_admin', 'admin', 'finance_admin']);
export const contentManagerAccess = requireRole(['founder', 'super_admin', 'admin', 'content_manager']);
export const employeeAccess = requireRole(['founder', 'super_admin', 'admin', 'employee', 'intern', 'hr_admin', 'project_manager', 'finance_admin']);
export const clientAccess = requireRole(['founder', 'super_admin', 'admin', 'client']);
