import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Monitor, FileText, BookOpen, AlignLeft, Download, Edit3, BarChart2, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'online-classes',     label: 'Online Classes',       icon: Monitor,    desc: 'Schedule and manage online/virtual class sessions.' },
  { id: 'assignments',        label: 'Assignments',          icon: FileText,   desc: 'Create and evaluate student assignments.' },
  { id: 'lesson-plans',       label: 'Lesson Plans',         icon: BookOpen,   desc: 'Create and publish subject-wise lesson plans.' },
  { id: 'syllabuses',         label: 'Syllabuses',           icon: AlignLeft,  desc: 'Manage course syllabus and chapter coverage.' },
  { id: 'learning-materials', label: 'Learning Materials',   icon: Download,   desc: 'Upload notes, PDFs, and study materials.' },
  { id: 'diaries',            label: 'Student Diary',        icon: Edit3,      desc: 'Manage daily homework and student diary entries.' },
  { id: 'downloads',          label: 'Downloads',            icon: Download,   desc: 'Manage downloadable resources for students.' },
  { id: 'report-assignments', label: 'Assignment Report',    icon: BarChart2,  desc: 'View date-wise assignment submission reports.' },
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

const subModuleViews = {
  'online-classes': () => <TableView title="Online Classes" icon={Monitor} iconColor="text-blue-400"
    columns={['Class ID','Title', {label: 'Subject', type: 'select', options: ['Math', 'Science', 'English']}, {label: 'Batch', type: 'select', options: ['10-A', '10-B', '11-Sci']}, {label: 'Scheduled At', type: 'date'}, {label: 'Platform', type: 'select', options: ['Google Meet', 'Zoom', 'Teams']}, {label: 'Status', type: 'select', options: ['Scheduled', 'Live Now', 'Completed']}]}
    resourceEndpoint="academic/OnlineClass"
    addLabel="Schedule Class" />,

  'assignments': () => <TableView title="Assignments" icon={FileText} iconColor="text-violet-400"
    columns={['Assign ID','Title', {label: 'Subject', type: 'select', options: ['Math', 'Science', 'English']}, {label: 'Batch', type: 'select', options: ['10-A', '10-B', '11-Sci']}, {label: 'Due Date', type: 'date'}, 'Submitted', 'Graded']}
    resourceEndpoint="academic/Assignment"
    addLabel="Create Assignment" />,

  'study-materials': () => <TableView title="Study Materials" icon={Folder} iconColor="text-yellow-400"
    columns={['Material ID','Title', {label: 'Subject', type: 'select', options: ['Math', 'Science', 'English']}, {label: 'Type', type: 'select', options: ['PDF', 'Word', 'PPT', 'Video']}, 'Size', 'Uploaded By']}
    resourceEndpoint="academic/StudyMaterial"
    addLabel="Upload Material" />,

  'syllabus': () => <TableView title="Syllabus Definitions" icon={AlignLeft} iconColor="text-orange-400"
    columns={['Syllabus ID', {label: 'Course / Grade', type: 'select', options: ['Grade 9', 'Grade 10', 'Grade 11']}, {label: 'Subject', type: 'select', options: ['Math', 'Science', 'English']}, {label: 'Term', type: 'select', options: ['Term 1', 'Term 2', 'Annual']}, 'Units Covered', {label: 'Status', type: 'select', options: ['Draft', 'Published']}]}
    resourceEndpoint="academic/ClassSyllabus"
    addLabel="Define Syllabus" />,

  'media-library': () => <TableView title="Media & Video Library" icon={Video} iconColor="text-teal-400"
    columns={['Video ID','Title', {label: 'Subject', type: 'select', options: ['Math', 'Science', 'English']}, 'Duration', {label: 'Views', type: 'number'}, {label: 'Status', type: 'select', options: ['Draft', 'Published']}]}
    resourceEndpoint="academic/MediaLibrary"
    addLabel="Upload Media" />,

  'lesson-plans': () => <TableView title="Lesson Plans" icon={BookOpen} iconColor="text-green-400"
    columns={['Plan ID','Topic', {label: 'Subject', type: 'select', options: ['Math', 'Science', 'English']}, 'Teacher', {label: 'Batch', type: 'select', options: ['10-A', '10-B', '11-Sci']}, {label: 'Date', type: 'date'}, {label: 'Status', type: 'select', options: ['Draft', 'Published']}]}
    resourceEndpoint="academic/LessonPlan"
    addLabel="Add Lesson Plan" />,

  'diaries': () => <TableView title="Student Diary" icon={Edit3} iconColor="text-sky-400"
    columns={['Date','Subject','Homework / Task','Batch','Set By','Verified']}
    resourceEndpoint="academic/StudentDiary"
    addLabel="Add Diary Entry" />,

  'downloads': () => <TableView title="Downloads" icon={Download} iconColor="text-teal-400"
    columns={['Download ID','Title','File Type','Target Audience','Uploaded On','Downloads']}
    resourceEndpoint="academic/Download"
    addLabel="Upload Download" />,

  'report-assignments': () => <TableView title="Assignment Submission Report" icon={BarChart2} iconColor="text-amber-400"
    columns={['Date','Subject','Assignment','Batch','Total','Submitted','Pending']}
    resourceEndpoint="academic/ReportAssignment" />,
};

export default function ResourceDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Resource"
      moduleDesc="Manage online classes, assignments, lesson plans, syllabuses, and learning materials."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
