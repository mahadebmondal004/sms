import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  UserPlus, FileText, CheckCircle, Clock, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'job-openings',   label: 'Job Openings',        icon: UserPlus,    desc: 'Post new career opportunities and staff vacancies.' },
  { id: 'applicants',     label: 'Applicant Profiles',  icon: FileText,    desc: 'Review resumes, experience, and candidate applications.' },
  { id: 'interviews',     label: 'Interview Schedules',  icon: Clock,       desc: 'Schedule screening calls, tests, and panel interviews.' },
  { id: 'shortlist',      label: 'Shortlisted Board',   icon: CheckCircle, desc: 'Manage finalized selections and offer approvals.' },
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
  'job-openings':   () => <TableView title="Job Openings" icon={UserPlus} iconColor="text-blue-400" columns={['Title', {label: 'Department', type: 'select', options: ['Academics', 'Administration', 'Finance', 'Logistics', 'Hostel', 'IT Support']}, {label: 'Designation', type: 'select', options: ['Teacher', 'Principal', 'Clerk', 'Accountant', 'Driver', 'Warden']}, {label: 'Vacancies', type: 'number'}, {label: 'Status', type: 'select', options: ['Open', 'Closed', 'On Hold']}]} resourceEndpoint="recruitment/JobOpening" addLabel="Add Vacancy" />,
  'applicants':     () => <TableView title="Applicant Profiles" icon={FileText} iconColor="text-violet-400" columns={['First Name','Last Name','Email', {label: 'Experience', type: 'number'}, {label: 'Status', type: 'select', options: ['New', 'Reviewed', 'Shortlisted', 'Rejected']}]} resourceEndpoint="recruitment/Applicant" addLabel="New Applicant" />,
  'interviews':     () => <TableView title="Interview Schedules" icon={Clock} iconColor="text-green-400" columns={['Code','Candidate Name','Round Name', {label: 'Scheduled At', type: 'date'}, {label: 'Interviewer', type: 'select', options: ['HR Manager', 'Principal', 'HOD Science', 'HOD Math', 'Admin Head']}]} resourceEndpoint="recruitment/Interview" addLabel="Schedule Interview" />,
  'shortlist':      () => <TableView title="Shortlisted Board" icon={CheckCircle} iconColor="text-yellow-400" columns={['ID','Candidate Name','Designation Role', {label: 'Offer Status', type: 'select', options: ['Pending Approval', 'Offer Issued', 'Offer Accepted', 'Offer Declined']}, {label: 'Joining Date', type: 'date'}]} resourceEndpoint="recruitment/Shortlist" addLabel="Approve Offer" />,
};

export default function RecruitmentDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Recruitment"
      moduleDesc="Post vacancies openings, review candidate resumes, and coordinate panel interview workflows."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
