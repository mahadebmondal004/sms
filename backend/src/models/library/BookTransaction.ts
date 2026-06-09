import mongoose, { Schema, Document } from 'mongoose';

export interface IBookTransaction extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  issueId?: any;
  studentStaff?: any;
  bookTitle?: any;
  issueDate?: any;
  dueDate?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const BookTransactionSchema = new Schema<IBookTransaction>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  issueId: { type: String },
  studentStaff: { type: Number },
  bookTitle: { type: String },
  issueDate: { type: Date },
  dueDate: { type: Date },
  status: { type: String },

}, { timestamps: true });

BookTransactionSchema.index({ tenantId: 1 });

export default mongoose.models.BookTransaction || mongoose.model<IBookTransaction>('BookTransaction', BookTransactionSchema);
