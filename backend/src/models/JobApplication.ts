import mongoose, { Document, Schema } from 'mongoose';

export interface IInterviewNote {
  interviewer: string;
  round: string;
  date: Date;
  feedback: string;
  rating?: number;
}

export interface IJobApplication extends Document {
  applicationId: string;
  jobId: mongoose.Types.ObjectId;
  jobTitle: string;
  applicantName: string;
  email: string;
  phone: string;
  resumeUrl: string;
  portfolioUrl?: string;
  coverLetter?: string;
  status:
    | 'Applied'
    | 'Screening'
    | 'Shortlisted'
    | 'Interview'
    | 'Selected'
    | 'Rejected'
    | 'Withdrawn';
  interviewNotes: IInterviewNote[];
  convertedEmployeeId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const JobApplicationSchema = new Schema<IJobApplication>(
  {
    applicationId: { type: String, required: true, unique: true, uppercase: true, index: true },
    jobId: { type: Schema.Types.ObjectId, ref: 'JobPosting', required: true, index: true },
    jobTitle: { type: String, required: true },
    applicantName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    resumeUrl: { type: String, required: true },
    portfolioUrl: { type: String, trim: true },
    coverLetter: { type: String },
    status: {
      type: String,
      enum: ['Applied', 'Screening', 'Shortlisted', 'Interview', 'Selected', 'Rejected', 'Withdrawn'],
      default: 'Applied',
      index: true,
    },
    interviewNotes: [
      {
        interviewer: { type: String, required: true },
        round: { type: String, default: 'Technical Evaluation' },
        date: { type: Date, default: Date.now },
        feedback: { type: String, required: true },
        rating: { type: Number, min: 1, max: 5 },
      },
    ],
    convertedEmployeeId: { type: String },
  },
  { timestamps: true }
);

export const JobApplication = mongoose.model<IJobApplication>('JobApplication', JobApplicationSchema);

