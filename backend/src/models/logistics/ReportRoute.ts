import mongoose, { Schema, Document } from 'mongoose';

export interface IReportRoute extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ReportRouteSchema = new Schema<IReportRoute>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

ReportRouteSchema.index({ tenantId: 1 });

export default mongoose.models.ReportRoute || mongoose.model<IReportRoute>('ReportRoute', ReportRouteSchema);
