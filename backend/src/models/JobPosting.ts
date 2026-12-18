import mongoose, { Document, Schema } from 'mongoose';

export interface IJobPosting extends Document {
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: 'Full-Time' | 'Part-Time' | 'Contract' | 'Internship';
  experienceLevel: 'Entry-Level' | 'Mid-Level' | 'Senior' | 'Lead' | 'Intern';
  overview: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  salaryRange?: string;
  deadline?: Date;
  status: 'Active' | 'Draft' | 'Closed';
  createdAt: Date;
  updatedAt: Date;
}

const JobPostingSchema = new Schema<IJobPosting>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    department: { type: String, required: true, trim: true, index: true },
    location: { type: String, required: true, default: 'Onsite / Hybrid' },
    employmentType: {
      type: String,
      enum: ['Full-Time', 'Part-Time', 'Contract', 'Internship'],
      default: 'Full-Time',
      index: true,
    },
    experienceLevel: {
      type: String,
      enum: ['Entry-Level', 'Mid-Level', 'Senior', 'Lead', 'Intern'],
      default: 'Entry-Level',
    },
    overview: { type: String, required: true },
    responsibilities: [{ type: String, required: true }],
    requirements: [{ type: String, required: true }],
    benefits: [{ type: String }],
    salaryRange: { type: String },
    deadline: { type: Date },
    status: {
      type: String,
      enum: ['Active', 'Draft', 'Closed'],
      default: 'Active',
      index: true,
    },
  },
  { timestamps: true }
);

export const JobPosting = mongoose.model<IJobPosting>('JobPosting', JobPostingSchema);

