import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  CreditCard, DollarSign, BarChart2, FileText, TrendingDown, TrendingUp,
  Layers, Shield, RefreshCw, PieChart, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'transactions',    label: 'Transactions',       icon: DollarSign,  desc: 'Manage all financial income and expense transactions.' },
  { id: 'receipts',        label: 'Receipts',           icon: FileText,    desc: 'Generate and view fee payment receipts.' },
  { id: 'day-closure',     label: 'Day Closure',        icon: Shield,      desc: 'Mark and audit daily cash collection closures.' },
  { id: 'ledgers',         label: 'Ledgers',            icon: BarChart2,   desc: 'Manage accounting ledger heads and types.' },
  { id: 'fee-groups',      label: 'Fee Groups',         icon: Layers,      desc: 'Configure fee groups for batch allocation.' },
  { id: 'fee-heads',       label: 'Fee Heads',          icon: CreditCard,  desc: 'Define individual fee head components.' },
  { id: 'fee-structures',  label: 'Fee Structures',     icon: PieChart,    desc: 'Create and manage complete fee structures.' },
  { id: 'fee-concessions', label: 'Fee Concessions',    icon: TrendingDown,desc: 'Set up scholarship and concession rules.' },
  { id: 'payment-methods', label: 'Payment Methods',    icon: CreditCard,  desc: 'Configure accepted payment methods (UPI, cash, etc).' },
  { id: 'report-daybook',  label: 'Day Book Report',    icon: FileText,    desc: 'View date-wise collection day book reports.' },
  { id: 'report-feepay',   label: 'Fee Payment Report', icon: BarChart2,   desc: 'Summary report of all fee payments received.' },
  { id: 'report-feedue',   label: 'Fee Due Report',     icon: TrendingUp,  desc: 'Track outstanding fee dues student-wise.' },
  { id: 'report-summary',  label: 'Fee Summary',        icon: PieChart,    desc: 'Consolidated fee collection summary report.' },
  { id: 'taxes',           label: 'Taxes',              icon: RefreshCw,   desc: 'Configure applicable tax rates for fees.' },
  { id: 'ledger-types',    label: 'Ledger Types',       icon: Layers,      desc: 'Configure asset/liability/income/expense ledger categories.' },
];

import InteractiveTable from './InteractiveTable';

function TableView({ title, icon, iconColor, columns, resourceEndpoint, addLabel }) {
  return (
    <InteractiveTable
      title={title}
      icon={icon}
      iconColor={iconColor}
      columns={columns}
      resourceEndpoint={resourceEndpoint}
      addLabel={addLabel}
    />
  );
}

// We will define subModuleViews inside FinanceDesk now

