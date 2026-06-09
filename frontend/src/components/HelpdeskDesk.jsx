import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  HelpCircle, Ticket, Clock, AlertTriangle, CheckCircle, User
} from 'lucide-react';
import InteractiveTable from './InteractiveTable';

const subModules = [
  { id: 'tickets', label: 'Support Tickets',  icon: Ticket,     desc: 'Manage and resolve support tickets from staff and students.' },
  { id: 'faqs',    label: 'FAQ Manager',       icon: HelpCircle, desc: 'Create and manage frequently asked questions.' },
];

function TicketView() {
  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Open', value: '12', icon: AlertTriangle, color: 'text-rose-400', bg: 'rgba(220,38,38,0.08)' },
          { label: 'In Progress', value: '5', icon: Clock, color: 'text-amber-400', bg: 'rgba(217,119,6,0.08)' },
          { label: 'Resolved Today', value: '8', icon: CheckCircle, color: 'text-emerald-400', bg: 'rgba(5,150,105,0.08)' },
          { label: 'Assigned to Me', value: '3', icon: User, color: 'text-blue-400', bg: 'rgba(37,99,235,0.08)' },
        ].map(stat => (
          <div key={stat.label} className="glass-panel p-5 flex items-center gap-4" style={{ background: `linear-gradient(135deg, rgba(15,23,42,0.8), ${stat.bg})` }}>
            <stat.icon className={`w-8 h-8 ${stat.color}`} />
            <div>
              <p className={`text-2xl font-extrabold ${stat.color}`}>{stat.value}</p>
              <p className="text-[11px] text-slate-400 font-semibold">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <InteractiveTable
        title="Support Tickets"
        icon={Ticket}
        iconColor="text-blue-400"
        columns={['Ticket ID', 'Subject', 'Raised By', {label: 'Category', type: 'select', options: ['Technical', 'Finance', 'Academics', 'Account', 'Library', 'Other']}, {label: 'Priority', type: 'select', options: ['Low', 'Medium', 'High', 'Urgent']}, {label: 'Created', type: 'date'}, {label: 'Status', type: 'select', options: ['Open', 'In Progress', 'Resolved', 'Closed']}]}
        resourceEndpoint="helpdesk/Ticket"
        addLabel="New Ticket"
      />
    </div>
  );
}

function FaqView() {
  return (
    <InteractiveTable
      title="FAQ Manager"
      icon={HelpCircle}
      iconColor="text-violet-400"
      columns={['FAQ ID', 'Question', {label: 'Category', type: 'select', options: ['Technical', 'Finance', 'Academics', 'Account', 'Library', 'Other']}, 'Views', 'Helpful %', {label: 'Status', type: 'select', options: ['Active', 'Inactive', 'Draft']}]}
      resourceEndpoint="helpdesk/Faq"
      addLabel="Add FAQ"
    />
  );
}

export default function HelpdeskDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);

  const renderSubModule = () => {
    switch (activeSubModule) {
      case 'tickets': return <TicketView />;
      case 'faqs':    return <FaqView />;
      default:        return null;
    }
  };

  return (
    <ModuleHub
      moduleName="Helpdesk"
      moduleDesc="Manage support tickets, FAQs, and handle user queries efficiently."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {renderSubModule()}
    </ModuleHub>
  );
}
