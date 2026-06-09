import mongoose, { Schema, Document } from 'mongoose';

export interface IReportFeePayment extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ReportFeePaymentSchema = new Schema<IReportFeePayment>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

ReportFeePaymentSchema.index({ tenantId: 1 });

export default mongoose.models.ReportFeePayment || mongoose.model<IReportFeePayment>('ReportFeePayment', ReportFeePaymentSchema);
