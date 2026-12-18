import mongoose, { Document, Schema } from 'mongoose';

export interface IChecklistItem {
  id: string;
  task: string;
  completed: boolean;
  completedAt?: Date;
  notes?: string;
}

export interface IOnboardingDocument {
  name: string;
  status: 'Pending' | 'Submitted' | 'Verified' | 'Rejected';
  fileUrl?: string;
  notes?: string;
}

export interface IOnboardingRecord extends Document {
  onboardingId: string;
  candidateName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  joiningDate: Date;
  reportingManager?: string;
  checklist: IChecklistItem[];
  documents: IOnboardingDocument[];
  status: 'Initiated' | 'In Progress' | 'Completed' | 'Cancelled';
  employeeId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OnboardingRecordSchema = new Schema<IOnboardingRecord>(
  {
    onboardingId: { type: String, required: true, unique: true, uppercase: true, index: true },
    candidateName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    joiningDate: { type: Date, required: true },
    reportingManager: { type: String, trim: true },
    checklist: [
      {
        id: { type: String, required: true },
        task: { type: String, required: true },
        completed: { type: Boolean, default: false },
        completedAt: { type: Date },
        notes: { type: String },
      },
    ],
    documents: [
      {
        name: { type: String, required: true },
        status: {
          type: String,
          enum: ['Pending', 'Submitted', 'Verified', 'Rejected'],
          default: 'Pending',
        },
        fileUrl: { type: String },
        notes: { type: String },
      },
    ],
    status: {
      type: String,
      enum: ['Initiated', 'In Progress', 'Completed', 'Cancelled'],
      default: 'Initiated',
      index: true,
    },
    employeeId: { type: String, uppercase: true },
    notes: { type: String },
  },
  { timestamps: true }
);

export const OnboardingRecord = mongoose.model<IOnboardingRecord>('OnboardingRecord', OnboardingRecordSchema);

