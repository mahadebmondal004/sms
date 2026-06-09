import mongoose, { Schema, Document } from 'mongoose';

export interface IMessMenu extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  planName?: any;
  dietType?: any;
  calories?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const MessMenuSchema = new Schema<IMessMenu>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  planName: { type: String },
  dietType: { type: String },
  calories: { type: String },
  status: { type: String },

}, { timestamps: true });

MessMenuSchema.index({ tenantId: 1 });

export default mongoose.models.MessMenu || mongoose.model<IMessMenu>('MessMenu', MessMenuSchema);
