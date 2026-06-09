import mongoose, { Schema, Document } from 'mongoose';

export interface IReportAssignment extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ReportAssignmentSchema = new Schema<IReportAssignment>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

ReportAssignmentSchema.index({ tenantId: 1 });

export default mongoose.models.ReportAssignment || mongoose.model<IReportAssignment>('ReportAssignment', ReportAssignmentSchema);
