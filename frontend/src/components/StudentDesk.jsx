import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Users, UserPlus, Camera, Heart, DollarSign, Briefcase, TrendingUp,
  Edit3, Settings, Clock, FileText, Award, BookOpen, CreditCard, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'registration',    label: 'Registration',       icon: UserPlus,    desc: 'Manage new student registration forms and documents.' },
  { id: 'student-list',    label: 'Student List',       icon: Users,       desc: 'View and manage all enrolled students.' },
  { id: 'roll-number',     label: 'Roll Number',        icon: FileText,    desc: 'Assign and manage roll numbers for each batch.' },
  { id: 'photo',           label: 'Photo',              icon: Camera,      desc: 'Upload and manage student photographs.' },
  { id: 'health-record',   label: 'Health Record',      icon: Heart,       desc: 'Maintain student medical and health records.' },
  { id: 'fee-allocation',  label: 'Fee Allocation',     icon: DollarSign,  desc: 'Allocate fee structures to student batches.' },
  { id: 'service-allocation', label: 'Service Allocation', icon: Settings, desc: 'Allocate transport, hostel and other services.' },
  { id: 'promotion',       label: 'Promotion',          icon: TrendingUp,  desc: 'Promote students to next grade/batch.' },
  { id: 'edit-requests',   label: 'Edit Requests',      icon: Edit3,       desc: 'Review and approve student profile edit requests.' },
  { id: 'service-requests', label: 'Service Requests',  icon: Briefcase,   desc: 'Handle student service change requests.' },
  { id: 'leave-requests',  label: 'Leave Requests',     icon: Clock,       desc: 'Manage student leave applications.' },
  { id: 'transfer',        label: 'Transfer',           icon: Award,       desc: 'Process student branch/school transfer requests.' },
  { id: 'attendance',      label: 'Attendance',         icon: BookOpen,    desc: 'Mark and view student attendance records.' },
  { id: 'documents',       label: 'Documents',          icon: FileText,    desc: 'Upload and manage student documents.' },
  { id: 'accounts',        label: 'Accounts',           icon: CreditCard,  desc: 'Manage student bank account details.' },
  { id: 'qualifications',  label: 'Qualifications',     icon: Award,       desc: 'Record student academic qualifications.' },
  { id: 'timesheet',       label: 'Timesheet',          icon: Clock,       desc: 'Log and track student daily activity and internship hours.' },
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

// We will define subModuleViews inside StudentDesk now

