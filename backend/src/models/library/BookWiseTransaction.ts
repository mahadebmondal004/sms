import mongoose, { Schema, Document } from 'mongoose';

export interface IBookWiseTransaction extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  bookTitle?: any;
  accessionNo?: any;
  totalIssues?: any;
  currentlyIssued?: any;
  lastIssue?: any;
  createdAt: Date;
  updatedAt: Date;
}

const BookWiseTransactionSchema = new Schema<IBookWiseTransaction>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  bookTitle: { type: String },
  accessionNo: { type: String },
  totalIssues: { type: String },
  currentlyIssued: { type: String },
  lastIssue: { type: String },

}, { timestamps: true });

BookWiseTransactionSchema.index({ tenantId: 1 });

export default mongoose.models.BookWiseTransaction || mongoose.model<IBookWiseTransaction>('BookWiseTransaction', BookWiseTransactionSchema);
