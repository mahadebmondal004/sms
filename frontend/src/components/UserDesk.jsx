import { useLocationSync } from '../utils/useLocationSync';
import React from 'react';
import ModuleHub from './ModuleHub';
import { User } from 'lucide-react';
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
  { id: 'user-registry', label: 'Platform Users', icon: User, desc: 'Configure active staff passwords, toggle suspensions, and manage system roles.' },
];

const subModuleViews = {
  'user-registry': () => <TableView title="Platform users registry" icon={User} iconColor="text-amber-400"
    columns={['Email / Username', {label: 'Role', type: 'select', options: ['tenant_admin', 'branch_admin', 'teacher', 'cashier', 'librarian']}, {label: 'Status', type: 'select', options: ['active', 'suspended']}]}
    resourceEndpoint="core/User"
    addLabel="Add User" />,
};

export default function UserDesk() {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Users"
      moduleDesc="Configure platform users, access control, and roles."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
