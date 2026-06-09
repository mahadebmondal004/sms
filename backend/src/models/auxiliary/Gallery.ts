import mongoose, { Schema, Document } from 'mongoose';

export interface IGallery extends Document {}

const GallerySchema = new Schema<IGallery>({
  // Dynamic fields configured dynamically by the InteractiveTable
}, { timestamps: true, strict: false });

export const Gallery = mongoose.model<IGallery>('Gallery', GallerySchema);
