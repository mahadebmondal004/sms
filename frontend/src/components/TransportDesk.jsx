import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Truck, MapPin, Circle, DollarSign, FileText,
  Fuel, Clock, Wrench, AlertTriangle, BarChart2, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'vehicles',        label: 'Vehicles',           icon: Truck,        desc: 'Manage fleet of school buses and transport vehicles.' },
  { id: 'routes',          label: 'Routes',             icon: MapPin,       desc: 'Configure transport routes and assign passengers.' },
  { id: 'stoppages',       label: 'Stoppages',          icon: Circle,       desc: 'Manage bus stop points along transport routes.' },
  { id: 'circles',         label: 'Circles / Zones',    icon: Circle,       desc: 'Define transport service circles/zones.' },
  { id: 'fees',            label: 'Transport Fees',     icon: DollarSign,   desc: 'Configure route-wise transport fee structures.' },
  { id: 'vehicle-incharges', label: 'Vehicle Incharges', icon: FileText,    desc: 'Assign and manage vehicle incharge staff.' },
  { id: 'fuel-records',    label: 'Fuel Records',       icon: Fuel,         desc: 'Track fuel consumption logs per vehicle.' },
  { id: 'trip-records',    label: 'Trip Records',       icon: Clock,        desc: 'Log and review daily vehicle trip records.' },
  { id: 'service-records', label: 'Service Records',    icon: Wrench,       desc: 'Maintain vehicle maintenance and service history.' },
  { id: 'case-records',    label: 'Case / Incident Records', icon: AlertTriangle, desc: 'Record vehicle accident and incident reports.' },
  { id: 'expense-records', label: 'Expense Records',    icon: DollarSign,   desc: 'Track miscellaneous vehicle expense records.' },
  { id: 'report-route',    label: 'Route-Wise Report',  icon: BarChart2,    desc: 'View route-wise student transport summary.' },
];

import InteractiveTable from './InteractiveTable';

function TableView({ title, icon, iconColor, columns, rows, addLabel }) {
  return (
    <InteractiveTable
      title={title}
      icon={icon}
      iconColor={iconColor}
      columns={columns}
      initialRows={rows}
      addLabel={addLabel}
    />
  );
}

// We will define subModuleViews inside TransportDesk now

