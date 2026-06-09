import mongoose, { Document, Schema } from 'mongoose';

export interface IMealLogRecord extends Document {
  mealLogId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  userType: string;
  status: string; // e.g. consumed, skipped
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const MealLogRecordSchema: Schema = new Schema(
  {
    mealLogId: { type: Schema.Types.ObjectId, ref: 'MealLog', required: true },
    userId: { type: Schema.Types.ObjectId, required: true },
    userType: { type: String, required: true },
    status: { type: String, default: 'consumed' },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IMealLogRecord>('MealLogRecord', MealLogRecordSchema);
