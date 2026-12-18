import mongoose, { Document, Schema } from 'mongoose';

export interface INotification extends Document {
  title: string;
  message: string;
  type: 'enquiry' | 'review' | 'system' | 'security' | 'task' | 'project' | 'deadline';
  link?: string;
  isRead: boolean;
  targetRole?: string;
  recipientId?: mongoose.Types.ObjectId;
  createdAt: Date;
}

const NotificationSchema = new Schema<INotification>(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ['enquiry', 'review', 'system', 'security', 'task', 'project', 'deadline'],
      default: 'system',
    },
    link: { type: String },
    isRead: { type: Boolean, default: false },
    targetRole: { type: String, default: 'all' },
    recipientId: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

NotificationSchema.index({ isRead: 1, createdAt: -1 });

export const Notification = mongoose.model<INotification>('Notification', NotificationSchema);