export default function FinanceDesk({ feeCategories = [], academicBatches = [] }) {
  const subModuleViews = {
    'transactions':    () => <TableView title="Transactions" icon={DollarSign} iconColor="text-blue-400" columns={[{label:'To',key:'to',type:'text'},{label:'Requester',key:'requester',type:'text'},{label:'Issue Date',key:'issue_date',type:'date'},{label:'Due Date',key:'due_date',type:'date'},{label:'Records',key:'records',type:'text'},{label:'Remarks',key:'remarks',type:'text'}]} resourceEndpoint="finance/Transaction" addLabel="Add Transaction" />,
    'receipts':        () => <TableView title="Receipts" icon={FileText} iconColor="text-violet-400" columns={[{label:'Type',key:'type',type:'text'},{label:'Primary Ledger',key:'primary_ledger',type:'text'},{label:'Date',key:'date',type:'date'},{label:'Category',key:'category',type:'text'},{label:'Secondary Ledger',key:'secondary_ledger',type:'text'},{label:'Amount',key:'amount',type:'number'},{label:'Name',key:'name',type:'text'},{label:'Contact Number',key:'contact_number',type:'text'},{label:'Payment Method',key:'payment_method',type:'text'},{label:'Instrument Number',key:'instrument_number',type:'text'},{label:'Instrument Date',key:'instrument_date',type:'date'},{label:'Clearing Date',key:'clearing_date',type:'date'},{label:'Bank Detail',key:'bank_detail',type:'text'},{label:'Branch Detail',key:'branch_detail',type:'text'},{label:'Reference Number',key:'reference_number',type:'text'},{label:'Card Provider',key:'card_provider',type:'text'},{label:'Description',key:'description',type:'text'},{label:'Remarks',key:'remarks',type:'text'}]} resourceEndpoint="finance/Receipt" addLabel="Generate Receipt" />,
    'day-closure':     () => <TableView title="Day Closure" icon={Shield} iconColor="text-green-400" columns={[{label:'Date',type:'date',key:'date'},{label:'Branch',key:'branch',type:'text'},{label:'Opening Balance',type:'number',key:'openingBalance'},{label:'Total Collection',type:'number',key:'totalCollection'},{label:'Closing Balance',type:'number',key:'closingBalance'},{label:'Status',type:'select',options:['Open','Closed'],key:'status'}]} resourceEndpoint="finance/DayClosure" addLabel="Close Day" />,
    'ledgers':         () => <TableView title="Ledgers" icon={BarChart2} iconColor="text-orange-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Alias',key:'alias',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Opening Balance',key:'opening_balance',type:'text'},{label:'Type',key:'type',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="finance/Ledger" addLabel="Add Ledger" />,
    'fee-groups':      () => <TableView title="Fee Groups" icon={Layers} iconColor="text-yellow-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Pg Account',key:'pg_account',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="finance/FeeGroup" addLabel="Add Fee Group" />,
    'fee-heads':       () => <TableView title="Fee Heads" icon={CreditCard} iconColor="text-sky-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Fee Group',key:'fee_group',type:'text'},{label:'Type',key:'type',type:'text'},{label:'Tax',key:'tax',type:'text'},{label:'Tax Type',key:'tax_type',type:'text'},{label:'Hsn Code',key:'hsn_code',type:'text'},{label:'Components',key:'components',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="finance/FeeHead" addLabel="Add Fee Head" />,
    'fee-structures':  () => <TableView title="Fee Structures" icon={PieChart} iconColor="text-teal-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="finance/FeeStructure" addLabel="Create Structure" />,
    'fee-concessions': () => <TableView title="Fee Concessions" icon={TrendingDown} iconColor="text-amber-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Transport Type',key:'transport_type',type:'text'},{label:'Transport Value',key:'transport_value',type:'text'},{label:'Transport Secondary Type',key:'transport_secondary_type',type:'text'},{label:'Transport Secondary Value',key:'transport_secondary_value',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="finance/FeeConcession" addLabel="Add Concession" />,
    'payment-methods': () => <TableView title="Payment Methods" icon={CreditCard} iconColor="text-blue-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Is Payment Gateway',key:'is_payment_gateway',type:'select',options:['true','false']},{label:'Payment Gateway Name',key:'payment_gateway_name',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="finance/PaymentMethod" addLabel="Add Method" />,
    'report-daybook':  () => <TableView title="Day Book Report" icon={FileText} iconColor="text-violet-400" columns={[{label:'Date',type:'date',key:'date'},{label:'Branch',key:'branch',type:'text'},{label:'Transactions',type:'number',key:'transactions'},{label:'Total Credit',type:'number',key:'totalCredit'},{label:'Total Debit',type:'number',key:'totalDebit'},{label:'Net',type:'number',key:'net'}]} resourceEndpoint="finance/ReportDaybook" />,
    'report-feepay':   () => <TableView title="Fee Payment Report" icon={BarChart2} iconColor="text-green-400" columns={['Month', { label: 'Batch', type: 'select', options: academicBatches }, { label: 'Total Due', type: 'number' }, { label: 'Collected', type: 'number' }, { label: 'Pending', type: 'number' }, '%Collected']} resourceEndpoint="finance/ReportFeePayment" />,
    'report-feedue':   () => <TableView title="Fee Due Report" icon={TrendingUp} iconColor="text-orange-400" columns={['Student', { label: 'Batch', type: 'select', options: academicBatches }, { label: 'Due Amount', type: 'number' }, { label: 'Due Since', type: 'date' }, 'Overdue Days']} resourceEndpoint="finance/ReportFeeDue" />,
    'report-summary':  () => <TableView title="Fee Summary Report" icon={PieChart} iconColor="text-yellow-400" columns={[{ label: 'Fee Head', type: 'select', options: feeCategories }, { label: 'Total Billed', type: 'number' }, { label: 'Collected', type: 'number' }, { label: 'Pending', type: 'number' }, { label: 'Concession', type: 'number' }]} resourceEndpoint="finance/ReportFeeSummary" />,
    'taxes':           () => <TableView title="Taxes" icon={RefreshCw} iconColor="text-sky-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Rate',key:'rate',type:'text'},{label:'Description',key:'description',type:'text'},{label:'Has Components',key:'has_components',type:'text'},{label:'Components',key:'components',type:'text'}]} resourceEndpoint="finance/Tax" addLabel="Add Tax" />,
    'ledger-types':    () => <TableView title="Ledger Types" icon={Layers} iconColor="text-violet-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Alias',key:'alias',type:'text'},{label:'Description',key:'description',type:'text'},{label:'Parent',key:'parent',type:'text'}]} resourceEndpoint="finance/LedgerType" addLabel="Add Type" />,
  };
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Finance"
      moduleDesc="Explore and manage all sub-modules under the Finance category."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
