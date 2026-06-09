import mongoose, { Document, Schema } from 'mongoose';

export interface IMealLog extends Document {
  date: Date;
  mealId: mongoose.Types.ObjectId;
  menuItems: mongoose.Types.ObjectId[];
  notes?: string;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const MealLogSchema: Schema = new Schema(
  {
    date: { type: Date, required: true, index: true },
    mealId: { type: Schema.Types.ObjectId, ref: 'Meal', required: true },
    menuItems: [{ type: Schema.Types.ObjectId, ref: 'MenuItem' }],
    notes: { type: String },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IMealLog>('MealLog', MealLogSchema);