export default function TransportDesk({ selectedBranch, busRoutes = [], setBusRoutes }) {
  const subModuleViews = {
    'vehicles':          () => <TableView title="Vehicles" icon={Truck} iconColor="text-blue-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Registration Number',key:'registration_number',type:'text'},{label:'Registration Place',key:'registration_place',type:'text'},{label:'Registration Date',key:'registration_date',type:'date'},{label:'Type',key:'type',type:'text'},{label:'Chassis Number',key:'chassis_number',type:'text'},{label:'Engine Number',key:'engine_number',type:'text'},{label:'Cubic Capacity',key:'cubic_capacity',type:'text'},{label:'Color',key:'color',type:'text'},{label:'Model Number',key:'model_number',type:'text'},{label:'Make',key:'make',type:'text'},{label:'Class',key:'class',type:'text'},{label:'Fuel Type',key:'fuel_type',type:'text'},{label:'Fuel Capacity',key:'fuel_capacity',type:'number'},{label:'Seating Capacity',key:'seating_capacity',type:'number'},{label:'Max Seating Allowed',key:'max_seating_allowed',type:'number'},{label:'Ownership',key:'ownership',type:'text'},{label:'Ownership Date',key:'ownership_date',type:'date'},{label:'Owner Name',key:'owner_name',type:'text'},{label:'Owner Address',key:'owner_address',type:'text'},{label:'Owner Phone',key:'owner_phone',type:'text'},{label:'Owner Email',key:'owner_email',type:'text'}]} resourceEndpoint="logistics/Vehicle" addLabel="Add Vehicle" />,
    'routes':            () => <TableView title="Transport Routes" icon={MapPin} iconColor="text-violet-400" columns={[{label:'Route Code',key:'routeCode',type:'text'},{label:'Route Name',key:'routeName',type:'text'},{label:'Vehicle',key:'vehicle',type:'text'},{label:'Stoppages',type:'number',key:'stoppages'},{label:'Students',type:'number',key:'students'},{label:'Employees',type:'number',key:'employees'}]} resourceEndpoint="logistics/TransportRoute" addLabel="Add Route" />,
    'stoppages':         () => <TableView title="Bus Stoppages" icon={Circle} iconColor="text-green-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="logistics/Stoppage" addLabel="Add Stoppage" />,
    'circles':           () => <TableView title="Transport Zones / Circles" icon={Circle} iconColor="text-orange-400" columns={[{label:'Code',key:'code',type:'text'},{label:'Zone Name',key:'zoneName',type:'text'},{label:'Routes',type:'number',key:'routes'},{label:'Total Students',type:'number',key:'totalStudents'},{label:'Fee Range',key:'feeRange',type:'text'}]} resourceEndpoint="logistics/TransportCircle" addLabel="Add Zone" />,
    'fees':              () => <TableView title="Transport Fees" icon={DollarSign} iconColor="text-yellow-400" columns={['Code', { label: 'Route', type: 'select', options: busRoutes }, 'Zone', 'Monthly Fee', 'Annual Fee', { label: 'Students', type: 'number' }]} resourceEndpoint="finance/TransportFee" addLabel="Add Fee" />,
    'vehicle-incharges': () => <TableView title="Vehicle Incharges" icon={FileText} iconColor="text-sky-400" columns={[{label:'ID',key:'id',type:'text'},{label:'Vehicle',key:'vehicle',type:'text'},{label:'Incharge Name',key:'inchargeName',type:'text'},{label:'Role',type:'select',options:['Driver','Attendant','Driver + Incharge'],key:'role'},{label:'Contact',key:'contact',type:'text'}]} resourceEndpoint="hr/VehicleIncharge" addLabel="Add Incharge" />,
    'fuel-records':      () => <TableView title="Fuel Records" icon={Fuel} iconColor="text-teal-400" columns={[{label:'Vehicle',key:'vehicle',type:'text'},{label:'Vendor',key:'vendor',type:'text'},{label:'Quantity',key:'quantity',type:'number'},{label:'Price Per Unit',key:'price_per_unit',type:'number'},{label:'Previous Log',key:'previous_log',type:'number'},{label:'Log',key:'log',type:'number'},{label:'Date',key:'date',type:'date'},{label:'Bill Number',key:'bill_number',type:'text'},{label:'Remarks',key:'remarks',type:'text'}]} resourceEndpoint="logistics/FuelRecord" addLabel="Log Fuel" />,
    'trip-records':      () => <TableView title="Trip Records" icon={Clock} iconColor="text-amber-400" columns={[{label:'Vehicle',key:'vehicle',type:'text'},{label:'Purpose',key:'purpose',type:'text'},{label:'Log',key:'log',type:'number'},{label:'Date',key:'date',type:'date'},{label:'Remarks',key:'remarks',type:'text'}]} resourceEndpoint="logistics/TripRecord" addLabel="Log Trip" />,
    'service-records':   () => <TableView title="Service Records" icon={Wrench} iconColor="text-blue-400" columns={[{label:'Vehicle',key:'vehicle',type:'text'},{label:'Log',key:'log',type:'number'},{label:'Next Due Log',key:'next_due_log',type:'number'},{label:'Date',key:'date',type:'date'},{label:'Next Due Date',key:'next_due_date',type:'date'},{label:'Amount',key:'amount',type:'number'},{label:'Remarks',key:'remarks',type:'text'}]} resourceEndpoint="logistics/ServiceRecord" addLabel="Log Service" />,
    'case-records':      () => <TableView title="Case / Incident Records" icon={AlertTriangle} iconColor="text-rose-400" columns={[{label:'Case ID',key:'caseId',type:'text'},{label:'Vehicle',key:'vehicle',type:'text'},{label:'Incident Type',key:'incidentType',type:'text'},{label:'Date',type:'date',key:'date'},{label:'Location',key:'location',type:'text'},{label:'Status',type:'select',options:['Insurance Claimed','Resolved','Pending'],key:'status'}]} resourceEndpoint="logistics/IncidentRecord" addLabel="Log Incident" />,
    'expense-records':   () => <TableView title="Expense Records" icon={DollarSign} iconColor="text-violet-400" columns={[{label:'Vehicle',key:'vehicle',type:'text'},{label:'Date',key:'date',type:'date'},{label:'Type',key:'type',type:'text'},{label:'Quantity',key:'quantity',type:'number'},{label:'Unit',key:'unit',type:'text'},{label:'Price Per Unit',key:'price_per_unit',type:'number'},{label:'Amount',key:'amount',type:'number'},{label:'Log',key:'log',type:'number'},{label:'Remarks',key:'remarks',type:'text'}]} resourceEndpoint="finance/ExpenseRecord" addLabel="Log Expense" />,
    'report-route':      () => <TableView title="Route-Wise Student Report" icon={BarChart2} iconColor="text-green-400" columns={[{ label: 'Route', type: 'select', options: busRoutes }, 'Vehicle', { label: 'Total Passengers', type: 'number' }, { label: 'Students', type: 'number' }, { label: 'Employees', type: 'number' }, 'Fee Collected']} resourceEndpoint="logistics/ReportRoute" />,
  };
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Transport"
      moduleDesc="Manage school transport fleet, routes, stoppages, and vehicle records."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
