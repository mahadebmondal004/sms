import mongoose, { Schema, Document } from 'mongoose';

export interface ITask extends Document {}

const TaskSchema = new Schema<ITask>({
  // Dynamic fields configured dynamically by the InteractiveTable
}, { timestamps: true, strict: false });

export const Task = mongoose.model<ITask>('Task', TaskSchema);
