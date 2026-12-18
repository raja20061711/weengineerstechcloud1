import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export type UserRole =
  | 'founder'
  | 'super_admin'
  | 'admin'
  | 'hr_admin'
  | 'project_manager'
  | 'finance_admin'
  | 'content_manager'
  | 'employee'
  | 'intern'
  | 'client';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  status: 'active' | 'inactive';
  avatar?: string;
  phone?: string;
  lastLogin?: Date;
  permissions: string[];
  employeeRef?: mongoose.Types.ObjectId;
  clientRef?: mongoose.Types.ObjectId;
  comparePassword(candidatePassword: string): Promise<boolean>;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: [
        'founder',
        'super_admin',
        'admin',
        'hr_admin',
        'project_manager',
        'finance_admin',
        'content_manager',
        'employee',
        'intern',
        'client',
      ],
      default: 'admin',
    },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    avatar: { type: String },
    phone: { type: String },
    lastLogin: { type: Date },
    permissions: [{ type: String }],
    employeeRef: { type: Schema.Types.ObjectId, ref: 'Employee' },
    clientRef: { type: Schema.Types.ObjectId, ref: 'Client' },
  },
  { timestamps: true }
);

UserSchema.pre<IUser>('save', async function () {
  if (!this.isModified('password') || !this.password) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});


UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export const User = mongoose.model<IUser>('User', UserSchema);
