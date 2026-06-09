import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Building2, BookOpen, Calendar, Users, GraduationCap, Clock,
  FileText, Award, CreditCard, Grid, AlignLeft, UserCheck, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'department',      label: 'Department',       icon: Building2,    desc: 'Manage academic departments and their incharges.' },
  { id: 'program',         label: 'Program',          icon: BookOpen,     desc: 'Configure programs, types, and program incharges.' },
  { id: 'session',         label: 'Session',          icon: Calendar,     desc: 'Manage academic sessions and year configurations.' },
  { id: 'period',          label: 'Period',           icon: Clock,        desc: 'Set and manage academic periods for the year.' },
  { id: 'division',        label: 'Division',         icon: Grid,         desc: 'Manage class divisions and division incharges.' },
  { id: 'course',          label: 'Course',           icon: FileText,     desc: 'Configure courses, batches, and enrollment seats.' },
  { id: 'batch',           label: 'Batch',            icon: Users,        desc: 'Manage student batches and batch incharges.' },
  { id: 'subject',         label: 'Subject',          icon: AlignLeft,    desc: 'Add subjects and manage subject incharges.' },
  { id: 'book-list',       label: 'Book List',        icon: BookOpen,     desc: 'Manage prescribed book lists for courses.' },
  { id: 'subject-incharge',label: 'Subject Incharge', icon: UserCheck,    desc: 'Assign and manage subject incharge teachers.' },
  { id: 'certificate',     label: 'Certificate',      icon: Award,        desc: 'Generate and manage student certificates.' },
  { id: 'id-card',         label: 'ID Card',          icon: CreditCard,   desc: 'Design and print student/employee ID cards.' },
  { id: 'class-timing',    label: 'Class Timing',     icon: Clock,        desc: 'Configure class timing slots for timetables.' },
  { id: 'timetable',       label: 'Timetable',        icon: GraduationCap,desc: 'Create and allocate weekly timetables for batches.' },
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

