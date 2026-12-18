import mongoose, { Document, Schema } from 'mongoose';

export interface ITaskComment {
  authorName: string;
  authorEmail: string;
  message: string;
  createdAt: Date;
}

export interface ITask extends Document {
  taskId: string;
  projectId?: mongoose.Types.ObjectId;
  projectTitle: string;
  title: string;
  description: string;
  assignedEmployeeId?: string;
  assignedEmployeeName?: string;
  assignedEmployeeEmail?: string;
  status: 'To Do' | 'In Progress' | 'In Review' | 'Under Review' | 'Pending' | 'Completed' | 'Blocked';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent' | 'Critical';
  startDate?: Date;
  dueDate?: Date;
  estimatedHours?: number;
  attachments?: {
    name: string;
    url: string;
    uploadedBy?: string;
    uploadedAt?: Date;
  }[];
  completedAt?: Date;
  comments: ITaskComment[];
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema = new Schema<ITask>(
  {
    taskId: { type: String, required: true, unique: true, uppercase: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
    projectTitle: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    assignedEmployeeId: { type: String, uppercase: true, index: true },
    assignedEmployeeName: { type: String, trim: true },
    assignedEmployeeEmail: { type: String, lowercase: true, trim: true },
    status: {
      type: String,
      enum: ['To Do', 'In Progress', 'In Review', 'Under Review', 'Pending', 'Completed', 'Blocked'],
      default: 'To Do',
      index: true,
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Urgent', 'Critical'],
      default: 'Medium',
      index: true,
    },
    startDate: { type: Date },
    dueDate: { type: Date },
    estimatedHours: { type: Number },
    attachments: [
      {
        name: { type: String, required: true },
        url: { type: String, required: true },
        uploadedBy: { type: String },
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    completedAt: { type: Date },
    comments: [
      {
        authorName: { type: String, required: true },
        authorEmail: { type: String, required: true },
        message: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export const Task = mongoose.model<ITask>('Task', TaskSchema);

