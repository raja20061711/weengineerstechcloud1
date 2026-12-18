import mongoose, { Document, Schema } from 'mongoose';

export interface ILeaveRequest extends Document {
  leaveId: string;
  employeeId: string;
  employeeName: string;
  department: string;
  leaveType:
    | 'Casual Leave'
    | 'Sick Leave'
    | 'Paid Leave'
    | 'Maternity/Paternity'
    | 'Compensatory Off'
    | 'Unpaid Leave';
  startDate: Date;
  endDate: Date;
  totalDays: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Cancelled';
  approverName?: string;
  approverComment?: string;
  approvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const LeaveRequestSchema = new Schema<ILeaveRequest>(
  {
    leaveId: { type: String, required: true, unique: true, uppercase: true, index: true },
    employeeId: { type: String, required: true, uppercase: true, index: true },
    employeeName: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    leaveType: {
      type: String,
      enum: [
        'Casual Leave',
        'Sick Leave',
        'Paid Leave',
        'Maternity/Paternity',
        'Compensatory Off',
        'Unpaid Leave',
      ],
      default: 'Casual Leave',
      index: true,
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    totalDays: { type: Number, required: true, min: 0.5 },
    reason: { type: String, required: true },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected', 'Cancelled'],
      default: 'Pending',
      index: true,
    },
    approverName: { type: String },
    approverComment: { type: String },
    approvedAt: { type: Date },
  },
  { timestamps: true }
);

export const LeaveRequest = mongoose.model<ILeaveRequest>('LeaveRequest', LeaveRequestSchema);

