import mongoose, { Document, Schema } from 'mongoose';

export interface IClient extends Document {
  clientId: string;
  userId?: mongoose.Types.ObjectId;
  organizationName: string;
  contactPerson: string;
  email: string;
  phone: string;
  industry?: string;
  billingAddress: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
    taxId?: string;
  };
  assignedAccountManager?: string;
  status: 'active' | 'inactive' | 'lead';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ClientSchema = new Schema<IClient>(
  {
    clientId: { type: String, required: true, unique: true, uppercase: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    organizationName: { type: String, required: true, trim: true },
    contactPerson: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    industry: { type: String, trim: true },
    billingAddress: {
      street: { type: String },
      city: { type: String },
      state: { type: String },
      country: { type: String, default: 'India' },
      postalCode: { type: String },
      taxId: { type: String },
    },
    assignedAccountManager: { type: String, trim: true },
    status: {
      type: String,
      enum: ['active', 'inactive', 'lead'],
      default: 'active',
      index: true,
    },
    notes: { type: String },
  },
  { timestamps: true }
);

export const Client = mongoose.model<IClient>('Client', ClientSchema);

