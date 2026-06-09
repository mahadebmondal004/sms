import React, { useState } from 'react';
import {
  Building2, Users, UserPlus, DollarSign, Home, BookOpen, LifeBuoy,
  Gauge, UserCheck, GraduationCap, FileSpreadsheet, UserCircle,
  FolderOpen, Bus, Calendar, Package, MessageSquare, CheckCheck,
  ListTodo, Gavel, Image, HeartHandshake, Contact, Utensils,
  Activity, FileDigit, Globe, PenSquare, Newspaper, User,
  Sliders, Wrench, Settings, ChevronRight, ChevronLeft,
  Layers, Bell, LogOut
} from 'lucide-react';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: Gauge },
    ]
  },
  {
    label: 'Academics',
    items: [
      { id: 'reception',    label: 'Reception',    icon: UserCheck },
      { id: 'academic',     label: 'Academic',     icon: GraduationCap },
      { id: 'student',      label: 'Students',     icon: Users },
      { id: 'exam',         label: 'Examinations', icon: FileSpreadsheet },
      { id: 'calendar',     label: 'Calendar',     icon: Calendar },
      { id: 'resource',     label: 'Resources',    icon: FolderOpen },
    ]
  },
  {
    label: 'HR & Operations',
    items: [
      { id: 'employee',     label: 'Employees',    icon: UserCircle },
      { id: 'recruitment',  label: 'Recruitment',  icon: UserPlus },
      { id: 'approval',     label: 'Approvals',    icon: CheckCheck },
      { id: 'task',         label: 'Tasks',        icon: ListTodo },
      { id: 'utility',      label: 'Utilities',    icon: Wrench },
      { id: 'forms',        label: 'Form Builder', icon: FileDigit },
      { id: 'public_forms', label: 'Public Forms', icon: Globe },
    ]
  },
  {
    label: 'Finance & Logistics',
    items: [
      { id: 'finance',      label: 'Finance',      icon: DollarSign },
      { id: 'inventory',    label: 'Inventory',    icon: Package },
      { id: 'transport',    label: 'Transport',    icon: Bus },
      { id: 'mess',         label: 'Mess',         icon: Utensils },
    ]
  },
  {
    label: 'Student Services',
    items: [
      { id: 'hostel',       label: 'Hostel',       icon: Home },
      { id: 'library',      label: 'Library',      icon: BookOpen },
      { id: 'activity',     label: 'Activities',   icon: Activity },
      { id: 'discipline',   label: 'Discipline',   icon: Gavel },
      { id: 'helpdesk',     label: 'Helpdesk',     icon: LifeBuoy },
      { id: 'guardian',     label: 'Guardians',    icon: HeartHandshake },
      { id: 'contact',      label: 'Contacts',     icon: Contact },
    ]
  },
  {
    label: 'Communication',
    items: [
      { id: 'communication', label: 'Messaging',   icon: MessageSquare },
      { id: 'gallery',       label: 'Gallery',     icon: Image },
      { id: 'site',          label: 'Website',     icon: Globe },
      { id: 'blog',          label: 'Blog',        icon: PenSquare },
      { id: 'news',          label: 'News',        icon: Newspaper },
    ]
  },
  {
    label: 'Administration',
    items: [
      { id: 'asset',        label: 'Assets',       icon: Building2 },
      { id: 'form',         label: 'Forms',        icon: FileDigit },
      { id: 'user',         label: 'Users',        icon: User },
      { id: 'customField',  label: 'Custom Fields',icon: Sliders },
      { id: 'utility',      label: 'Utilities',    icon: Wrench },
      { id: 'config',       label: 'Configuration',icon: Settings },
    ]
  }
];

export default function Sidebar({ activeTab, setActiveTab }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`relative flex flex-col h-screen sticky top-0 transition-all duration-300 ease-in-out ${
        collapsed ? 'w-[72px]' : 'w-[240px]'
      }`}
      style={{
        background: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border-subtle)',
        boxShadow: '4px 0 24px rgba(0,0,0,0.2)',
      }}
    >
      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(p => !p)}
        className="absolute -right-3 top-20 z-20 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200"
        style={{
          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
          border: '2px solid var(--bg-sidebar)',
          boxShadow: '0 2px 8px rgba(245,158,11,0.4)',
        }}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed
          ? <ChevronRight className="w-3 h-3 text-white" />
          : <ChevronLeft className="w-3 h-3 text-white" />
        }
      </button>

      {/* Brand Header */}
      <div className={`flex items-center gap-3 px-4 py-5 flex-shrink-0 ${collapsed ? 'justify-center px-0' : ''}`}>
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 glow-amber"
          style={{
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            boxShadow: '0 4px 16px rgba(245,158,11,0.4)',
          }}
        >
          <Layers className="w-4.5 h-4.5 text-white" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <h1
              className="font-extrabold text-sm tracking-tight"
              style={{
                background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              EduCore
            </h1>
            <span className="text-[9px] font-bold tracking-widest uppercase" style={{ color: '#d97706' }}>
              Multi-Branch SaaS
            </span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 pb-2" style={{ scrollbarWidth: 'none' }}>
        {NAV_GROUPS.map((group, gi) => (
          <div key={gi} className="mb-1">
            {/* Group Label */}
            {!collapsed && (
              <p className="nav-group-label">{group.label}</p>
            )}
            {collapsed && gi > 0 && <div className="nav-divider" />}

            {group.items.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  title={collapsed ? item.label : undefined}
                  className={`nav-item w-full text-left mb-0.5 ${isActive ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`}
                  style={collapsed ? { padding: '0.6rem', justifyContent: 'center' } : {}}
                >
                  <Icon
                    className="flex-shrink-0 transition-colors"
                    style={{
                      width: '0.9rem',
                      height: '0.9rem',
                      color: isActive ? '#fbbf24' : 'inherit',
                    }}
                  />
                  {!collapsed && (
                    <span className="truncate text-xs">{item.label}</span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom: User Card */}
      <div
        className={`flex-shrink-0 mx-2 mb-3 p-3 rounded-xl transition-all ${collapsed ? 'items-center justify-center' : ''}`}
        style={{
          background: 'rgba(245,158,11,0.08)',
          border: '1px solid rgba(245,158,11,0.15)',
        }}
      >
        {collapsed ? (
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center mx-auto font-bold text-xs"
            style={{
              background: 'linear-gradient(135deg, rgba(245,158,11,0.25), rgba(217,119,6,0.35))',
              border: '1px solid rgba(245,158,11,0.3)',
              color: '#fbbf24',
            }}
          >
            AD
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(245,158,11,0.25), rgba(217,119,6,0.35))',
                border: '1px solid rgba(245,158,11,0.3)',
                color: '#fbbf24',
              }}
            >
              AD
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>Admin Director</p>
              <p className="font-mono text-[9px] truncate" style={{ color: 'var(--text-muted)' }}>tenant_admin</p>
            </div>
            <button
              className="flex-shrink-0 p-1 rounded-lg transition-colors hover:bg-white/5"
              style={{ color: '#475569' }}
              title="Sign out"
            >
              <LogOut className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
