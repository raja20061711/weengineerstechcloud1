import mongoose, { Document, Schema } from 'mongoose';

export interface ITicketMessage {
  senderName: string;
  senderRole: string;
  senderEmail: string;
  message: string;
  attachments?: string[];
  createdAt: Date;
}

export interface ISupportTicket extends Document {
  ticketId: string;
  subject: string;
  category:
    | 'Technical Support'
    | 'Billing & Invoices'
    | 'Project Deliverable'
    | 'Bug Report'
    | 'General Request';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status:
    | 'Open'
    | 'Assigned'
    | 'In Progress'
    | 'Waiting for Client'
    | 'Resolved'
    | 'Closed';
  requesterType: 'Client' | 'Employee' | 'Public';
  requesterName: string;
  requesterEmail: string;
  clientId?: mongoose.Types.ObjectId;
  assignedStaff?: string;
  messages: ITicketMessage[];
  resolutionNotes?: string;
  resolvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const SupportTicketSchema = new Schema<ISupportTicket>(
  {
    ticketId: { type: String, required: true, unique: true, uppercase: true, index: true },
    subject: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: [
        'Technical Support',
        'Billing & Invoices',
        'Project Deliverable',
        'Bug Report',
        'General Request',
      ],
      default: 'General Request',
      index: true,
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Urgent'],
      default: 'Medium',
      index: true,
    },
    status: {
      type: String,
      enum: ['Open', 'Assigned', 'In Progress', 'Waiting for Client', 'Resolved', 'Closed'],
      default: 'Open',
      index: true,
    },
    requesterType: {
      type: String,
      enum: ['Client', 'Employee', 'Public'],
      default: 'Client',
    },
    requesterName: { type: String, required: true, trim: true },
    requesterEmail: { type: String, required: true, lowercase: true, trim: true },
    clientId: { type: Schema.Types.ObjectId, ref: 'Client' },
    assignedStaff: { type: String },
    messages: [
      {
        senderName: { type: String, required: true },
        senderRole: { type: String, required: true },
        senderEmail: { type: String, required: true },
        message: { type: String, required: true },
        attachments: [{ type: String }],
        createdAt: { type: Date, default: Date.now },
      },
    ],
    resolutionNotes: { type: String },
    resolvedAt: { type: Date },
  },
  { timestamps: true }
);

export const SupportTicket = mongoose.model<ISupportTicket>('SupportTicket', SupportTicketSchema);

