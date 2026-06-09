import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Building2, Sliders, ArrowLeftRight, Wrench, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'assets-list',    label: 'Capital Assets',      icon: Building2,      desc: 'Track science lab equipment, school vehicles, and school furniture.' },
  { id: 'depreciation',   label: 'Depreciation Book',   icon: Sliders,        desc: 'Calculate and audit annual capital asset depreciation.' },
  { id: 'asset-transfers',label: 'Asset Transfers',     icon: ArrowLeftRight, desc: 'Record asset allocations and branch transfers.' },
  { id: 'maintenance',    label: 'Maintenance Logs',    icon: Wrench,         desc: 'Manage repairs and maintenance history for assets.' },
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
  'assets-list':    () => <TableView title="Building Blocks" icon={Building2} iconColor="text-blue-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Alias',key:'alias',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="asset/BuildingBlock" addLabel="Add Block" />,
  'depreciation':   () => <TableView title="Depreciation Book" icon={Sliders} iconColor="text-violet-400" columns={[{label:'Code',key:'code',type:'text'},{label:'Asset Name',key:'assetName',type:'text'},{label:'Depr%',key:'deprPercentage',type:'text'},{label:'Current Value',key:'currentValue',type:'text'},{label:'Depreciation Type',key:'depreciationType',type:'text'}]} resourceEndpoint="asset/Depreciation" addLabel="Calculate Depreciation" />,
  'asset-transfers':() => <TableView title="Asset Transfers" icon={ArrowLeftRight} iconColor="text-green-400" columns={[{label:'Transfer ID',key:'transferId',type:'text'},{label:'Asset',key:'asset',type:'text'},{label:'From Location',key:'fromLocation',type:'text'},{label:'To Location',key:'toLocation',type:'text'},{label:'Date',key:'date',type:'text'}]} resourceEndpoint="asset/AssetTransfer" addLabel="New Transfer" />,
  'maintenance':    () => <TableView title="Maintenance Logs" icon={Wrench} iconColor="text-yellow-400" columns={[{label:'Log ID',key:'logId',type:'text'},{label:'Asset',key:'asset',type:'text'},{label:'Maintenance Type',key:'maintenanceType',type:'text'},{label:'Cost',key:'cost',type:'text'},{label:'Next Due',key:'nextDue',type:'text'}]} resourceEndpoint="asset/MaintenanceLog" addLabel="Log Maintenance" />,
};

export default function AssetDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Capital Assets"
      moduleDesc="Monitor institutional high-value equipment assets, calculate depreciation, and audit transfers."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
