import mongoose, { Schema, Document } from 'mongoose';

export interface ICounseling extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  orderNo?: any;
  studentName?: any;
  duration?: any;
  startDate?: any;
  approvedBy?: any;
  createdAt: Date;
  updatedAt: Date;
}

const CounselingSchema = new Schema<ICounseling>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  orderNo: { type: String },
  studentName: { type: String },
  duration: { type: String },
  startDate: { type: Date },
  approvedBy: { type: String },

}, { timestamps: true });

CounselingSchema.index({ tenantId: 1 });

export default mongoose.models.Counseling || mongoose.model<ICounseling>('Counseling', CounselingSchema);
