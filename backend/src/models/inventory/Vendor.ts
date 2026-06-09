import mongoose, { Schema, Document } from 'mongoose';

export interface IVendor extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  vendorId?: any;
  vendorName?: any;
  contactPerson?: any;
  phone?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const VendorSchema = new Schema<IVendor>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  vendorId: { type: Schema.Types.ObjectId, ref: 'Vendor' },
  vendorName: { type: String },
  contactPerson: { type: String },
  phone: { type: String },
  status: { type: String },

}, { timestamps: true });

VendorSchema.index({ tenantId: 1 });

export default mongoose.models.Vendor || mongoose.model<IVendor>('Vendor', VendorSchema);
