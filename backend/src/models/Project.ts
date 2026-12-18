import mongoose, { Document, Schema } from 'mongoose';

export interface IProjectMilestone {
  title: string;
  dueDate?: Date;
  status: 'Pending' | 'In Progress' | 'Completed';
  deliverables?: string[];
}

export interface IProjectTeamMember {
  employeeId?: mongoose.Types.ObjectId;
  name: string;
  email: string;
  role: string;
  responsibilities?: string;
  allocationPercentage?: number;
  assignedAt?: Date;
}

export interface IProjectDocumentItem {
  name: string;
  category: string;
  fileUrl: string;
  uploadedBy?: string;
  uploadedAt?: Date;
  fileSize?: string;
}

export interface IProject extends Document {
  projectId?: string;
  title: string;
  slug: string;
  category: string;
  projectType?: string;
  priority?: 'Low' | 'Medium' | 'High' | 'Critical';
  projectStatus?: 'Planning' | 'Not Started' | 'In Progress' | 'On Hold' | 'Under Review' | 'Completed' | 'Cancelled';
  description: string;
  fullDescription?: string;
  technologies: string[];
  requiredSkills?: string[];
  clientId?: mongoose.Types.ObjectId;
  clientName?: string;
  clientEmail?: string;
  clientContact?: string;
  projectManager?: string;
  projectManagerId?: mongoose.Types.ObjectId;
  budget?: number;
  startDate?: Date;
  targetDate?: Date;
  actualCompletionDate?: Date;
  clientIndustry?: string;
  problemStatement?: string;
  solution?: string;
  developmentProcess?: string[];
  measurableResults?: string[];
  milestones?: IProjectMilestone[];
  teamMembers?: IProjectTeamMember[];
  documents?: IProjectDocumentItem[];
  progress?: number;
  healthStatus?: 'On Track' | 'At Risk' | 'Delayed' | 'Completed';
  liveUrl?: string;
  githubUrl?: string;
  thumbnailUrl: string;
  screenshots: string[];
  status: 'draft' | 'published' | 'archived';
  isFeatured: boolean;
  order: number;
  clientFeedback?: {
    clientName?: string;
    clientCompany?: string;
    comment?: string;
    rating?: number;
  };
  completionApproval?: {
    approvedBy?: string;
    approvedAt?: Date;
    clientAccepted?: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    projectId: { type: String, sparse: true, uppercase: true },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, required: true, trim: true },
    projectType: { type: String, trim: true, default: 'Web Applications' },
    priority: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
    projectStatus: {
      type: String,
      enum: ['Planning', 'Not Started', 'In Progress', 'On Hold', 'Under Review', 'Completed', 'Cancelled'],
      default: 'In Progress',
      index: true,
    },
    description: { type: String, required: true },
    fullDescription: { type: String },
    technologies: [{ type: String, trim: true }],
    requiredSkills: [{ type: String, trim: true }],
    clientId: { type: Schema.Types.ObjectId, ref: 'Client' },
    clientName: { type: String, trim: true },
    clientEmail: { type: String, lowercase: true, trim: true },
    clientContact: { type: String, trim: true },
    projectManager: { type: String, trim: true },
    projectManagerId: { type: Schema.Types.ObjectId, ref: 'User' },
    budget: { type: Number },
    startDate: { type: Date },
    targetDate: { type: Date },
    actualCompletionDate: { type: Date },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    healthStatus: { type: String, enum: ['On Track', 'At Risk', 'Delayed', 'Completed'], default: 'On Track' },
    teamMembers: [
      {
        employeeId: { type: Schema.Types.ObjectId, ref: 'Employee' },
        name: { type: String, required: true },
        email: { type: String, required: true, lowercase: true },
        role: { type: String, required: true },
        responsibilities: { type: String },
        allocationPercentage: { type: Number, default: 100 },
        assignedAt: { type: Date, default: Date.now },
      },
    ],
    documents: [
      {
        name: { type: String, required: true },
        category: { type: String, default: 'Technical' },
        fileUrl: { type: String, required: true },
        uploadedBy: { type: String },
        uploadedAt: { type: Date, default: Date.now },
        fileSize: { type: String },
      },
    ],
    clientIndustry: { type: String },
    problemStatement: { type: String },
    solution: { type: String },
    developmentProcess: [{ type: String }],
    measurableResults: [{ type: String }],
    milestones: [
      {
        title: { type: String, required: true },
        dueDate: { type: Date },
        status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' },
        deliverables: [{ type: String }],
      },
    ],
    liveUrl: { type: String },
    githubUrl: { type: String },
    thumbnailUrl: { type: String, required: true },
    screenshots: [{ type: String }],
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft', index: true },
    isFeatured: { type: Boolean, default: false, index: true },
    order: { type: Number, default: 0 },
    clientFeedback: {
      clientName: { type: String },
      clientCompany: { type: String },
      comment: { type: String },
      rating: { type: Number, min: 1, max: 5 },
    },
    completionApproval: {
      approvedBy: { type: String },
      approvedAt: { type: Date },
      clientAccepted: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

ProjectSchema.index({ title: 'text', description: 'text', category: 'text', technologies: 'text' });

export const Project = mongoose.model<IProject>('Project', ProjectSchema);
