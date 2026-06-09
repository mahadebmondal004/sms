import mongoose, { Schema } from 'mongoose';

const FeeSummaryReportSchema = new Schema({
  tenantId: { type: Schema.Types.ObjectId, required: true },
  branchId: { type: Schema.Types.ObjectId, required: true }
}, { strict: false, timestamps: true });

export const FeeSummaryReport = mongoose.models.FeeSummaryReport || mongoose.model('FeeSummaryReport', FeeSummaryReportSchema);
export default FeeSummaryReport;
