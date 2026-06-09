import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Wrench, ShieldAlert, Database, RefreshCw, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'todos',          label: 'My Todos',            icon: Database,     desc: 'Manage personal and administrative tasks.' },
  { id: 'reminders',      label: 'System Reminders',    icon: RefreshCw,    desc: 'Set system reminders and alerts.' },
  { id: 'security-audit', label: 'Security Audit Logs', icon: ShieldAlert,  desc: 'Scan system configurations logs and whitelisted IPs.' },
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
  'todos':          () => <TableView title="My Todos" icon={Database} iconColor="text-blue-400" columns={[{label:'Title',key:'title',type:'text'},{label:'Due Date',key:'due_date',type:'date'},{label:'Due Time',key:'due_time',type:'date'}]} resourceEndpoint="utility/Todo" addLabel="Add Todo" />,
  'reminders':      () => <TableView title="System Reminders" icon={RefreshCw} iconColor="text-violet-400" columns={[{label:'Title',key:'title',type:'text'},{label:'Date',key:'date',type:'date'},{label:'Notify Before',key:'notify_before',type:'number'},{label:'Users',key:'users',type:'text'},{label:'Note',key:'note',type:'text'}]} resourceEndpoint="utility/Reminder" addLabel="Add Reminder" />,
  'security-audit': () => <TableView title="Security Audit Logs" icon={ShieldAlert} iconColor="text-rose-400" columns={[{label:'Event',key:'event',type:'text'},{label:'Description',key:'description',type:'text'},{label:'Entity Type',key:'subjectType',type:'text'},{label:'Entity ID',key:'subjectId',type:'text'}]} resourceEndpoint="system/SystemActivity" addLabel="Log Activity" />,
};

export default function UtilityDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="System Utility"
      moduleDesc="Verify SaaS database migrations checkups, download backups archives, and scan security logs."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
