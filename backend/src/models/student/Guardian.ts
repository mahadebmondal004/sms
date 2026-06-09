import mongoose, { Schema, Document } from 'mongoose';

export interface IGuardian extends Document {}

const GuardianSchema = new Schema<IGuardian>({
  // Dynamic fields configured dynamically by the InteractiveTable
}, { timestamps: true, strict: false });

export const Guardian = mongoose.model<IGuardian>('Guardian', GuardianSchema);
