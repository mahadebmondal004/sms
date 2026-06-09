import mongoose, { Schema, Document } from 'mongoose';

export interface IHoliday extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  name?: any;
  date?: any;
  type?: any;
  description?: any;
  createdAt: Date;
  updatedAt: Date;
}

const HolidaySchema = new Schema<IHoliday>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  name: { type: String },
  date: { type: Date },
  type: { type: String },
  description: { type: String },

}, { timestamps: true });

HolidaySchema.index({ tenantId: 1 });

export default mongoose.models.Holiday || mongoose.model<IHoliday>('Holiday', HolidaySchema);
