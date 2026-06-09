import mongoose, { Document, Schema } from 'mongoose';

export interface IMeal extends Document {
  name: string;
  type: string; // e.g. breakfast, lunch, dinner
  startTime: string;
  endTime: string;
  description?: string;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const MealSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    type: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    description: { type: String },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IMeal>('Meal', MealSchema);
