import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'founder' | 'admin' | 'project_manager' | 'employee' | 'intern' | 'client' | string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
}) => {
  const { user, loading, isAuthenticated, isFounder, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#07090E]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-medium text-slate-400">Authenticating access...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole === 'founder' && !isFounder && user.role !== 'super_admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  if (requiredRole === 'admin' && !isAdmin) {
    if (user.role === 'project_manager') return <Navigate to="/manager/dashboard" replace />;
    if (user.role === 'employee' || user.role === 'intern') return <Navigate to="/employee/dashboard" replace />;
    return <Navigate to="/login" replace />;
  }

  if (requiredRole === 'project_manager') {
    const isPMOrAdmin = user.role === 'project_manager' || isAdmin;
    if (!isPMOrAdmin) {
      if (user.role === 'employee' || user.role === 'intern') return <Navigate to="/employee/dashboard" replace />;
      return <Navigate to="/login" replace />;
    }
  }

  if (requiredRole === 'employee') {
    const isEmpOrAdmin = user.role === 'employee' || user.role === 'intern' || user.role === 'project_manager' || isAdmin;
    if (!isEmpOrAdmin) {
      return <Navigate to="/login" replace />;
    }
  }

  return <>{children}</>;
};
