import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { EmployeeItem } from '../../types';
import {
  Users,
  UserPlus,
  Search,
  Filter,
  Mail,
  Phone,
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Trash2,
  Edit2,
  X,
  CreditCard,
  Building,
  Key,
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';

export const AdminEmployeesPage: React.FC = () => {
  const [employees, setEmployees] = useState<EmployeeItem[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Add Employee Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [idCardEmployee, setIdCardEmployee] = useState<EmployeeItem | null>(null);

  // Reset Password Modal State
  const [resetModalEmp, setResetModalEmp] = useState<EmployeeItem | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [resettingPassword, setResettingPassword] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  // Form Fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [officialEmail, setOfficialEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('Software Engineering');
  const [designation, setDesignation] = useState('');
  const [employmentType, setEmploymentType] = useState('Full-Time');
  const [joiningDate, setJoiningDate] = useState(new Date().toISOString().split('T')[0]);
  const [workLocation, setWorkLocation] = useState('Hybrid');
  const [skills, setSkills] = useState('');

  // Portal Account Fields
  const [grantPortalAccess, setGrantPortalAccess] = useState(true);
  const [portalPassword, setPortalPassword] = useState('Employee@2026');
  const [showPassword, setShowPassword] = useState(false);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await api.getEmployees({
        search,
        department: deptFilter,
        status: statusFilter,
      });
      if (res.success) {
        setEmployees(res.employees);
        if (res.departments) setDepartments(res.departments);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [deptFilter, statusFilter]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchEmployees();
  };

  const generateRandomPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$';
    let pwd = '';
    for (let i = 0; i < 10; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return pwd;
  };

  const handleCreateEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.createEmployee({
        firstName,
        lastName,
        officialEmail,
        phone,
        department,
        designation,
        employmentType,
        joiningDate,
        workLocation,
        skills,
        grantPortalAccess,
        password: grantPortalAccess ? portalPassword : undefined,
      });
      if (res.success) {
        setIsModalOpen(false);
        resetForm();
        fetchEmployees();
        alert(`Employee ${firstName} ${lastName} created successfully! Portal login is ready.`);
      }
    } catch (err: any) {
      alert(err.message || 'Error creating employee');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetModalEmp) return;
    if (newPassword.length < 6) {
      alert('Password must be at least 6 characters long.');
      return;
    }
    setResettingPassword(true);
    try {
      const res = await api.updateEmployee(resetModalEmp._id, {
        portalPassword: newPassword,
      });
      if (res.success) {
        alert(`Password for ${resetModalEmp.fullName} updated! They can now log in at /employee-login`);
        setResetModalEmp(null);
        setNewPassword('');
        fetchEmployees();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to update employee login credentials');
    } finally {
      setResettingPassword(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to archive this employee record?')) return;
    try {
      await api.deleteEmployee(id);
      fetchEmployees();
    } catch (err: any) {
      alert(err.message || 'Failed to archive employee');
    }
  };

  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setOfficialEmail('');
    setPhone('');
    setDepartment('Software Engineering');
    setDesignation('');
    setEmploymentType('Full-Time');
    setSkills('');
    setPortalPassword('Employee@2026');
    setGrantPortalAccess(true);
  };

  const copyCredentials = (email: string, pass: string) => {
    const text = `WeEngineersTech Employee Portal Credentials:\nPortal URL: ${window.location.origin}/employee-login\nUsername: ${email}\nPassword: ${pass}`;
    navigator.clipboard.writeText(text);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2500);
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4972C]/10 border border-[#D4972C]/25 text-[#E6C875] text-[11px] font-mono font-bold mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4972C]" /> WORKFORCE DIRECTORY &amp; PORTAL ACCESS
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2.5 font-sans">
            <Users className="w-6 h-6 text-sky-400" />
            Employee Management Directory
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Maintain official employee rosters, organizational departments, and provision individual employee portal login credentials.
          </p>
        </div>

        <button
          onClick={() => {
            setPortalPassword(generateRandomPassword());
            setIsModalOpen(true);
          }}
          className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-105 shadow-[0_4px_16px_rgba(212,151,44,0.25)] flex items-center gap-2 cursor-pointer transition-all"
        >
          <UserPlus className="w-4 h-4" />
          Add Employee &amp; Login
        </button>
      </div>

      {/* Workforce Quick Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-[#0A0E1A]/95 border border-white/[0.08] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase">Total Roster</span>
            <div className="text-xl font-black font-mono text-white mt-0.5">{employees.length}</div>
          </div>
          <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/25 flex items-center justify-center">
            <Users className="w-4 h-4" />
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#0A0E1A]/95 border border-white/[0.08] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase">Active Staff</span>
            <div className="text-xl font-black font-mono text-emerald-400 mt-0.5">
              {employees.filter((e) => e.status === 'Active').length}
            </div>
          </div>
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#0A0E1A]/95 border border-white/[0.08] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase">Portal Enabled</span>
            <div className="text-xl font-black font-mono text-[#E6C875] mt-0.5">
              {employees.filter((e) => e.hasPortalAccess).length}
            </div>
          </div>
          <div className="w-8 h-8 rounded-xl bg-[#D4972C]/10 text-[#E6C875] border border-[#D4972C]/25 flex items-center justify-center">
            <Key className="w-4 h-4" />
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#0A0E1A]/95 border border-white/[0.08] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase">Departments</span>
            <div className="text-xl font-black font-mono text-purple-400 mt-0.5">
              {new Set(employees.map((e) => e.department)).size || 4}
            </div>
          </div>
          <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/25 flex items-center justify-center">
            <Building className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="bg-[#0A0E1A]/95 rounded-2xl border border-white/[0.08] p-4 shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <form onSubmit={handleSearch} className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, employee ID (WTE-EMP-...), or email..."
            className="w-full pl-9 pr-4 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#D4972C]"
          />
        </form>

        <div className="flex items-center gap-2">
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3 py-2 bg-[#090C15] border border-white/10 rounded-xl text-xs font-medium text-slate-300 outline-none cursor-pointer focus:border-[#D4972C]"
          >
            <option value="all" className="bg-[#0E1322] text-white">All Departments</option>
            <option value="Software Engineering" className="bg-[#0E1322] text-white">Software Engineering</option>
            <option value="Full Stack Development" className="bg-[#0E1322] text-white">Full Stack Development</option>
            <option value="UI/UX Design" className="bg-[#0E1322] text-white">UI/UX Design</option>
            <option value="Mobile Development" className="bg-[#0E1322] text-white">Mobile Development</option>
            <option value="Cloud & DevOps" className="bg-[#0E1322] text-white">Cloud &amp; DevOps</option>
            <option value="Quality Assurance" className="bg-[#0E1322] text-white">Quality Assurance</option>
            <option value="Management" className="bg-[#0E1322] text-white">Management</option>
            <option value="Marketing & Operations" className="bg-[#0E1322] text-white">Marketing &amp; Operations</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-[#090C15] border border-white/10 rounded-xl text-xs font-medium text-slate-300 outline-none cursor-pointer focus:border-[#D4972C]"
          >
            <option value="all" className="bg-[#0E1322] text-white">All Statuses</option>
            <option value="Active" className="bg-[#0E1322] text-white">Active</option>
            <option value="On Probation" className="bg-[#0E1322] text-white">On Probation</option>
            <option value="Archived" className="bg-[#0E1322] text-white">Archived</option>
          </select>
        </div>
      </div>

      {/* Employee Table */}
      <div className="bg-[#0A0E1A]/95 rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden backdrop-blur-xl">
        {loading ? (
          <div className="p-16 text-center text-slate-400 text-xs font-mono">
            <div className="w-6 h-6 border-2 border-[#D4972C] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            Loading employee roster...
          </div>
        ) : employees.length === 0 ? (
          <div className="p-16 text-center text-slate-400 text-xs font-mono">
            No employees found matching the specified search criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 font-sans">
              <thead className="bg-black/40 border-b border-white/[0.08] text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="py-3.5 px-4">Employee</th>
                  <th className="py-3.5 px-4">Employee ID</th>
                  <th className="py-3.5 px-4">Department &amp; Role</th>
                  <th className="py-3.5 px-4">Portal Login</th>
                  <th className="py-3.5 px-4">Joined Date</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {employees.map((emp) => (
                  <tr key={emp._id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#D4972C]/10 text-[#E6C875] border border-[#D4972C]/25 font-black text-xs flex items-center justify-center flex-shrink-0">
                          {emp.firstName ? emp.firstName.charAt(0) : 'E'}
                        </div>
                        <div>
                          <div className="font-bold text-white text-xs">{emp.fullName}</div>
                          <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                            <Mail className="w-3 h-3 text-[#D4972C]" /> {emp.officialEmail}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#E6C875]">{emp.employeeId}</td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-200">{emp.designation}</div>
                      <div className="text-[11px] text-slate-400 font-mono mt-0.5">{emp.department}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      {emp.hasPortalAccess ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                          <CheckCircle2 className="w-3 h-3" /> Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/25">
                          <Key className="w-3 h-3" /> Needs Setup
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 font-mono text-[11px]">
                      {emp.joiningDate ? new Date(emp.joiningDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      }) : '—'}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                          emp.status === 'Active'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25'
                            : 'bg-amber-500/10 text-amber-300 border border-amber-500/25'
                        }`}
                      >
                        {emp.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            setResetModalEmp(emp);
                            setNewPassword(generateRandomPassword());
                          }}
                          title="Manage Portal Credentials & Password"
                          className="p-1.5 rounded-lg text-slate-300 hover:text-[#FCD34D] hover:bg-white/5 transition-colors cursor-pointer border border-white/5 hover:border-[#F59E0B]/40"
                        >
                          <Key className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setIdCardEmployee(emp)}
                          title="Generate Official ID Card"
                          className="p-1.5 rounded-lg text-slate-300 hover:text-[#FCD34D] hover:bg-white/5 transition-colors cursor-pointer border border-white/5"
                        >
                          <CreditCard className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(emp._id)}
                          title="Archive Employee"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-white/5 transition-colors cursor-pointer border border-white/5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Set / Reset Portal Password Modal ── */}
      {resetModalEmp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-[#F59E0B]/40 max-w-md w-full p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative">
            <button
              onClick={() => setResetModalEmp(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/10 text-[#FCD34D] border border-[#F59E0B]/30 text-[10px] font-mono font-bold mb-2">
                <Lock className="w-3 h-3" /> CREDENTIALS PROVISIONING
              </div>
              <h3 className="text-lg font-bold text-white">Employee Portal Login</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Set or reset portal login password for <span className="text-[#FCD34D] font-bold">{resetModalEmp.fullName}</span>.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 mb-4 space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Employee ID:</span>
                <span className="font-mono font-bold text-[#FCD34D]">{resetModalEmp.employeeId}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Login Username:</span>
                <span className="font-mono text-slate-200">{resetModalEmp.officialEmail}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Portal URL:</span>
                <span className="font-mono text-[#FCD34D] text-[11px]">/employee-login</span>
              </div>
            </div>

            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  New Portal Password *
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:border-[#F59E0B] font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNewPassword(generateRandomPassword())}
                    className="px-3 py-2 bg-white/5 border border-white/10 hover:border-[#F59E0B]/50 rounded-xl text-xs font-semibold text-[#FCD34D] hover:bg-white/10"
                  >
                    Generate
                  </button>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => copyCredentials(resetModalEmp.officialEmail, newPassword)}
                  className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedNotification ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedNotification ? 'Copied!' : 'Copy Credentials'}</span>
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setResetModalEmp(null)}
                    className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={resettingPassword}
                    className="px-5 py-2 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FCD34D] hover:brightness-110 shadow-md cursor-pointer disabled:opacity-50"
                  >
                    {resettingPassword ? 'Updating...' : 'Save Password'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ID Card Modal */}
      {idCardEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-[#F59E0B]/40 max-w-sm w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setIdCardEmployee(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center pb-4 border-b border-white/10">
              <div className="text-[10px] font-bold tracking-widest uppercase text-[#FCD34D] font-mono">
                Official Employee Identity Card
              </div>
              <h3 className="font-extrabold text-white text-lg tracking-wider mt-0.5">WEENGINEERSTECH</h3>
            </div>

            <div className="py-6 flex flex-col items-center text-center space-y-3">
              <div className="w-20 h-20 rounded-2xl bg-[#F59E0B]/10 border-2 border-[#F59E0B]/50 flex items-center justify-center text-2xl font-extrabold text-[#FCD34D] shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                {idCardEmployee.firstName ? idCardEmployee.firstName.charAt(0) : 'E'}
              </div>
              <div>
                <h4 className="text-base font-extrabold text-white">{idCardEmployee.fullName}</h4>
                <p className="text-xs font-semibold text-[#FCD34D]">{idCardEmployee.designation}</p>
                <p className="text-[11px] text-slate-400">{idCardEmployee.department}</p>
              </div>

              <div className="w-full bg-black/40 rounded-xl p-3 border border-white/10 space-y-1.5 text-left text-[11px]">
                <div className="flex justify-between">
                  <span className="text-slate-400">Employee ID:</span>
                  <span className="font-mono font-bold text-[#FCD34D]">{idCardEmployee.employeeId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Official Email:</span>
                  <span className="text-slate-200 font-mono text-[10px]">{idCardEmployee.officialEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Work Mode:</span>
                  <span className="text-slate-300">{idCardEmployee.workLocation}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 text-center text-[10px] text-slate-500 border-t border-white/10 font-mono">
              Property of WEENGINEERSTECH &bull; If found, return to HQ.
            </div>
          </div>
        </div>
      )}

      {/* Create Employee Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-[#F59E0B]/40 max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/10 text-[#FCD34D] border border-[#F59E0B]/30 text-[10px] font-mono font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" /> ONBOARDING PORTAL
              </div>
              <h2 className="text-xl font-bold text-white">Add New Employee &amp; Login</h2>
              <p className="text-xs text-slate-400 mt-1">
                Provisions employee profile and generates verified portal login credentials automatically.
              </p>
            </div>

            <form onSubmit={handleCreateEmployee} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">First Name *</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="e.g. Suresh"
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="e.g. Kumar"
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Official Company Email (Login ID) *</label>
                <input
                  type="email"
                  required
                  value={officialEmail}
                  onChange={(e) => setOfficialEmail(e.target.value)}
                  placeholder="suresh@weengineers.tech"
                  className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#F59E0B] font-mono"
                />
              </div>

              {/* Portal Login Credentials Section */}
              <div className="p-4 rounded-2xl bg-black/40 border border-[#F59E0B]/30 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Key className="w-4 h-4 text-[#F59E0B]" />
                    <span className="font-bold text-white">Employee Portal Login Credentials</span>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={grantPortalAccess}
                      onChange={(e) => setGrantPortalAccess(e.target.checked)}
                      className="accent-[#F59E0B] w-4 h-4"
                    />
                    <span className="text-[11px] text-slate-300 font-medium">Enable Login</span>
                  </label>
                </div>

                {grantPortalAccess && (
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Initial Portal Password *
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required={grantPortalAccess}
                          value={portalPassword}
                          onChange={(e) => setPortalPassword(e.target.value)}
                          placeholder="Password"
                          className="w-full px-3 py-2 bg-black/60 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#F59E0B] font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                        >
                          {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPortalPassword(generateRandomPassword())}
                        className="px-3 py-2 bg-white/5 border border-white/10 hover:border-[#F59E0B]/50 rounded-xl text-xs font-semibold text-[#FCD34D] hover:bg-white/10"
                      >
                        Generate
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1 font-mono">
                      Employee can log in at <span className="text-[#FCD34D]">/employee-login</span> using their email and this password.
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9XXXXXXXXX"
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Joining Date *</label>
                  <input
                    type="date"
                    required
                    value={joiningDate}
                    onChange={(e) => setJoiningDate(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Department *</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3 py-2 bg-[#090C15] border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#F59E0B]"
                  >
                    <option value="Software Engineering" className="bg-[#0E1322] text-white">Software Engineering</option>
                    <option value="Full Stack Development" className="bg-[#0E1322] text-white">Full Stack Development</option>
                    <option value="UI/UX Design" className="bg-[#0E1322] text-white">UI/UX Design</option>
                    <option value="Mobile Development" className="bg-[#0E1322] text-white">Mobile Development</option>
                    <option value="Cloud & DevOps" className="bg-[#0E1322] text-white">Cloud &amp; DevOps</option>
                    <option value="Quality Assurance" className="bg-[#0E1322] text-white">Quality Assurance</option>
                    <option value="Management" className="bg-[#0E1322] text-white">Management</option>
                    <option value="Marketing & Operations" className="bg-[#0E1322] text-white">Marketing &amp; Operations</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Designation *</label>
                  <input
                    type="text"
                    required
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Lead React Engineer"
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Work Location</label>
                  <select
                    value={workLocation}
                    onChange={(e) => setWorkLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-[#090C15] border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#F59E0B]"
                  >
                    <option value="Hybrid">Hybrid</option>
                    <option value="Onsite">Onsite</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Employment Type</label>
                  <select
                    value={employmentType}
                    onChange={(e) => setEmploymentType(e.target.value)}
                    className="w-full px-3 py-2 bg-[#090C15] border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#F59E0B]"
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Contract">Contract</option>
                    <option value="Intern">Intern</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Skills (comma separated)</label>
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="React, TypeScript, Node.js, AWS"
                  className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-black bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FCD34D] hover:brightness-110 shadow-lg cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Creating...' : 'Register Employee & Grant Login'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
