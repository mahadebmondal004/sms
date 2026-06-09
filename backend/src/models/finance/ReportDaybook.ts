import mongoose, { Schema, Document } from 'mongoose';

export interface IReportDaybook extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ReportDaybookSchema = new Schema<IReportDaybook>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

ReportDaybookSchema.index({ tenantId: 1 });

export default mongoose.models.ReportDaybook || mongoose.model<IReportDaybook>('ReportDaybook', ReportDaybookSchema);
