import mongoose, { Document as MongooseDocument, Schema } from 'mongoose';

export interface IDocument extends MongooseDocument {
  documentableType: string;
  documentableId: mongoose.Types.ObjectId;
  typeId?: mongoose.Types.ObjectId;
  title?: string;
  description?: string;
  issueDate?: Date;
  startDate?: Date;
  endDate?: Date;
  verifiedAt?: Date;
  meta: Record<string, any>;
  tenantId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const DocumentSchema: Schema = new Schema(
  {
    documentableType: { type: String, required: true, index: true },
    documentableId: { type: Schema.Types.ObjectId, required: true, index: true },
    typeId: { type: Schema.Types.ObjectId, ref: 'Option' },
    title: { type: String },
    description: { type: String },
    issueDate: { type: Date },
    startDate: { type: Date },
    endDate: { type: Date },
    verifiedAt: { type: Date },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', index: true },
  },
  {
    timestamps: true,
  }
);

// Virtual for calculating expiry
DocumentSchema.virtual('isExpired').get(function () {
  if (!this.endDate) return false;
  return this.endDate < new Date();
});

// Virtual for verification status
DocumentSchema.virtual('verificationStatus').get(function (this: any) {
  if (!this.meta?.self_upload) {
    return 'verified';
  }
  if (this.verifiedAt) {
    return 'verified';
  }
  if (this.meta?.status === 'rejected') {
    return 'rejected';
  }
  return 'pending';
});

export default mongoose.model<IDocument>('Document', DocumentSchema);
