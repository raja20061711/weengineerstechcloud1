import mongoose, { Document, Schema } from 'mongoose';

export interface IEmployeeDocument {
  name: string;
  type: string;
  url: string;
  uploadedAt: Date;
  verified: boolean;
}

export interface IEmployee extends Document {
  employeeId: string;
  userId?: mongoose.Types.ObjectId;
  firstName: string;
  lastName: string;
  fullName: string;
  officialEmail: string;
  personalEmail?: string;
  phone: string;
  department: string;
  designation: string;
  reportingManager?: string;
  joiningDate: Date;
  employmentType: 'Full-Time' | 'Part-Time' | 'Contract' | 'Intern';
  experienceLevel?: 'Junior' | 'Mid' | 'Senior' | 'Lead' | 'Intern';
  availability?: 'Available' | 'Allocated' | 'Overloaded' | 'On Leave';
  status: 'Active' | 'On Probation' | 'Notice Period' | 'Resigned' | 'Terminated' | 'Archived';
  workLocation: 'Onsite' | 'Remote' | 'Hybrid';
  skills: string[];
  assignedProjects: mongoose.Types.ObjectId[];
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  photoUrl?: string;
  idCardIssued: boolean;
  documents: IEmployeeDocument[];
  createdAt: Date;
  updatedAt: Date;
}

const EmployeeSchema = new Schema<IEmployee>(
  {
    employeeId: { type: String, required: true, unique: true, uppercase: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    fullName: { type: String, required: true, trim: true },
    officialEmail: { type: String, required: true, unique: true, lowercase: true, trim: true },
    personalEmail: { type: String, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true, index: true },
    designation: { type: String, required: true, trim: true },
    reportingManager: { type: String, trim: true },
    joiningDate: { type: Date, required: true },
    employmentType: {
      type: String,
      enum: ['Full-Time', 'Part-Time', 'Contract', 'Intern'],
      default: 'Full-Time',
      index: true,
    },
    experienceLevel: {
      type: String,
      enum: ['Junior', 'Mid', 'Senior', 'Lead', 'Intern'],
      default: 'Mid',
    },
    availability: {
      type: String,
      enum: ['Available', 'Allocated', 'Overloaded', 'On Leave'],
      default: 'Available',
      index: true,
    },
    status: {
      type: String,
      enum: ['Active', 'On Probation', 'Notice Period', 'Resigned', 'Terminated', 'Archived'],
      default: 'Active',
      index: true,
    },
    workLocation: {
      type: String,
      enum: ['Onsite', 'Remote', 'Hybrid'],
      default: 'Hybrid',
    },
    skills: [{ type: String, trim: true }],
    assignedProjects: [{ type: Schema.Types.ObjectId, ref: 'Project' }],
    emergencyContact: {
      name: { type: String, trim: true },
      relationship: { type: String, trim: true },
      phone: { type: String, trim: true },
    },
    photoUrl: { type: String, default: '' },
    idCardIssued: { type: Boolean, default: false },
    documents: [
      {
        name: { type: String, required: true },
        type: { type: String, required: true },
        url: { type: String, required: true },
        uploadedAt: { type: Date, default: Date.now },
        verified: { type: Boolean, default: false },
      },
    ],
  },
  { timestamps: true }
);

export const Employee = mongoose.model<IEmployee>('Employee', EmployeeSchema);

