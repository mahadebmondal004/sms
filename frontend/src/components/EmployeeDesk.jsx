import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Building2, Star, Clock, Calendar, DollarSign, FileText,
  UserCheck, AlertTriangle, Award, CreditCard, Edit3, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'employees',       label: 'Employee List',      icon: UserCheck,   desc: 'View and manage all staff and employee profiles.' },
  { id: 'departments',     label: 'Departments',        icon: Building2,   desc: 'Manage HR departments and department heads.' },
  { id: 'designations',    label: 'Designations',       icon: Star,        desc: 'Configure employee designations and roles.' },
  { id: 'leave-types',     label: 'Leave Types',        icon: Calendar,    desc: 'Configure available leave types for staff.' },
  { id: 'leave-allocations', label: 'Leave Allocations', icon: Calendar,  desc: 'Allocate annual leave quotas to employees.' },
  { id: 'leave-requests',  label: 'Leave Requests',     icon: Clock,       desc: 'Manage staff leave applications and approvals.' },
  { id: 'attendance',      label: 'Attendance',         icon: UserCheck,   desc: 'Mark and view employee daily attendance.' },
  { id: 'work-shifts',     label: 'Work Shifts',        icon: Clock,       desc: 'Configure and assign employee work shifts.' },
  { id: 'payroll',         label: 'Payroll',            icon: DollarSign,  desc: 'Process monthly payroll for all employees.' },
  { id: 'salary-structures', label: 'Salary Structures', icon: DollarSign, desc: 'Define salary structures per designation.' },
  { id: 'pay-heads',       label: 'Pay Heads',          icon: CreditCard,  desc: 'Configure salary components and pay heads.' },
  { id: 'documents',       label: 'Documents',          icon: FileText,    desc: 'Upload and verify employee documents.' },
  { id: 'edit-requests',   label: 'Edit Requests',      icon: Edit3,       desc: 'Review employee profile update requests.' },
  { id: 'qualifications',  label: 'Qualifications',     icon: Award,       desc: 'Record employee academic qualifications.' },
  { id: 'experiences',     label: 'Experiences',        icon: AlertTriangle, desc: 'Manage employee work experience records.' },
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
  'employees':        () => <TableView title="Employee List" icon={UserCheck} iconColor="text-blue-400" columns={[{label:'Type',key:'type',type:'text'},{label:'Addition Scope',key:'addition_scope',type:'text'},{label:'Department',key:'department',type:'text'},{label:'Designation',key:'designation',type:'text'},{label:'Joining Date',key:'joining_date',type:'date'},{label:'Code Number',key:'code_number',type:'text'},{label:'First Name',key:'first_name',type:'text'},{label:'Middle Name',key:'middle_name',type:'text'},{label:'Third Name',key:'third_name',type:'text'},{label:'Last Name',key:'last_name',type:'text'},{label:'Gender',key:'gender',type:'text'},{label:'Birth Date',key:'birth_date',type:'date'},{label:'Contact Number',key:'contact_number',type:'text'}]} resourceEndpoint="hr/Employee" addLabel="Add Employee" />,
  'departments':      () => <TableView title="Departments" icon={Building2} iconColor="text-violet-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Alias',key:'alias',type:'text'},{label:'Is Global',key:'is_global',type:'select',options:['true','false']},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="hr/Department" addLabel="Add Department" />,
  'designations':     () => <TableView title="Designations" icon={Star} iconColor="text-green-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Alias',key:'alias',type:'text'},{label:'Parent',key:'parent',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="hr/Designation" addLabel="Add Designation" />,
  'leave-types':      () => <TableView title="Leave Types" icon={Calendar} iconColor="text-orange-400" columns={[{label:'Code',key:'code',type:'text'},{label:'Leave Type',key:'leaveType',type:'text'},{label:'Paid/Unpaid',key:'paidUnpaid',type:'text'},{label:'Annual Quota',key:'annualQuota',type:'text'},{label:'Status',key:'status',type:'text'}]} resourceEndpoint="hr/LeaveType" addLabel="Add Leave Type" />,
  'leave-allocations':() => <TableView title="Leave Allocations" icon={Calendar} iconColor="text-yellow-400" columns={[{label:'Alloc ID',key:'allocId',type:'text'},{label:'Employee',key:'employee',type:'text'},{label:'Leave Type',key:'leaveType',type:'text'},{label:'Allocated',key:'allocated',type:'text'},{label:'Used',key:'used',type:'text'},{label:'Balance',key:'balance',type:'text'}]} resourceEndpoint="hr/LeaveAllocation" addLabel="Allocate Leave" />,
  'leave-requests':   () => <TableView title="Leave Requests" icon={Clock} iconColor="text-sky-400" columns={[{label:'Student',key:'student',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'End Date',key:'end_date',type:'date'},{label:'Category',key:'category',type:'text'},{label:'Reason',key:'reason',type:'text'}]} resourceEndpoint="hr/LeaveRequest" addLabel="Apply Leave" />,
  'attendance':       () => <TableView title="Employee Attendance" icon={UserCheck} iconColor="text-teal-400" columns={[{label:'Date',key:'date',type:'text'},{label:'Department',key:'department',type:'text'},{label:'Present',key:'present',type:'text'},{label:'Absent',key:'absent',type:'text'},{label:'Late',key:'late',type:'text'},{label:'%',key:'percentage',type:'text'}]} resourceEndpoint="hr/EmployeeAttendance" addLabel="Mark Attendance" />,
  'work-shifts':      () => <TableView title="Work Shifts" icon={Clock} iconColor="text-amber-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="hr/WorkShift" addLabel="Add Shift" />,
  'payroll':          () => <TableView title="Payroll" icon={DollarSign} iconColor="text-blue-400" columns={[{label:'Employee',key:'employee',type:'text'},{label:'Start Date',key:'start_date',type:'text'},{label:'End Date',key:'end_date',type:'text'}]} resourceEndpoint="hr/Payroll" addLabel="Process Payroll" />,
  'salary-structures':() => <TableView title="Salary Structures" icon={DollarSign} iconColor="text-violet-400" columns={[{label:'Employee',key:'employee',type:'text'},{label:'Salary Template',key:'salary_template',type:'text'},{label:'Hourly Pay',key:'hourly_pay',type:'number'},{label:'Effective Date',key:'effective_date',type:'date'},{label:'Records',key:'records',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="hr/SalaryStructure" addLabel="Add Structure" />,
  'pay-heads':        () => <TableView title="Pay Heads" icon={CreditCard} iconColor="text-green-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Alias',key:'alias',type:'text'},{label:'Category',key:'category',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="hr/PayHead" addLabel="Add Pay Head" />,
  'documents':        () => <TableView title="Employee Documents" icon={FileText} iconColor="text-orange-400" columns={[{label:'Doc ID',key:'docId',type:'text'},{label:'Employee',key:'employee',type:'text'},{label:'Document Type',key:'documentType',type:'text'},{label:'Uploaded',key:'uploaded',type:'text'},{label:'Verified',key:'verified',type:'text'}]} resourceEndpoint="hr/EmployeeDocument" addLabel="Upload Document" />,
  'edit-requests':    () => <TableView title="Edit Requests" icon={Edit3} iconColor="text-yellow-400" columns={[{label:'Request ID',key:'requestId',type:'text'},{label:'Employee',key:'employee',type:'text'},{label:'Field Changed',key:'fieldChanged',type:'text'},{label:'Requested On',key:'requestedOn',type:'text'},{label:'Status',key:'status',type:'text'}]} resourceEndpoint="hr/EmployeeEditRequest" />,
  'qualifications':   () => <TableView title="Qualifications" icon={Award} iconColor="text-sky-400" columns={[{label:'Level',key:'level',type:'text'},{label:'Course',key:'course',type:'text'},{label:'Session',key:'session',type:'text'},{label:'Institute',key:'institute',type:'text'},{label:'Institute Address',key:'institute_address',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'End Date',key:'end_date',type:'date'},{label:'Affiliated To',key:'affiliated_to',type:'text'},{label:'Result',key:'result',type:'text'},{label:'Total Marks',key:'total_marks',type:'number'},{label:'Obtained Marks',key:'obtained_marks',type:'number'},{label:'Failed Subjects',key:'failed_subjects',type:'text'}]} resourceEndpoint="hr/Qualification" addLabel="Add Qualification" />,
  'experiences':      () => <TableView title="Experiences" icon={AlertTriangle} iconColor="text-teal-400" columns={[{label:'Headline',key:'headline',type:'text'},{label:'Title',key:'title',type:'text'},{label:'Organization Name',key:'organization_name',type:'text'},{label:'Location',key:'location',type:'text'},{label:'Employment Type',key:'employment_type',type:'text'},{label:'Start Date',key:'start_date',type:'date'},{label:'End Date',key:'end_date',type:'date'},{label:'Job Profile',key:'job_profile',type:'text'}]} resourceEndpoint="hr/Experience" addLabel="Add Experience" />,
};

export default function EmployeeDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Employee"
      moduleDesc="Explore and manage all sub-modules under the Employee category."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
