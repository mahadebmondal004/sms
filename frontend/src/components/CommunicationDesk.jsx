import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Megaphone, Mail, MessageSquare, Smartphone, Bell
} from 'lucide-react';
import InteractiveTable from './InteractiveTable';

const subModules = [
  { id: 'announcements',  label: 'Announcements',   icon: Megaphone,     desc: 'Publish campus-wide announcements and pinned notices.' },
  { id: 'emails',         label: 'Email Campaigns',  icon: Mail,          desc: 'Send bulk emails to parents, students, and staff.' },
  { id: 'sms',            label: 'SMS Messages',     icon: MessageSquare, desc: 'Send SMS alerts and reminders via gateway.' },
  { id: 'whatsapp',       label: 'WhatsApp',         icon: Smartphone,    desc: 'Send WhatsApp messages and notifications.' },
  { id: 'push-messages',  label: 'Push Notifications', icon: Bell,        desc: 'Send push notifications to portal app users.' },
];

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
  'announcements': () => <TableView title="Announcements" icon={Megaphone} iconColor="text-blue-400"
    columns={['ID','Title','Target Audience','Published On','Pinned','Status']}
    resourceEndpoint="communication/Announcement"
    addLabel="New Announcement" />,

  'emails': () => <TableView title="Email Campaigns" icon={Mail} iconColor="text-violet-400"
    columns={['ID','Subject','Recipients','Sent On','Delivered','Opened','Status']}
    resourceEndpoint="communication/EmailCampaign"
    addLabel="Compose Email" />,

  'sms': () => <TableView title="SMS Messages" icon={MessageSquare} iconColor="text-green-400"
    columns={['ID','Message Preview','Target','Sent On','Delivered','Failed','Status']}
    resourceEndpoint="communication/SmsMessage"
    addLabel="Send SMS" />,

  'whatsapp': () => <TableView title="WhatsApp Messages" icon={Smartphone} iconColor="text-teal-400"
    columns={['ID','Template','Target','Sent On','Delivered','Read','Status']}
    resourceEndpoint="communication/WhatsappMessage"
    addLabel="Send WhatsApp" />,

  'push-messages': () => <TableView title="Push Notifications" icon={Bell} iconColor="text-amber-400"
    columns={['ID','Title','Body','Target','Sent On','Opened','Status']}
    resourceEndpoint="communication/PushMessage"
    addLabel="Send Push Notification" />,
};

export default function CommunicationDesk() {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Communication"
      moduleDesc="Send announcements, emails, SMS, WhatsApp messages and push notifications."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
