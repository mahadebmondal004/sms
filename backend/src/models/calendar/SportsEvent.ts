import mongoose, { Schema, Document } from 'mongoose';

export interface ISportsEvent extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  activityName?: any;
  startDate?: any;
  duration?: any;
  incharge?: any;
  createdAt: Date;
  updatedAt: Date;
}

const SportsEventSchema = new Schema<ISportsEvent>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  activityName: { type: String },
  startDate: { type: Date },
  duration: { type: String },
  incharge: { type: Schema.Types.ObjectId, ref: 'User' },

}, { timestamps: true });

SportsEventSchema.index({ tenantId: 1 });

export default mongoose.models.SportsEvent || mongoose.model<ISportsEvent>('SportsEvent', SportsEventSchema);
