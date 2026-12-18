import mongoose, { Document, Schema } from 'mongoose';

export interface ICertificate extends Document {
  certificateId: string;
  recipientName: string;
  recipientEmail: string;
  type: 'Internship Completion' | 'Project Completion' | 'Appreciation' | 'Excellence';
  internshipOrProjectTitle: string;
  role: string;
  startDate?: Date;
  completionDate: Date;
  issueDate: Date;
  authorizedSignatory: string;
  authorizedDesignation: string;
  status: 'valid' | 'revoked';
  revocationReason?: string;
  verificationUrl: string;
  qrCodeDataUrl?: string;
  pdfUrl?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const CertificateSchema = new Schema<ICertificate>(
  {
    certificateId: { type: String, required: true, unique: true, uppercase: true, index: true },
    recipientName: { type: String, required: true, trim: true },
    recipientEmail: { type: String, required: true, lowercase: true, trim: true },
    type: {
      type: String,
      enum: ['Internship Completion', 'Project Completion', 'Appreciation', 'Excellence'],
      default: 'Internship Completion',
      index: true,
    },
    internshipOrProjectTitle: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    startDate: { type: Date },
    completionDate: { type: Date, required: true },
    issueDate: { type: Date, default: Date.now },
    authorizedSignatory: { type: String, default: 'Director of Technology' },
    authorizedDesignation: { type: String, default: 'Head of Engineering & Governance' },
    status: {
      type: String,
      enum: ['valid', 'revoked'],
      default: 'valid',
      index: true,
    },
    revocationReason: { type: String },
    verificationUrl: { type: String, required: true },
    qrCodeDataUrl: { type: String },
    pdfUrl: { type: String },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const Certificate = mongoose.model<ICertificate>('Certificate', CertificateSchema);

