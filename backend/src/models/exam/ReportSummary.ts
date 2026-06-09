import mongoose, { Schema, Document } from 'mongoose';

export interface IReportSummary extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ReportSummarySchema = new Schema<IReportSummary>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

ReportSummarySchema.index({ tenantId: 1 });

export default mongoose.models.ReportSummary || mongoose.model<IReportSummary>('ReportSummary', ReportSummarySchema);
