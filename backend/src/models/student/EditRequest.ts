import mongoose, { Schema, Document } from 'mongoose';

export interface IEditRequest extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  requestId?: any;
  studentName?: any;
  fieldChanged?: any;
  requestedOn?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const EditRequestSchema = new Schema<IEditRequest>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  requestId: { type: String },
  studentName: { type: String },
  fieldChanged: { type: String },
  requestedOn: { type: String },
  status: { type: String },

}, { timestamps: true });

EditRequestSchema.index({ tenantId: 1 });

export default mongoose.models.EditRequest || mongoose.model<IEditRequest>('EditRequest', EditRequestSchema);
