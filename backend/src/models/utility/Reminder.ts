import mongoose, { Document, Schema } from 'mongoose';

export interface IReminder extends Document {
  title: string;
  description?: string;
  remindAt: Date;
  status: string; // e.g. active, triggered, cancelled
  remindableType?: string;
  remindableId?: mongoose.Types.ObjectId;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ReminderSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    remindAt: { type: Date, required: true },
    status: { type: String, default: 'active' },
    remindableType: { type: String },
    remindableId: { type: Schema.Types.ObjectId },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IReminder>('Reminder', ReminderSchema);
