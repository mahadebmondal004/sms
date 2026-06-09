import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  HelpCircle, Users, Lock, AlertTriangle, Phone, Mail, HelpCircle as QueryIcon
} from 'lucide-react';
import InteractiveTable from './InteractiveTable';

const subModules = [
  { id: 'enquiry',       label: 'Enquiry',       icon: HelpCircle,  desc: 'Manage prospective student enquiries and follow-up pipelines.' },
  { id: 'visitor-log',  label: 'Visitor Log',    icon: Users,       desc: 'Log and track all visitors entering the campus premises.' },
  { id: 'gate-pass',    label: 'Gate Pass',      icon: Lock,        desc: 'Issue and manage student/staff gate passes securely.' },
  { id: 'complaint',    label: 'Complaint',      icon: AlertTriangle, desc: 'Record and resolve infrastructure and student complaints.' },
  { id: 'call-log',     label: 'Call Log',       icon: Phone,       desc: 'Maintain records of all incoming and outgoing phone calls.' },
  { id: 'correspondence', label: 'Correspondence', icon: Mail,      desc: 'Manage official letters, memos, and school correspondence.' },
  { id: 'query',        label: 'Query',          icon: QueryIcon,   desc: 'Handle parent and student queries with resolution tracking.' },
];

// ── Sub-module detail views ──────────────────────────────────────────────────

function EnquiryView() {
  return (
    <InteractiveTable
      title="Enquiry Pipeline"
      icon={HelpCircle}
      iconColor="text-blue-400"
      columns={['ID', 'Name', 'Interested For', 'Source', 'Stage', 'Status']}
      resourceEndpoint="reception/Enquiry"
      addLabel="New Enquiry"
    />
  );
}

function VisitorLogView() {
  return (
    <InteractiveTable
      title="Visitor Registry"
      icon={Users}
      iconColor="text-violet-400"
      columns={['ID', 'Visitor Name', 'Purpose', 'Host', 'In', 'Out', 'Status']}
      resourceEndpoint="reception/Visitor"
      addLabel="Log Visitor"
    />
  );
}

function GatePassView() {
  return (
    <InteractiveTable
      title="Gate Pass Registry"
      icon={Lock}
      iconColor="text-green-400"
      columns={['Pass ID', 'Student', 'Grade', 'Reason', 'Issued', 'Valid Till', 'Status']}
      resourceEndpoint="reception/Dispatch"
      addLabel="Issue Pass"
    />
  );
}

function ComplaintView() {
  return (
    <InteractiveTable
      title="Complaint Action Tracker"
      icon={AlertTriangle}
      iconColor="text-orange-400"
      columns={['Incident Code', 'Subject', 'Severity', 'Task Force', 'Status']}
      resourceEndpoint="reception/Complaint"
      addLabel="Log Incident"
    />
  );
}

function CallLogView() {
  return (
    <InteractiveTable
      title="Call Log Register"
      icon={Phone}
      iconColor="text-yellow-400"
      columns={['Call ID', 'From', 'To', 'Purpose', 'Duration', 'Type', 'Status']}
      resourceEndpoint="reception/CallLog"
      addLabel="Log Call"
    />
  );
}

function CorrespondenceView() {
  return (
    <InteractiveTable
      title="Correspondence Manager"
      icon={Mail}
      iconColor="text-sky-400"
      columns={['Ref ID', 'Title', 'From', 'To', 'Date', 'Type', 'Status']}
      resourceEndpoint="reception/Receive"
      addLabel="New Letter"
    />
  );
}

function QueryView() {
  return (
    <InteractiveTable
      title="Query Desk"
      icon={QueryIcon}
      iconColor="text-teal-400"
      columns={['Query ID', 'From', 'Subject', 'Date', 'Status']}
      resourceEndpoint="reception/Query"
      addLabel="New Query"
    />
  );
}

// ── Main Component ──────────────────────────────────────────────────────────

export default function ReceptionDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);

  const renderSubModule = () => {
    switch (activeSubModule) {
      case 'enquiry':      return <EnquiryView />;
      case 'visitor-log':  return <VisitorLogView />;
      case 'gate-pass':    return <GatePassView />;
      case 'complaint':    return <ComplaintView />;
      case 'call-log':     return <CallLogView />;
      case 'correspondence': return <CorrespondenceView />;
      case 'query':        return <QueryView />;
      default:             return null;
    }
  };

  return (
    <ModuleHub
      moduleName="Reception"
      moduleDesc="Explore and manage all sub-modules under the Reception category."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {renderSubModule()}
    </ModuleHub>
  );
}
