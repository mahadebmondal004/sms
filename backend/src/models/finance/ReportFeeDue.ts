import mongoose, { Schema, Document } from 'mongoose';

export interface IReportFeeDue extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ReportFeeDueSchema = new Schema<IReportFeeDue>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

ReportFeeDueSchema.index({ tenantId: 1 });

export default mongoose.models.ReportFeeDue || mongoose.model<IReportFeeDue>('ReportFeeDue', ReportFeeDueSchema);
