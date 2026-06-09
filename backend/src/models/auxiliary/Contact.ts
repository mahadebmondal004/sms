import mongoose, { Schema, Document } from 'mongoose';

export interface IContact extends Document {}

const ContactSchema = new Schema<IContact>({
  // Dynamic fields configured dynamically by the InteractiveTable
}, { timestamps: true, strict: false });

export const Contact = mongoose.model<IContact>('Contact', ContactSchema);
