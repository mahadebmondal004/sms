import mongoose, { Schema, Document } from 'mongoose';

export interface IBook extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  accessionNo?: any;
  title?: any;
  author?: any;
  subject?: any;
  copies?: any;
  available?: any;
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema = new Schema<IBook>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  accessionNo: { type: String },
  title: { type: String },
  author: { type: String },
  subject: { type: Schema.Types.ObjectId, ref: 'Subject' },
  copies: { type: String },
  available: { type: String },

}, { timestamps: true });

BookSchema.index({ tenantId: 1 });

export default mongoose.models.Book || mongoose.model<IBook>('Book', BookSchema);
