import mongoose, { Schema, Document } from 'mongoose';

export interface IAssignment extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  assignId?: any;
  title?: any;
  subject?: any;
  batch?: any;
  dueDate?: any;
  submitted?: any;
  graded?: any;
  createdAt: Date;
  updatedAt: Date;
}

const AssignmentSchema = new Schema<IAssignment>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  assignId: { type: String },
  title: { type: String },
  subject: { type: Schema.Types.ObjectId, ref: 'Subject' },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  dueDate: { type: Date },
  submitted: { type: String },
  graded: { type: String },

}, { timestamps: true });

AssignmentSchema.index({ tenantId: 1 });

export default mongoose.models.Assignment || mongoose.model<IAssignment>('Assignment', AssignmentSchema);
