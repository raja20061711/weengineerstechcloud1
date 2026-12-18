import mongoose, { Document, Schema } from 'mongoose';

export interface IDocumentTemplate extends Document {
  title: string;
  type:
    | 'Internship Offer Letter'
    | 'Joining Letter'
    | 'Appointment Letter'
    | 'Onboarding Instructions'
    | 'Experience Certificate'
    | 'Relieving Letter'
    | 'Internship Completion Certificate'
    | 'Project Completion Certificate'
    | 'Appreciation Certificate'
    | 'Promotion Letter'
    | 'Salary Certificate'
    | 'Non-Disclosure Agreement';
  description?: string;
  bodyTemplate: string;
  defaultSignatoryName: string;
  defaultSignatoryDesignation: string;
  placeholders: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DocumentTemplateSchema = new Schema<IDocumentTemplate>(
  {
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      required: true,
      unique: true,
      enum: [
        'Internship Offer Letter',
        'Joining Letter',
        'Appointment Letter',
        'Onboarding Instructions',
        'Experience Certificate',
        'Relieving Letter',
        'Internship Completion Certificate',
        'Project Completion Certificate',
        'Appreciation Certificate',
        'Promotion Letter',
        'Salary Certificate',
        'Non-Disclosure Agreement',
      ],
    },
    description: { type: String },
    bodyTemplate: { type: String, required: true },
    defaultSignatoryName: { type: String, default: 'Authorized Director' },
    defaultSignatoryDesignation: { type: String, default: 'Director & Chief Executive Officer' },
    placeholders: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const DocumentTemplate = mongoose.model<IDocumentTemplate>('DocumentTemplate', DocumentTemplateSchema);

