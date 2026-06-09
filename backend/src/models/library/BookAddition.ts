import mongoose, { Schema, Document } from 'mongoose';

export interface IBookAddition extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  additionId?: any;
  bookTitle?: any;
  copiesAdded?: any;
  date?: any;
  vendor?: any;
  cost?: any;
  createdAt: Date;
  updatedAt: Date;
}

const BookAdditionSchema = new Schema<IBookAddition>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  additionId: { type: String },
  bookTitle: { type: String },
  copiesAdded: { type: String },
  date: { type: Date },
  vendor: { type: Schema.Types.ObjectId, ref: 'Vendor' },
  cost: { type: Number },

}, { timestamps: true });

BookAdditionSchema.index({ tenantId: 1 });

export default mongoose.models.BookAddition || mongoose.model<IBookAddition>('BookAddition', BookAdditionSchema);
