import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Calendar as CalendarIcon, Clock, Users, Plus, Search, MapPin
} from 'lucide-react';

const subModules = [
  { id: 'holidays',          label: 'Holidays Planner',     icon: CalendarIcon,  desc: 'Configure gazetted and academic holidays for the session.' },
  { id: 'academic-events',  label: 'Academic Events',      icon: Clock,         desc: 'Schedule parents teacher meetings, events and seminars.' },
  { id: 'sports-events',    label: 'Sports & Culturals',   icon: Users,         desc: 'Plan and manage sports meets, selections and festivals.' },
  { id: 'class-schedules',  label: 'Special Classes',      icon: CalendarIcon,  desc: 'Plan extra sessions and weekend schedules.' },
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
  'holidays':          () => <TableView title="Holidays Planner" icon={CalendarIcon} iconColor="text-blue-400" columns={[{label:'Type',key:'type',type:'date'},{label:'Name',key:'name',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'End Date',key:'end_date',type:'date'},{label:'Dates',key:'dates',type:'date'},{label:'Days',key:'days',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="calendar/Holiday" addLabel="Add Holiday" />,
  'academic-events':   () => <TableView title="Academic Events" icon={Clock} iconColor="text-violet-400" columns={[{label:'Type',key:'type',type:'text'},{label:'Title',key:'title',type:'text'},{label:'Venue',key:'venue',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'Start Time',key:'start_time',type:'date'},{label:'End Date',key:'end_date',type:'date'},{label:'End Time',key:'end_time',type:'date'},{label:'Incharge',key:'incharge',type:'text'},{label:'Is Public',key:'is_public',type:'select',options:['true','false']},{label:'For Alumni',key:'for_alumni',type:'select',options:['true','false']},{label:'Sessions',key:'sessions',type:'text'},{label:'Periods',key:'periods',type:'text'},{label:'Student Audience Type',key:'student_audience_type',type:'text'},{label:'Employee Audience Type',key:'employee_audience_type',type:'text'},{label:'Student Audiences',key:'student_audiences',type:'text'},{label:'Employee Audiences',key:'employee_audiences',type:'text'},{label:'Excerpt',key:'excerpt',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="calendar/Event" addLabel="Schedule Event" />,
  'sports-events':     () => <TableView title="Sports & Culturals" icon={Users} iconColor="text-green-400" columns={[{label:'Code',key:'code',type:'text'},{label:'Activity Name',key:'activityName',type:'text'},{label:'Start Date',key:'startDate',type:'text'},{label:'Duration',key:'duration',type:'text'},{label:'Incharge',key:'incharge',type:'text'}]} resourceEndpoint="calendar/SportsEvent" addLabel="Add Activity" />,
  'class-schedules':   () => <TableView title="Special Classes" icon={CalendarIcon} iconColor="text-yellow-400" columns={[{label:'Code',key:'code',type:'text'},{label:'Batch',key:'batch',type:'text'},{label:'Subject',key:'subject',type:'text'},{label:'Scheduled Date',key:'scheduledDate',type:'text'},{label:'Duration',key:'duration',type:'text'}]} resourceEndpoint="calendar/SpecialClass" addLabel="Schedule Special Class" />,
};

export default function CalendarDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Calendar"
      moduleDesc="Plan and manage holidays, academic events, timetables, and special schedules."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
