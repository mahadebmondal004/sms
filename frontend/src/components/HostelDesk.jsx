import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Building2, Layers, Home, Users, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'blocks',          label: 'Hostel Blocks',       icon: Building2, desc: 'Manage hostel blocks and block incharges.' },
  { id: 'floors',          label: 'Floors',              icon: Layers,    desc: 'Configure floors within each hostel block.' },
  { id: 'rooms',           label: 'Rooms',               icon: Home,      desc: 'Manage hostel rooms and bed capacity.' },
  { id: 'room-allocations',label: 'Room Allocations',    icon: Users,     desc: 'Allocate students to hostel rooms.' },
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

// We will define subModuleViews inside HostelDesk now

export default function HostelDesk({ selectedBranch, hostelRooms = [], setHostelRooms }) {
  const subModuleViews = {
    'blocks':           () => <TableView title="Hostel Blocks" icon={Building2} iconColor="text-blue-400" columns={[{label:'Block Code',key:'blockCode',type:'text'},{label:'Block Name',key:'blockName',type:'text'},{label:'Type',type:'select',options:['Boys','Girls','Staff'],key:'type'},{label:'Floors',type:'number',key:'floors'},{label:'Rooms',type:'number',key:'rooms'},{label:'Incharge',key:'incharge',type:'text'}]} resourceEndpoint="hostel/HostelBlock" addLabel="Add Block" />,
    'floors':           () => <TableView title="Floors" icon={Layers} iconColor="text-violet-400" columns={[{label:'Floor ID',key:'floorId',type:'text'},{label:'Block',type:'select',options:['Block A (Boys)','Block B (Girls)','Block C (Staff)'],key:'block'},{label:'Floor Name',key:'floorName',type:'text'},{label:'Rooms',type:'number',key:'rooms'},{label:'Occupied',type:'number',key:'occupied'},{label:'Vacant',type:'number',key:'vacant'}]} resourceEndpoint="hostel/HostelFloor" addLabel="Add Floor" />,
    'rooms':            () => <TableView title="Hostel Rooms" icon={Home} iconColor="text-green-400" columns={[{label:'Room No',key:'roomNo',type:'text'},{label:'Block',type:'select',options:['Block A (Boys)','Block B (Girls)','Block C (Staff)'],key:'block'},{label:'Floor',key:'floor',type:'text'},{label:'Type',type:'select',options:['Single','Twin Sharing','Triple Sharing'],key:'type'},{label:'Capacity',type:'number',key:'capacity'},{label:'Occupied',type:'number',key:'occupied'},{label:'Status',type:'select',options:['Available','Full','Under Maintenance'],key:'status'}]} resourceEndpoint="hostel/HostelRoom" addLabel="Add Room" />,
    'room-allocations': () => <TableView title="Room Allocations" icon={Users} iconColor="text-orange-400" columns={[{label:'Room',key:'room',type:'text'},{label:'Student',key:'student',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'End Date',key:'end_date',type:'date'},{label:'Remarks',key:'remarks',type:'text'}]} resourceEndpoint="hostel/RoomAllocation" addLabel="Allocate Room" />,
  };
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Hostel"
      moduleDesc="Manage hostel blocks, floors, rooms, and student room allocations."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
