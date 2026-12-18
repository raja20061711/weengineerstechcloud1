import mongoose, { Document, Schema } from 'mongoose';

export interface IAttendanceRecord extends Document {
  employeeId: string;
  employeeName: string;
  dateString: string; // YYYY-MM-DD for fast lookup
  checkInTime?: Date;
  checkOutTime?: Date;
  status: 'Present' | 'Half Day' | 'On Leave' | 'Absent';
  workMode: 'Onsite' | 'Remote' | 'Client Location';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AttendanceRecordSchema = new Schema<IAttendanceRecord>(
  {
    employeeId: { type: String, required: true, uppercase: true, index: true },
    employeeName: { type: String, required: true, trim: true },
    dateString: { type: String, required: true, index: true },
    checkInTime: { type: Date },
    checkOutTime: { type: Date },
    status: {
      type: String,
      enum: ['Present', 'Half Day', 'On Leave', 'Absent'],
      default: 'Present',
    },
    workMode: {
      type: String,
      enum: ['Onsite', 'Remote', 'Client Location'],
      default: 'Onsite',
    },
    notes: { type: String },
  },
  { timestamps: true }
);

AttendanceRecordSchema.index({ employeeId: 1, dateString: 1 }, { unique: true });

export const AttendanceRecord = mongoose.model<IAttendanceRecord>('AttendanceRecord', AttendanceRecordSchema);

