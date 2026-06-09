import mongoose, { Schema, Document } from 'mongoose';

export interface IHostelBlock extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  blockCode?: any;
  blockName?: any;
  type?: any;
  floors?: any;
  rooms?: any;
  incharge?: any;
  createdAt: Date;
  updatedAt: Date;
}

const HostelBlockSchema = new Schema<IHostelBlock>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  blockCode: { type: String },
  blockName: { type: String },
  type: { type: String },
  floors: { type: String },
  rooms: { type: String },
  incharge: { type: Schema.Types.ObjectId, ref: 'User' },

}, { timestamps: true });

HostelBlockSchema.index({ tenantId: 1 });

export default mongoose.models.HostelBlock || mongoose.model<IHostelBlock>('HostelBlock', HostelBlockSchema);
