import { Schema, model, Document, Types } from 'mongoose';

export interface IOnlineClass extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  topic: string; // e.g. "Calculus Session 1"
  courseId: Types.ObjectId;
  batchId: Types.ObjectId;
  subjectId: Types.ObjectId;
  hostId: Types.ObjectId; // References User (Teacher)
  scheduledTime: Date;
  durationMinutes: number;
  meetingUrl: string;
  meetingPassword?: string;
  platform: 'zoom' | 'google_meet' | 'teams';
  status: 'scheduled' | 'live' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

const OnlineClassSchema = new Schema<IOnlineClass>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  topic: { type: String, required: true },
  courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  batchId: { type: Schema.Types.ObjectId, ref: 'Batch', required: true },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  hostId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  scheduledTime: { type: Date, required: true },
  durationMinutes: { type: Number, required: true },
  meetingUrl: { type: String, required: true },
  meetingPassword: { type: String },
  platform: { type: String, enum: ['zoom', 'google_meet', 'teams'], default: 'zoom' },
  status: { type: String, enum: ['scheduled', 'live', 'completed', 'cancelled'], default: 'scheduled' }
}, { timestamps: true });

export const OnlineClass = model<IOnlineClass>('OnlineClass', OnlineClassSchema);
