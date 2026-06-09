import mongoose, { Schema, Document } from 'mongoose';

export interface IShortlist extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  id?: any;
  candidateName?: any;
  designationRole?: any;
  offerStatus?: any;
  joiningDate?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ShortlistSchema = new Schema<IShortlist>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  id: { type: String },
  candidateName: { type: Date },
  designationRole: { type: String },
  offerStatus: { type: String },
  joiningDate: { type: Date },

}, { timestamps: true });

ShortlistSchema.index({ tenantId: 1 });

export default mongoose.models.Shortlist || mongoose.model<IShortlist>('Shortlist', ShortlistSchema);
