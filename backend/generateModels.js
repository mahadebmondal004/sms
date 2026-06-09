const fs = require('fs');
const path = require('path');

const models = [
  "finance/ReportDaybook",
  "finance/ReportFeePayment",
  "finance/ReportFeeDue",
  "finance/ReportFeeSummary",
  "logistics/ReportRoute",
  "site/ReportNews",
  "library/ReportTopBorrowers",
  "library/ReportTopBooks",
  "inventory/ReportSummary",
  "exam/ReportSummary",
  "academic/ReportAssignment",
  "academic/Download",
  "academic/StudentDiary"
];

models.forEach(m => {
  const [folder, name] = m.split('/');
  const filePath = path.join(__dirname, 'src', 'models', folder, `${name}.ts`);
  const content = `import mongoose, { Schema, Document } from 'mongoose';

export interface I${name} extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ${name}Schema = new Schema<I${name}>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

${name}Schema.index({ tenantId: 1 });

export default mongoose.models.${name} || mongoose.model<I${name}>('${name}', ${name}Schema);
`;
  fs.writeFileSync(filePath, content);
  console.log('Created ' + filePath);
});
