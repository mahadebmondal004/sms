import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Gavel, AlertTriangle, ShieldAlert, BookOpen, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'incident-logs',  label: 'Incident Logs',       icon: AlertTriangle, desc: 'Record and track student behavioral incidents.' },
  { id: 'warnings',       label: 'Warning Registers',   icon: Gavel,         desc: 'Manage warnings issued to students and parents.' },
  { id: 'suspensions',    label: 'Suspension Orders',   icon: ShieldAlert,   desc: 'Record suspension and serious disciplinary orders.' },
  { id: 'behavior-logs',  label: 'Behavior Tracking',   icon: BookOpen,      desc: 'Conduct ongoing student behavior logs and metrics.' },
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
  'incident-logs':  () => <TableView title="Incident Logs" icon={AlertTriangle} iconColor="text-rose-400" columns={[{label:'Category',key:'category',type:'text'},{label:'Title',key:'title',type:'text'},{label:'Nature',key:'nature',type:'text'},{label:'Severity',key:'severity',type:'text'},{label:'Date',key:'date',type:'date'},{label:'Reported By',key:'reported_by',type:'text'},{label:'Student',key:'student',type:'text'},{label:'Description',key:'description',type:'text'},{label:'Action',key:'action',type:'text'},{label:'Remarks',key:'remarks',type:'text'}]} resourceEndpoint="discipline/Incident" addLabel="Log Incident" />,
  'warnings':       () => <TableView title="Warning Registers" icon={Gavel} iconColor="text-violet-400" columns={[{label:'Code',key:'code',type:'text'},{label:'Student Name',key:'studentName',type:'text'},{label:'Warning Level',key:'warningLevel',type:'text'},{label:'Issued Date',key:'issuedDate',type:'text'},{label:'Status',key:'status',type:'text'}]} resourceEndpoint="discipline/ActionTaken" addLabel="Issue Warning" />,
  'suspensions':    () => <TableView title="Suspension Orders" icon={ShieldAlert} iconColor="text-rose-500" columns={[{label:'Order No',key:'orderNo',type:'text'},{label:'Student Name',key:'studentName',type:'text'},{label:'Duration',key:'duration',type:'text'},{label:'Start Date',key:'startDate',type:'text'},{label:'Approved By',key:'approvedBy',type:'text'}]} resourceEndpoint="discipline/Counseling" addLabel="New Suspension" />,
  'behavior-logs':  () => <TableView title="Behavior Tracking" icon={BookOpen} iconColor="text-green-400" columns={[{label:'ID',key:'id',type:'text'},{label:'Student Name',key:'studentName',type:'text'},{label:'Behavior Score',key:'behaviorScore',type:'text'},{label:'Notes',key:'notes',type:'text'},{label:'Updated By',key:'updatedBy',type:'text'}]} resourceEndpoint="discipline/Merit" addLabel="Log Behavior" />,
};

export default function DisciplineDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Discipline"
      moduleDesc="Track student behavioral incidents, issue warnings, suspension slips, and behavior records."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
