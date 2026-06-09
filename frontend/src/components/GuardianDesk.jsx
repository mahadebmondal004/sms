import { useLocationSync } from '../utils/useLocationSync';
import React from 'react';
import ModuleHub from './ModuleHub';
import { HeartHandshake } from 'lucide-react';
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

const subModules = [
  { id: 'guardian-directory', label: 'Guardian Directory', icon: HeartHandshake, desc: 'Audit primary emergency contacts and portal verification logs.' },
];

const subModuleViews = {
  'guardian-directory': () => <TableView title="Parents & Guardians central index" icon={HeartHandshake} iconColor="text-amber-400"
    columns={['Guardian Name', 'Relation', 'Contact Phone', 'Associated Student ID', {label: 'Portal Access', type: 'select', options: ['Verified', 'Pending']}]}
    resourceEndpoint="student/Guardian"
    addLabel="Add Guardian" />,
};

export default function GuardianDesk() {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Guardians"
      moduleDesc="Parents & Guardians central index and portal verification logs."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
