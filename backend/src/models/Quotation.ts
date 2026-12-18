import mongoose, { Document, Schema } from 'mongoose';
import { IInvoiceLineItem } from './Invoice.js';

export interface IQuotation extends Document {
  quotationNumber: string;
  clientId?: mongoose.Types.ObjectId;
  clientName: string;
  clientEmail: string;
  clientCompany?: string;
  items: IInvoiceLineItem[];
  subtotal: number;
  taxPercent: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  issueDate: Date;
  validUntil: Date;
  status: 'Draft' | 'Sent' | 'Accepted' | 'Declined' | 'Converted to Project';
  convertedProjectId?: mongoose.Types.ObjectId;
  notes?: string;
  pdfUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const QuotationSchema = new Schema<IQuotation>(
  {
    quotationNumber: { type: String, required: true, unique: true, uppercase: true, index: true },
    clientId: { type: Schema.Types.ObjectId, ref: 'Client' },
    clientName: { type: String, required: true, trim: true },
    clientEmail: { type: String, required: true, lowercase: true, trim: true },
    clientCompany: { type: String, trim: true },
    items: [
      {
        description: { type: String, required: true },
        quantity: { type: Number, required: true, default: 1 },
        unitPrice: { type: Number, required: true },
        total: { type: Number, required: true },
      },
    ],
    subtotal: { type: Number, required: true },
    taxPercent: { type: Number, default: 18 },
    taxAmount: { type: Number, required: true },
    discountAmount: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    issueDate: { type: Date, default: Date.now },
    validUntil: { type: Date, required: true },
    status: {
      type: String,
      enum: ['Draft', 'Sent', 'Accepted', 'Declined', 'Converted to Project'],
      default: 'Draft',
      index: true,
    },
    convertedProjectId: { type: Schema.Types.ObjectId, ref: 'Project' },
    notes: { type: String },
    pdfUrl: { type: String },
  },
  { timestamps: true }
);

export const Quotation = mongoose.model<IQuotation>('Quotation', QuotationSchema);

