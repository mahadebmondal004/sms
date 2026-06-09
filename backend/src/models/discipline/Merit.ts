import mongoose, { Schema, Document } from 'mongoose';

export interface IMerit extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  id?: any;
  studentName?: any;
  behaviorScore?: any;
  notes?: any;
  updatedBy?: any;
  createdAt: Date;
  updatedAt: Date;
}

const MeritSchema = new Schema<IMerit>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  id: { type: String },
  studentName: { type: String },
  behaviorScore: { type: String },
  notes: { type: String },
  updatedBy: { type: Date },

}, { timestamps: true });

MeritSchema.index({ tenantId: 1 });

export default mongoose.models.Merit || mongoose.model<IMerit>('Merit', MeritSchema);
