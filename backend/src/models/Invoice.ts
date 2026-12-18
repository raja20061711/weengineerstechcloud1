import mongoose, { Document, Schema } from 'mongoose';

export interface IInvoiceLineItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface IPaymentRecord {
  paymentId: string;
  amount: number;
  paymentDate: Date;
  paymentMethod: 'Bank Transfer' | 'UPI' | 'Credit Card' | 'Cheque' | 'Cash';
  transactionReference: string;
  notes?: string;
  recordedBy?: string;
}

export interface IInvoice extends Document {
  invoiceNumber: string;
  clientId: mongoose.Types.ObjectId;
  clientName: string;
  clientEmail: string;
  clientAddress?: string;
  projectId?: mongoose.Types.ObjectId;
  projectTitle?: string;
  items: IInvoiceLineItem[];
  subtotal: number;
  taxPercent: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  issueDate: Date;
  dueDate: Date;
  status: 'Draft' | 'Issued' | 'Partially Paid' | 'Paid' | 'Overdue' | 'Cancelled';
  payments: IPaymentRecord[];
  notes?: string;
  pdfUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const InvoiceSchema = new Schema<IInvoice>(
  {
    invoiceNumber: { type: String, required: true, unique: true, uppercase: true, index: true },
    clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true, index: true },
    clientName: { type: String, required: true, trim: true },
    clientEmail: { type: String, required: true, lowercase: true, trim: true },
    clientAddress: { type: String },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
    projectTitle: { type: String },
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
    paidAmount: { type: Number, default: 0 },
    balanceAmount: { type: Number, required: true },
    issueDate: { type: Date, default: Date.now },
    dueDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ['Draft', 'Issued', 'Partially Paid', 'Paid', 'Overdue', 'Cancelled'],
      default: 'Draft',
      index: true,
    },
    payments: [
      {
        paymentId: { type: String, required: true },
        amount: { type: Number, required: true },
        paymentDate: { type: Date, default: Date.now },
        paymentMethod: {
          type: String,
          enum: ['Bank Transfer', 'UPI', 'Credit Card', 'Cheque', 'Cash'],
          default: 'Bank Transfer',
        },
        transactionReference: { type: String, required: true },
        notes: { type: String },
        recordedBy: { type: String },
      },
    ],
    notes: { type: String },
    pdfUrl: { type: String },
  },
  { timestamps: true }
);

export const Invoice = mongoose.model<IInvoice>('Invoice', InvoiceSchema);

