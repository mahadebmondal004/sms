import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Star, Layers, Calendar, FileText, Grid, BarChart2,
  Monitor, CheckSquare, Award, BookOpen, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'exams',           label: 'Exam',               icon: FileText,    desc: 'Create and manage exam configurations.' },
  { id: 'grades',          label: 'Grades',             icon: Star,        desc: 'Configure grading scales and grade systems.' },
  { id: 'assessments',     label: 'Assessments',        icon: Layers,      desc: 'Manage internal assessments and evaluation.' },
  { id: 'terms',           label: 'Terms',              icon: Calendar,    desc: 'Set exam terms and evaluation periods.' },
  { id: 'schedules',       label: 'Schedules',          icon: Grid,        desc: 'Create and publish exam schedules.' },
  { id: 'online-exams',    label: 'Online Exam',        icon: Monitor,     desc: 'Conduct and manage online examinations.' },
  { id: 'marks',           label: 'Mark Entry',         icon: CheckSquare, desc: 'Enter and manage student marks.' },
  { id: 'admit-card',      label: 'Admit Card',         icon: Award,       desc: 'Generate and print exam admit cards.' },
  { id: 'marksheet',       label: 'Marksheet',          icon: BookOpen,    desc: 'Generate and print result marksheets.' },
  { id: 'observations',    label: 'Observations',       icon: BarChart2,   desc: 'Record observation-based assessments.' },
  { id: 'competencies',    label: 'Competencies',       icon: Star,        desc: 'Manage skill and competency evaluations.' },
  { id: 'report-summary',  label: 'Exam Summary Report',icon: BarChart2,   desc: 'View comprehensive exam performance reports.' },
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
  'exams':          () => <TableView title="Exams" icon={FileText} iconColor="text-blue-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Display Name',key:'display_name',type:'text'},{label:'Term',key:'term',type:'text'},{label:'Weightage',key:'weightage',type:'number'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="exam/Exam" addLabel="Create Exam" />,
  'grades':         () => <TableView title="Grades" icon={Star} iconColor="text-violet-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Records',key:'records',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="exam/Grade" addLabel="Add Grade" />,
  'assessments':    () => <TableView title="Assessments" icon={Layers} iconColor="text-green-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Records',key:'records',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="exam/Assessment" addLabel="Add Assessment" />,
  'terms':          () => <TableView title="Exam Terms" icon={Calendar} iconColor="text-orange-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Division',key:'division',type:'text'},{label:'Display Name',key:'display_name',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="exam/Term" addLabel="Add Term" />,
  'schedules':      () => <TableView title="Exam Schedules" icon={Grid} iconColor="text-yellow-400" columns={[{label:'Exam',key:'exam',type:'text'},{label:'Batch',key:'batch',type:'text'},{label:'Is Reassessment',key:'is_reassessment',type:'select',options:['true','false']},{label:'Grade',key:'grade',type:'text'},{label:'Assessment',key:'assessment',type:'text'},{label:'Observation',key:'observation',type:'text'},{label:'Competency',key:'competency',type:'text'},{label:'Last Exam Date',key:'last_exam_date',type:'date'},{label:'Records',key:'records',type:'text'},{label:'Additional Subjects',key:'additional_subjects',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="exam/Schedule" addLabel="Create Schedule" />,
  'online-exams':   () => <TableView title="Online Exams" icon={Monitor} iconColor="text-sky-400" columns={[{label:'Title',key:'title',type:'text'},{label:'Type',key:'type',type:'text'},{label:'Date',key:'date',type:'date'},{label:'Start Time',key:'start_time',type:'text'},{label:'End Date',key:'end_date',type:'date'},{label:'End Time',key:'end_time',type:'text'},{label:'Batches',key:'batches',type:'text'},{label:'Subject',key:'subject',type:'text'},{label:'Pass Percentage',key:'pass_percentage',type:'text'},{label:'Has Negative Marking',key:'has_negative_marking',type:'text'},{label:'Negative Mark Percent Per Question',key:'negative_mark_percent_per_question',type:'text'},{label:'Instructions',key:'instructions',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="exam/OnlineExam" addLabel="Create Online Exam" />,
  'marks':          () => <TableView title="Mark Entry" icon={CheckSquare} iconColor="text-teal-400" columns={[{label: 'Schedule', type: 'select', options: ['Term 1 Exam', 'Term 2 Exam', 'Pre-Board']}, {label: 'Subject', type: 'select', options: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English']}, {label: 'Batch', type: 'select', options: ['10-A', '10-B', '11-Sci', '12-Sci']}, 'Entered By', 'Entries', {label: 'Status', type: 'select', options: ['Pending', 'In Progress', 'Completed']}]} resourceEndpoint="exam/MarkEntry" addLabel="Enter Marks" />,
  'admit-card':     () => <TableView title="Admit Cards" icon={Award} iconColor="text-amber-400" columns={[{label: 'Schedule', type: 'select', options: ['Term 1', 'Term 2', 'Pre-Board']}, {label: 'Batch', type: 'select', options: ['10-A', '10-B', '11-Sci', '12-Sci']}, {label: 'Total Students', type: 'number'}, {label: 'Generated', type: 'number'}, {label: 'Printed', type: 'number'}, {label: 'Status', type: 'select', options: ['Not Printed', 'Active', 'Printed']}]} resourceEndpoint="exam/AdmitCard" addLabel="Generate Cards" />,
  'marksheet':      () => <TableView title="Marksheets" icon={BookOpen} iconColor="text-blue-400" columns={[{label: 'Schedule', type: 'select', options: ['Term 1', 'Term 2', 'Annual']}, {label: 'Batch', type: 'select', options: ['10-A', '10-B', '11-Sci', '12-Sci']}, {label: 'Total Students', type: 'number'}, {label: 'Processed', type: 'number'}, {label: 'Pass', type: 'number'}, {label: 'Fail', type: 'number'}]} resourceEndpoint="exam/Marksheet" addLabel="Generate Marksheet" />,
  'observations':   () => <TableView title="Observations" icon={BarChart2} iconColor="text-violet-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Grade',key:'grade',type:'text'},{label:'Records',key:'records',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="exam/Observation" addLabel="Add Observation" />,
  'competencies':   () => <TableView title="Competencies" icon={Star} iconColor="text-green-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Grade',key:'grade',type:'text'},{label:'Domains',key:'domains',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="exam/Competency" addLabel="Add Competency" />,
  'report-summary': () => <TableView title="Exam Summary Report" icon={BarChart2} iconColor="text-orange-400" columns={[{label:'Exam',key:'exam',type:'text'},{label:'Batch',key:'batch',type:'text'},{label:'Appeared',key:'appeared',type:'text'},{label:'Pass',key:'pass',type:'text'},{label:'Fail',key:'fail',type:'text'},{label:'Pass%',key:'passPercent',type:'text'},{label:'Class Avg',key:'classAvg',type:'text'}]} resourceEndpoint="exam/ReportSummary" />,
};

export default function ExamDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Exam"
      moduleDesc="Explore and manage all sub-modules under the Exam category."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
