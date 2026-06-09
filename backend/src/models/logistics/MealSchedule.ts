import { Schema, model, Document, Types } from 'mongoose';

export interface IMealSchedule extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  dayOfWeek: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
  meals: Array<{
    mealType: 'breakfast' | 'lunch' | 'dinner' | 'snacks';
    timeSlot: string; // e.g. "08:00 AM - 09:00 AM"
    menuItems: string[]; // e.g. ["Oatmeal", "Bananas", "Milk"]
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const MealScheduleSchema = new Schema<IMealSchedule>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  dayOfWeek: { 
    type: String, 
    enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'], 
    required: true 
  },
  meals: [{
    mealType: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snacks'], required: true },
    timeSlot: { type: String, required: true },
    menuItems: [{ type: String, required: true }]
  }]
}, { timestamps: true });

// Ensure unique schedule per day per branch
MealScheduleSchema.index({ tenantId: 1, branchId: 1, dayOfWeek: 1 }, { unique: true });

export const MealSchedule = model<IMealSchedule>('MealSchedule', MealScheduleSchema);
