import { useLocationSync } from '../utils/useLocationSync';
import React from 'react';
import ModuleHub from './ModuleHub';
import { ListTodo } from 'lucide-react';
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
  { id: 'tasks', label: 'All Tasks', icon: ListTodo, desc: 'Manage all academic and administrative tasks.' },
];

const subModuleViews = {
  'tasks': () => <TableView title="Academic & Administrative Tasks" icon={ListTodo} iconColor="text-amber-400"
    columns={['Task ID', 'Title', {label: 'Status', type: 'select', options: ['Pending', 'In Progress', 'Completed']}, 'Assignee']}
    resourceEndpoint="hr/Task"
    addLabel="Add Task" />,
};

export default function TaskDesk() {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Task Manager"
      moduleDesc="Organize class rosters preparations, lesson reviews, and cashier duties checklists."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
