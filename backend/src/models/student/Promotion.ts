import mongoose, { Schema, Document } from 'mongoose';

export interface IPromotion extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  batch?: any;
  students?: any;
  eligible?: any;
  promoted?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const PromotionSchema = new Schema<IPromotion>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  students: { type: Number },
  eligible: { type: String },
  promoted: { type: String },
  status: { type: String },

}, { timestamps: true });

PromotionSchema.index({ tenantId: 1 });

export default mongoose.models.Promotion || mongoose.model<IPromotion>('Promotion', PromotionSchema);
