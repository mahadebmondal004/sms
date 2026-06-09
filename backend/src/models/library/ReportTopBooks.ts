import mongoose, { Schema, Document } from 'mongoose';

export interface IReportTopBooks extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ReportTopBooksSchema = new Schema<IReportTopBooks>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

ReportTopBooksSchema.index({ tenantId: 1 });

export default mongoose.models.ReportTopBooks || mongoose.model<IReportTopBooks>('ReportTopBooks', ReportTopBooksSchema);