export default function StudentDesk({
  selectedBranch, customFields,
  setActiveTab,
  busRoutes = [], hostelRooms = [], feeCategories = [], academicBatches = []
}) {
  const subModuleViews = {
    'registration':      () => <TableView title="Registration" icon={UserPlus} iconColor="text-blue-400" columns={[{label:'Period',key:'period',type:'text'},{label:'Course',key:'course',type:'text'},{label:'Enrollment Type',key:'enrollment_type',type:'text'},{label:'Date',key:'date',type:'date'},{label:'Code Number',key:'code_number',type:'text'},{label:'First Name',key:'first_name',type:'text'},{label:'Middle Name',key:'middle_name',type:'text'},{label:'Third Name',key:'third_name',type:'text'},{label:'Last Name',key:'last_name',type:'text'},{label:'Gender',key:'gender',type:'text'},{label:'Birth Date',key:'birth_date',type:'date'},{label:'Contact Number',key:'contact_number',type:'text'}]} resourceEndpoint="student/Registration" addLabel="New Registration" />,
    'student-list':      () => <TableView title="Student List" icon={Users} iconColor="text-violet-400" columns={[{label:'Admission No',key:'admissionNumber',type:'text'},{label:'First Name',key:'firstName',type:'text'},{label:'Batch ID',type:'text',key:'batchId'},{label:'Guardian',key:'guardian',type:'text'},{label:'Status',type:'select',options:['active','provisional','inactive'],key:'status'}]} resourceEndpoint="core/Student" addLabel="Add Student" />,
    'roll-number':       () => <TableView title="Roll Number" icon={FileText} iconColor="text-green-400" columns={[{label:'Students',key:'students',type:'text'}]} resourceEndpoint="student/RollNumber" addLabel="Generate Roll Nos" />,
    'photo':             () => <TableView title="Student Photos" icon={Camera} iconColor="text-orange-400" columns={['ID', 'Student Name', { label: 'Batch', type: 'select', options: academicBatches }, { label: 'Photo Status', type: 'select', options: ['Uploaded', 'Missing'] }, { label: 'Last Updated', type: 'date' }]} resourceEndpoint="student/StudentPhoto" addLabel="Upload Photos" />,
    'health-record':     () => <TableView title="Health Records" icon={Heart} iconColor="text-yellow-400" columns={[{label:'Students',key:'students',type:'text'}]} resourceEndpoint="health/HealthRecord" addLabel="Add Record" />,
    'fee-allocation':    () => <TableView title="Fee Allocation" icon={DollarSign} iconColor="text-sky-400" columns={[{label:'Students',key:'students',type:'text'},{label:'Fee Concession',key:'fee_concession',type:'text'},{label:'Fee Concession Type',key:'fee_concession_type',type:'text'},{label:'Transport Circle',key:'transport_circle',type:'text'},{label:'Direction',key:'direction',type:'text'},{label:'Student Type',key:'student_type',type:'text'}]} resourceEndpoint="finance/FeeAllocation" addLabel="Allocate Fee" />,
    'service-allocation':() => <TableView title="Service Allocation" icon={Settings} iconColor="text-teal-400" columns={[{label:'Students',key:'students',type:'text'},{label:'Type',key:'type',type:'text'},{label:'Request Type',key:'request_type',type:'text'},{label:'Transport Stoppage',key:'transport_stoppage',type:'text'}]} resourceEndpoint="student/ServiceAllocation" addLabel="Allocate Service" />,
    'promotion':         () => <TableView title="Promotion" icon={TrendingUp} iconColor="text-amber-400" columns={[{label:'Students',key:'students',type:'text'},{label:'Date',key:'date',type:'date'},{label:'Batch',key:'batch',type:'text'},{label:'Period',key:'period',type:'text'}]} resourceEndpoint="student/Promotion" addLabel="Promote Students" />,
    'edit-requests':     () => <TableView title="Edit Requests" icon={Edit3} iconColor="text-blue-400" columns={[{label:'Request ID',key:'requestId',type:'text'},{label:'Student',key:'studentName',type:'text'},{label:'Field Changed',key:'fieldChanged',type:'text'},{label:'Requested On',type:'date',key:'requestedOn'},{label:'Status',type:'select',options:['Pending','Approved','Rejected'],key:'status'}]} resourceEndpoint="student/EditRequest" />,
    'service-requests':  () => <TableView title="Service Requests" icon={Briefcase} iconColor="text-violet-400" columns={[{label:'Student',key:'student',type:'text'},{label:'Date',key:'date',type:'date'},{label:'Type',key:'type',type:'text'},{label:'Request Type',key:'request_type',type:'text'},{label:'Transport Stoppage',key:'transport_stoppage',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="helpdesk/ServiceRequest" addLabel="New Request" />,
    'leave-requests':    () => <TableView title="Leave Requests" icon={Clock} iconColor="text-green-400" columns={[{label:'Student',key:'student',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'End Date',key:'end_date',type:'date'},{label:'Category',key:'category',type:'text'},{label:'Reason',key:'reason',type:'text'}]} resourceEndpoint="hr/LeaveRequest" addLabel="Apply Leave" />,
    'transfer':          () => <TableView title="Transfer" icon={Award} iconColor="text-orange-400" columns={[{label:'Student',key:'student',type:'text'},{label:'Date',key:'date',type:'date'},{label:'Reason',key:'reason',type:'text'},{label:'Remarks',key:'remarks',type:'text'}]} resourceEndpoint="student/Transfer" addLabel="Issue TC" />,
    'attendance':        () => <TableView title="Attendance" icon={BookOpen} iconColor="text-yellow-400" columns={[{label:'Method',key:'method',type:'text'}]} resourceEndpoint="academic/Attendance" addLabel="Mark Attendance" />,
    'documents':         () => <TableView title="Documents" icon={FileText} iconColor="text-sky-400" columns={[{label:'Vehicle',key:'vehicle',type:'text'},{label:'Type',key:'type',type:'text'},{label:'Title',key:'title',type:'text'},{label:'Number',key:'number',type:'text'},{label:'Description',key:'description',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'Issue Date',key:'issue_date',type:'date'},{label:'End Date',key:'end_date',type:'date'}]} resourceEndpoint="system/Document" addLabel="Upload Document" />,
    'accounts':          () => <TableView title="Accounts" icon={CreditCard} iconColor="text-teal-400" columns={[{label:'Account ID',key:'accountId',type:'text'},{label:'Student',key:'studentName',type:'text'},{label:'Bank Name',key:'bankName',type:'text'},{label:'Account No',key:'accountNo',type:'text'},{label:'IFSC',key:'ifsc',type:'text'}]} resourceEndpoint="finance/StudentAccount" addLabel="Add Account" />,
    'qualifications':    () => <TableView title="Qualifications" icon={Award} iconColor="text-amber-400" columns={[{label:'Level',key:'level',type:'text'},{label:'Course',key:'course',type:'text'},{label:'Session',key:'session',type:'text'},{label:'Institute',key:'institute',type:'text'},{label:'Institute Address',key:'institute_address',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'End Date',key:'end_date',type:'date'},{label:'Affiliated To',key:'affiliated_to',type:'text'},{label:'Result',key:'result',type:'text'},{label:'Total Marks',key:'total_marks',type:'number'},{label:'Obtained Marks',key:'obtained_marks',type:'number'},{label:'Failed Subjects',key:'failed_subjects',type:'text'}]} resourceEndpoint="student/Qualification" addLabel="Add Qualification" />,
    'timesheet':         () => <TableView title="Timesheets" icon={Clock} iconColor="text-blue-400" columns={[{label:'Student',key:'student',type:'text'},{label:'Date',key:'date',type:'date'},{label:'In At',key:'in_at',type:'text'},{label:'Out At',key:'out_at',type:'text'},{label:'Remarks',key:'remarks',type:'text'}]} resourceEndpoint="utility/Timesheet" addLabel="Log Activity" />,
  };
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Student"
      moduleDesc="Explore and manage all sub-modules under the Student category."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
