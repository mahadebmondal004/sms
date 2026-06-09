import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  MapPin, Users, Camera, DollarSign, Plus, Search, Calendar, CheckCircle
} from 'lucide-react';

const subModules = [
  { id: 'trips',             label: 'Trips & Tours',         icon: MapPin,     desc: 'Manage school study tours, picnics, and outdoor trips.' },
  { id: 'participants',      label: 'Trip Participants',     icon: Users,      desc: 'Track and allocate students/staff participating in trips.' },
  { id: 'media-gallery',     label: 'Trip Media Uploads',    icon: Camera,     desc: 'Upload and manage cover photos and media for school trips.' },
  { id: 'budget-expenses',   label: 'Trip Budgets & Fees',   icon: DollarSign, desc: 'Manage budget allocations and student trip fees.' },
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
  'trips':             () => <TableView title="Trips & Tours" icon={MapPin} iconColor="text-blue-400" columns={[{label:'Type',key:'type',type:'text'},{label:'Title',key:'title',type:'text'},{label:'Venue',key:'venue',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'Start Time',key:'start_time',type:'date'},{label:'End Date',key:'end_date',type:'date'},{label:'End Time',key:'end_time',type:'date'},{label:'Fee',key:'fee',type:'number'},{label:'Student Audience Type',key:'student_audience_type',type:'text'},{label:'Employee Audience Type',key:'employee_audience_type',type:'text'},{label:'Student Audiences',key:'student_audiences',type:'text'},{label:'Employee Audiences',key:'employee_audiences',type:'text'},{label:'Summary',key:'summary',type:'text'},{label:'Itinerary',key:'itinerary',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="activity/Trip" addLabel="Create Trip" />,
  'participants':      () => <TableView title="Trip Participants" icon={Users} iconColor="text-violet-400" columns={[{label:'Code',key:'code',type:'text'},{label:'Trip Destination',key:'tripDestination',type:'text'},{label:'Allocated Students',key:'allocatedStudents',type:'text'},{label:'Staff Escorts',key:'staffEscorts',type:'text'},{label:'Required Consent',key:'requiredConsent',type:'text'},{label:'Status',key:'status',type:'text'}]} resourceEndpoint="activity/Participant" addLabel="Add Participants" />,
  'media-gallery':     () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2"><Camera className="w-5 h-5 text-green-400" /> Trip Media Uploads</h3>
          <p className="text-xs text-slate-400 mt-0.5">Upload cover banners and active trip photos.</p>
        </div>
        <button className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all" onClick={() => alert('Uploading media files...')}>
          <Plus className="w-3.5 h-3.5" /> Upload Media
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-4 border-slate-850 space-y-3">
          <div className="bg-slate-900 rounded-xl h-36 flex items-center justify-center text-slate-500 font-bold border border-slate-800">[ Science Centre Cover ]</div>
          <h4 className="text-xs font-bold text-white">Science Centre Study Tour</h4>
          <span className="text-[10px] text-slate-500 font-mono">Cover Image • Uploaded</span>
        </div>
        <div className="glass-panel p-4 border-slate-850 space-y-3">
          <div className="bg-slate-900 rounded-xl h-36 flex items-center justify-center text-slate-500 font-bold border border-slate-800">[ Picnic Banner ]</div>
          <h4 className="text-xs font-bold text-white">Picnic Adventure Island</h4>
          <span className="text-[10px] text-slate-500 font-mono">Banner • Pending</span>
        </div>
      </div>
    </div>
  ),
  'budget-expenses':   () => <TableView title="Trip Budgets & Fees" icon={DollarSign} iconColor="text-yellow-400" columns={[{label:'Code',key:'code',type:'text'},{label:'Trip Destination',key:'tripDestination',type:'text'},{label:'Budget Allocated',key:'budgetAllocated',type:'text'},{label:'Fee Per Student',key:'feePerStudent',type:'text'},{label:'Total Collection',key:'totalCollection',type:'text'},{label:'Status',key:'status',type:'text'}]} resourceEndpoint="activity/BudgetExpense" addLabel="Log Expense" />,
};

export default function ActivityDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="School Activities & Trips"
      moduleDesc="Plan and manage school educational tours, recreational picnics, participant registers, and cover media uploads."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
