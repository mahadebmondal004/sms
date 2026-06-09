import mongoose, { Schema, Document } from 'mongoose';

export interface IBookCopy extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  copyId?: any;
  bookTitle?: any;
  condition?: any;
  location?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const BookCopySchema = new Schema<IBookCopy>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  copyId: { type: String },
  bookTitle: { type: String },
  condition: { type: String },
  location: { type: String },
  status: { type: String },

}, { timestamps: true });

BookCopySchema.index({ tenantId: 1 });

export default mongoose.models.BookCopy || mongoose.model<IBookCopy>('BookCopy', BookCopySchema);
