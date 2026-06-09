import { Schema, model, Document, Types } from 'mongoose';

export interface IVehicle extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  registrationNumber: string; // e.g. DL-1CA-1234
  modelName: string;
  driverName: string;
  driverPhone: string;
  inchargeId?: Types.ObjectId; // Staff member in charge of route/vehicle
  routes: Array<{
    routeName: string;
    stoppages: Array<{
      stopName: string;
      pickupTime: string;
      dropTime: string;
    }>;
  }>;
  fuelLogs: Array<{
    date: Date;
    liters: number;
    amount: number;
    odometerReading: number;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const VehicleSchema = new Schema<IVehicle>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  registrationNumber: { type: String, required: true },
  modelName: { type: String, required: true },
  driverName: { type: String, required: true },
  driverPhone: { type: String, required: true },
  inchargeId: { type: Schema.Types.ObjectId, ref: 'User' },
  routes: [{
    routeName: { type: String, required: true },
    stoppages: [{
      stopName: { type: String, required: true },
      pickupTime: { type: String, required: true },
      dropTime: { type: String, required: true }
    }]
  }],
  fuelLogs: [{
    date: { type: Date, default: Date.now },
    liters: { type: Number, required: true },
    amount: { type: Number, required: true },
    odometerReading: { type: Number, required: true }
  }]
}, { timestamps: true });

// Ensure unique vehicle registry per branch
VehicleSchema.index({ tenantId: 1, branchId: 1, registrationNumber: 1 }, { unique: true });

export const Vehicle = model<IVehicle>('Vehicle', VehicleSchema);