const subModuleViews = {
  department:       () => <TableView title="Department" icon={Building2} iconColor="text-blue-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Alias',key:'alias',type:'text'},{label:'Is Global',key:'is_global',type:'select',options:['true','false']},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="hr/Department" addLabel="Add Department" />,
  program:          () => <TableView title="Program" icon={BookOpen} iconColor="text-violet-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Shortcode',key:'shortcode',type:'text'},{label:'Alias',key:'alias',type:'text'},{label:'Department',key:'department',type:'text'},{label:'Enable Registration',key:'enable_registration',type:'text'},{label:'Duration',key:'duration',type:'text'},{label:'Eligibility',key:'eligibility',type:'text'},{label:'Benefits',key:'benefits',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="academic/Program" addLabel="Add Program" />,
  session:          () => <TableView title="Session" icon={Calendar} iconColor="text-green-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Shortcode',key:'shortcode',type:'text'},{label:'Alias',key:'alias',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'End Date',key:'end_date',type:'date'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="academic/Session" addLabel="Add Session" />,
  period:           () => <TableView title="Period" icon={Clock} iconColor="text-orange-400" columns={[{label:'Session',key:'session',type:'text'},{label:'Name',key:'name',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Shortcode',key:'shortcode',type:'text'},{label:'Alias',key:'alias',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'End Date',key:'end_date',type:'date'},{label:'Session Start Time',key:'session_start_time',type:'text'},{label:'Session End Time',key:'session_end_time',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="academic/Period" addLabel="Add Period" />,
  division:         () => <TableView title="Division" icon={Grid} iconColor="text-yellow-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Shortcode',key:'shortcode',type:'text'},{label:'Program',key:'program',type:'text'},{label:'Position',key:'position',type:'text'},{label:'Pg Account',key:'pg_account',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="academic/Division" addLabel="Add Division" />,
  course:           () => <TableView title="Course" icon={FileText} iconColor="text-sky-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Term',key:'term',type:'text'},{label:'Division',key:'division',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Shortcode',key:'shortcode',type:'text'},{label:'Enable Registration',key:'enable_registration',type:'select',options:['true','false']},{label:'Registration Fee',key:'registration_fee',type:'number'},{label:'Batch With Same Subject',key:'batch_with_same_subject',type:'select',options:['true','false']},{label:'Pg Account',key:'pg_account',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="academic/Course" addLabel="Add Course" />,
  batch:            () => <TableView title="Batch" icon={Users} iconColor="text-teal-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Course',key:'course',type:'text'},{label:'Max Strength',key:'max_strength',type:'number'},{label:'Roll Number Prefix',key:'roll_number_prefix',type:'text'},{label:'Pg Account',key:'pg_account',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="academic/Batch" addLabel="Add Batch" />,
  subject:          () => <TableView title="Subject" icon={AlignLeft} iconColor="text-amber-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Alias',key:'alias',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Shortcode',key:'shortcode',type:'text'},{label:'Type',key:'type',type:'text'},{label:'Position',key:'position',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="academic/Subject" addLabel="Add Subject" />,
  'book-list':      () => <TableView title="Book List" icon={BookOpen} iconColor="text-blue-400" columns={[{label:'Title',key:'title',type:'text'},{label:'Author',key:'author',type:'text'},{label:'Publisher',key:'publisher',type:'text'},{label:'Language',key:'language',type:'text'},{label:'Topic',key:'topic',type:'text'},{label:'Category',key:'category',type:'text'},{label:'Sub Title',key:'sub_title',type:'text'},{label:'Subject',key:'subject',type:'text'},{label:'Year Published',key:'year_published',type:'text'},{label:'Volume',key:'volume',type:'text'},{label:'Isbn Number',key:'isbn_number',type:'text'},{label:'Call Number',key:'call_number',type:'text'},{label:'Edition',key:'edition',type:'text'},{label:'Type',key:'type',type:'text'},{label:'Page',key:'page',type:'number'},{label:'Price',key:'price',type:'number'},{label:'Summary',key:'summary',type:'text'}]} resourceEndpoint="library/Book" addLabel="Add Book" />,
  'subject-incharge': () => <TableView title="Subject Incharge" icon={UserCheck} iconColor="text-violet-400" columns={[{label:'Batch',key:'batch',type:'text'},{label:'Batches',key:'batches',type:'text'},{label:'Subject',key:'subject',type:'text'},{label:'Employee',key:'employee',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'End Date',key:'end_date',type:'date'},{label:'Remarks',key:'remarks',type:'text'}]} resourceEndpoint="academic/SubjectIncharge" addLabel="Assign Incharge" />,
  certificate:      () => <TableView title="Certificate" icon={Award} iconColor="text-green-400" columns={[{label:'Template',key:'template',type:'text'},{label:'Student',key:'student',type:'text'},{label:'Employee',key:'employee',type:'text'},{label:'Name',key:'name',type:'text'},{label:'Date',key:'date',type:'date'},{label:'Is Duplicate',key:'is_duplicate',type:'select',options:['true','false']},{label:'Custom Fields',key:'custom_fields',type:'text'}]} resourceEndpoint="student/Certificate" addLabel="Issue Certificate" />,
  'id-card':        () => <TableView title="ID Card" icon={CreditCard} iconColor="text-yellow-400" columns={[{label:'Batch',key:'batch',type:'text'},{label:'Total Students',key:'totalStudents',type:'text'},{label:'Printed',key:'printed',type:'text'},{label:'Pending',key:'pending',type:'text'},{label:'Action',key:'action',type:'text'}]} resourceEndpoint="student/IdCard" addLabel="Print Cards" />,
  'class-timing':   () => <TableView title="Class Timing" icon={Clock} iconColor="text-sky-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Description',key:'description',type:'text'},{label:'Sessions',key:'sessions',type:'text'}]} resourceEndpoint="academic/ClassTiming" addLabel="Add Timing" />,
  timetable:        () => <TableView title="Timetable" icon={GraduationCap} iconColor="text-teal-400" columns={[{label:'Batch',key:'batch',type:'text'},{label:'Effective Date',key:'effective_date',type:'date'},{label:'Room',key:'room',type:'text'},{label:'Records',key:'records',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="academic/Timetable" addLabel="Create Timetable" />,
};

export default function AcademicDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Academic"
      moduleDesc="Explore and manage all sub-modules under the Academic category."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
