import mongoose, { Schema, Document } from 'mongoose';

export interface IReportNews extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ReportNewsSchema = new Schema<IReportNews>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

ReportNewsSchema.index({ tenantId: 1 });

export default mongoose.models.ReportNews || mongoose.model<IReportNews>('ReportNews', ReportNewsSchema);
