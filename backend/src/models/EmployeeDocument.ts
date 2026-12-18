import mongoose, { Document, Schema } from 'mongoose';

export interface IEmployeeDocumentRecord extends Document {
  documentNumber: string;
  title: string;
  type: string;
  employeeId?: string;
  recipientName: string;
  recipientEmail: string;
  renderedContent: string;
  pdfUrl?: string;
  signatoryName: string;
  signatoryDesignation: string;
  issueDate: Date;
  status: 'Draft' | 'Pending Approval' | 'Approved' | 'Issued' | 'Revoked';
  approvedBy?: string;
  approvedAt?: Date;
  approvalNotes?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const EmployeeDocumentRecordSchema = new Schema<IEmployeeDocumentRecord>(
  {
    documentNumber: { type: String, required: true, unique: true, uppercase: true, index: true },
    title: { type: String, required: true, trim: true },
    type: { type: String, required: true, index: true },
    employeeId: { type: String, uppercase: true, index: true },
    recipientName: { type: String, required: true, trim: true },
    recipientEmail: { type: String, required: true, lowercase: true, trim: true },
    renderedContent: { type: String, required: true },
    pdfUrl: { type: String },
    signatoryName: { type: String, required: true },
    signatoryDesignation: { type: String, required: true },
    issueDate: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ['Draft', 'Pending Approval', 'Approved', 'Issued', 'Revoked'],
      default: 'Pending Approval',
      index: true,
    },
    approvedBy: { type: String },
    approvedAt: { type: Date },
    approvalNotes: { type: String },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const EmployeeDocumentRecord = mongoose.model<IEmployeeDocumentRecord>(
  'EmployeeDocumentRecord',
  EmployeeDocumentRecordSchema
);

