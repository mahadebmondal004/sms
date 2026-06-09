import { useLocationSync } from '../utils/useLocationSync';
import React from 'react';
import ModuleHub from './ModuleHub';
import { Image } from 'lucide-react';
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
  { id: 'gallery-albums', label: 'Photo Boards', icon: Image, desc: 'Visual catalog of annual sports days, quizzes, and festivals.' },
];

const subModuleViews = {
  'gallery-albums': () => <TableView title="Campus Activity Photo Boards" icon={Image} iconColor="text-amber-400"
    columns={['Album Name', 'Event Type', {label: 'Visibility', type: 'select', options: ['Public', 'Internal']}, 'Date']}
    resourceEndpoint="auxiliary/Gallery"
    addLabel="Add Album" />,
};

export default function GalleryDesk() {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Gallery"
      moduleDesc="Campus Activity Photo Boards and Visual Assets."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
