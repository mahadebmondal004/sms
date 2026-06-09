import mongoose, { Schema, Document } from 'mongoose';

export interface ITransportRoute extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  routeCode?: any;
  routeName?: any;
  vehicle?: any;
  stoppages?: any;
  students?: any;
  employees?: any;
  createdAt: Date;
  updatedAt: Date;
}

const TransportRouteSchema = new Schema<ITransportRoute>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  routeCode: { type: String },
  routeName: { type: String },
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
  stoppages: { type: String },
  students: { type: Number },
  employees: { type: String },

}, { timestamps: true });

TransportRouteSchema.index({ tenantId: 1 });

export default mongoose.models.TransportRoute || mongoose.model<ITransportRoute>('TransportRoute', TransportRouteSchema);
