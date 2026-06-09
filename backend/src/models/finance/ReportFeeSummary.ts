import mongoose, { Schema, Document } from 'mongoose';

export interface IReportFeeSummary extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ReportFeeSummarySchema = new Schema<IReportFeeSummary>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

ReportFeeSummarySchema.index({ tenantId: 1 });

export default mongoose.models.ReportFeeSummary || mongoose.model<IReportFeeSummary>('ReportFeeSummary', ReportFeeSummarySchema);
