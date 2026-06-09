import mongoose, { Schema, Document } from 'mongoose';

export interface IReportTopBorrowers extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ReportTopBorrowersSchema = new Schema<IReportTopBorrowers>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

ReportTopBorrowersSchema.index({ tenantId: 1 });

export default mongoose.models.ReportTopBorrowers || mongoose.model<IReportTopBorrowers>('ReportTopBorrowers', ReportTopBorrowersSchema);
