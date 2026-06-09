import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  CheckCheck, Clock, FileText, UserCheck, Plus, Search, ShieldAlert
} from 'lucide-react';

const subModules = [
  { id: 'leave-approvals',     label: 'Leave Approvals',      icon: Clock,         desc: 'Approve staff and student leave requests.' },
  { id: 'requisitions',        label: 'Requisitions',         icon: FileText,      desc: 'Approve material and stock purchase requests.' },
  { id: 'financial-approvals', label: 'Financial Approvals',  icon: ShieldAlert,   desc: 'Approve fee concessions, expense vouchers, and refunds.' },
  { id: 'registration-approvals', label: 'Student Approvals', icon: UserCheck,     desc: 'Approve new student registrations and profile updates.' },
];

import InteractiveTable from './InteractiveTable';

function TableView({ title, icon, iconColor, columns, rows, addLabel, resourceEndpoint }) {
  return (
    <InteractiveTable
      title={title}
      icon={icon}
      iconColor={iconColor}
      columns={columns}
      initialRows={rows}
      addLabel={addLabel}
      resourceEndpoint={resourceEndpoint}
    />
  );
}

const subModuleViews = {
  'leave-approvals':   () => <TableView title="Leave Approvals" icon={Clock} iconColor="text-blue-400" columns={[{label:'Status',key:'status',type:'text'},{label:'Notes',key:'notes',type:'text'}]} resourceEndpoint="approval/ApprovalRequest" addLabel="Submit Request" />,
  'requisitions':      () => <TableView title="Requisitions" icon={FileText} iconColor="text-violet-400" columns={[{label:'Req ID',key:'reqId',type:'text'},{label:'Department',key:'department',type:'text'},{label:'Items Requested',key:'itemsRequested',type:'text'},{label:'Value',key:'value',type:'text'},{label:'Date',key:'date',type:'text'}]} resourceEndpoint="approval/RequisitionApproval" />,
  'financial-approvals': () => <TableView title="Financial Approvals" icon={ShieldAlert} iconColor="text-green-400" columns={[{label:'Voucher',key:'voucher',type:'text'},{label:'Type',key:'type',type:'text'},{label:'Beneficiary',key:'beneficiary',type:'text'},{label:'Amount',key:'amount',type:'text'},{label:'Reason',key:'reason',type:'text'}]} resourceEndpoint="approval/FinancialApproval" />,
  'registration-approvals': () => <TableView title="Student Approvals" icon={UserCheck} iconColor="text-yellow-400" columns={[{label:'Reg ID',key:'regId',type:'text'},{label:'Student Name',key:'studentName',type:'text'},{label:'Applied Grade',key:'appliedGrade',type:'text'},{label:'Parent',key:'parent',type:'text'},{label:'Date',key:'date',type:'text'}]} resourceEndpoint="approval/RegistrationApproval" />,
};

export default function ApprovalDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Approval"
      moduleDesc="Review and manage multi-level approvals for staff leave, material requisitions, and accounts."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
