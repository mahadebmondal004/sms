import mongoose, { Schema, Document } from 'mongoose';

export interface IFeeGroup extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  groupName?: any;
  applicableTo?: any;
  components?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const FeeGroupSchema = new Schema<IFeeGroup>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  groupName: { type: String },
  applicableTo: { type: String },
  components: { type: String },
  status: { type: String },

}, { timestamps: true });

FeeGroupSchema.index({ tenantId: 1 });

export default mongoose.models.FeeGroup || mongoose.model<IFeeGroup>('FeeGroup', FeeGroupSchema);
