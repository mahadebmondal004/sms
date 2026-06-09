import mongoose, { Schema, Document } from 'mongoose';

export interface IMealType extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  name?: any;
  type?: any;
  startTime?: any;
  endTime?: any;
  description?: any;
  createdAt: Date;
  updatedAt: Date;
}

const MealTypeSchema = new Schema<IMealType>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  name: { type: String },
  type: { type: String },
  startTime: { type: Date },
  endTime: { type: Date },
  description: { type: String },

}, { timestamps: true });

MealTypeSchema.index({ tenantId: 1 });

export default mongoose.models.MealType || mongoose.model<IMealType>('MealType', MealTypeSchema);
