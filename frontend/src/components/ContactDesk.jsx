import { useLocationSync } from '../utils/useLocationSync';
import React from 'react';
import ModuleHub from './ModuleHub';
import { Contact } from 'lucide-react';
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
  { id: 'directory', label: 'School Phone Directory', icon: Contact, desc: 'Quick-access directories for administrative coordinators and local vendors.' },
];

const subModuleViews = {
  'directory': () => <TableView title="School Campus Phone directories" icon={Contact} iconColor="text-amber-400"
    columns={['Entity Name', 'Role / Department', 'Phone Number', 'Email Address']}
    resourceEndpoint="auxiliary/Contact"
    addLabel="Add Contact" />,
};

export default function ContactDesk() {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Contacts"
      moduleDesc="School Campus Phone directories and vendor contacts."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
