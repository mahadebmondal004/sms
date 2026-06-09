import mongoose, { Schema, Document } from 'mongoose';

export interface IMarksheet extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  schedule?: any;
  batch?: any;
  totalStudents?: any;
  processed?: any;
  pass?: any;
  fail?: any;
  createdAt: Date;
  updatedAt: Date;
}

const MarksheetSchema = new Schema<IMarksheet>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  schedule: { type: Schema.Types.ObjectId, ref: 'Schedule' },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  totalStudents: { type: Number },
  processed: { type: String },
  pass: { type: String },
  fail: { type: String },

}, { timestamps: true });

MarksheetSchema.index({ tenantId: 1 });

export default mongoose.models.Marksheet || mongoose.model<IMarksheet>('Marksheet', MarksheetSchema);
