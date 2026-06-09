import React, { useState, useEffect } from 'react';
import { Bell, Gauge, UserCheck, GraduationCap, Users, DollarSign, FileSpreadsheet, UserCircle, FolderOpen, Bus, Calendar, Package, MessageSquare, BookOpen, CheckCheck, ListTodo, LifeBuoy, Gavel, Image, HeartHandshake, Contact, Utensils, Activity, Home, FileDigit, Building2, Globe, PenSquare, Newspaper, UserPlus, User, Sliders, Wrench, Settings, Sun, Moon } from 'lucide-react';
import { fetchApi } from './utils/api';
import Sidebar from './components/Sidebar';
import SaaSAdminConsole from './components/SaaSAdminConsole';
import BranchDashboard from './components/BranchDashboard';
import { useTheme } from './ThemeContext';

// ── New ModuleHub-style desks ──────────────────────────────────────────────
import ReceptionDesk    from './components/ReceptionDesk';
import AcademicDesk     from './components/AcademicDesk';
import StudentDesk      from './components/StudentDesk';
import FinanceDesk      from './components/FinanceDesk';
import ExamDesk         from './components/ExamDesk';
import EmployeeDesk     from './components/EmployeeDesk';
import ResourceDesk     from './components/ResourceDesk';
import TransportDesk    from './components/TransportDesk';
import InventoryDesk    from './components/InventoryDesk';
import LibraryDesk      from './components/LibraryDesk';
import HostelDesk       from './components/HostelDesk';
import HelpdeskDesk     from './components/HelpdeskDesk';
import CommunicationDesk from './components/CommunicationDesk';
import CalendarDesk      from './components/CalendarDesk';
import ApprovalDesk      from './components/ApprovalDesk';
import DisciplineDesk    from './components/DisciplineDesk';
import MessDesk          from './components/MessDesk';
import ActivityDesk      from './components/ActivityDesk';
import AssetDesk         from './components/AssetDesk';
import SiteDesk          from './components/SiteDesk';
import RecruitmentDesk   from './components/RecruitmentDesk';
import UtilityDesk       from './components/UtilityDesk';
import ConfigDesk        from './components/ConfigDesk';
import TaskDesk          from './components/TaskDesk';
import GalleryDesk       from './components/GalleryDesk';
import GuardianDesk      from './components/GuardianDesk';
import ContactDesk       from './components/ContactDesk';
import UserDesk          from './components/UserDesk';
import FormDesk          from './components/FormDesk';
import PublicFormsDesk   from './components/PublicFormsDesk';
import AdmissionDesk     from './components/AdmissionDesk';
import CampusBuzz        from './components/CampusBuzz';
import DayBookLedger     from './components/DayBookLedger';
import { useLocationSync } from './utils/useLocationSync';

export default function App() {
  const [activeTab, setActiveTab] = useLocationSync('dashboard', 0);
  const [selectedBranch, setSelectedBranch] = useState('');
  const [sandboxContext, setSandboxContext] = useState(null);

  useEffect(() => {
    // Fetch sandbox context to get valid Tenant and Branch ObjectIds
      fetchApi('/tenants/sandbox-context')
      .then(data => {
        if (data && data.tenant && data.branches && data.branches.length > 0) {
          setSandboxContext(data);
          localStorage.setItem('tenantId', data.tenant._id);
          const matchingBranch = data.branches[0];
          localStorage.setItem('branchId', matchingBranch._id);
          setSelectedBranch(matchingBranch.name);
          
          if (data.tenant.customFieldsConfig && data.tenant.customFieldsConfig.student) {
            setCustomFields(data.tenant.customFieldsConfig.student);
          }
        }
      })
      .catch(err => console.error("Failed to load sandbox context", err));
  }, []);

  useEffect(() => {
    if (sandboxContext) {
      const matchingBranch = sandboxContext.branches.find(b => b.name === selectedBranch) || sandboxContext.branches[0];
      if (matchingBranch) {
        localStorage.setItem('branchId', matchingBranch._id);
        // Dispatch an event so components know the branch changed
        window.dispatchEvent(new Event('branchChanged'));
      }
    }
  }, [selectedBranch, sandboxContext]);

  // SaaS Tenants Store
  const [tenants, setTenants] = useState([]);

  // Fetch all tenants dynamically
  useEffect(() => {
    fetchApi('/tenants').then(data => {
      if (Array.isArray(data)) setTenants(data);
    }).catch(console.error);
  }, []);

  // Dynamic Custom Fields Config (Tenant level)
  const [customFields, setCustomFields] = useState([]);

  const [newFieldName, setNewFieldName] = useState('');
  const [newFieldType, setNewFieldType] = useState('text');
  const [newFieldRequired, setNewFieldRequired] = useState(false);


  // Shared Data for Dropdowns
  const [courses, setCourses] = useState([]);
  const [academicBatches, setAcademicBatches] = useState([]);
  const [busRoutes, setBusRoutes] = useState([]);
  const [hostelRooms, setHostelRooms] = useState([]);
  const [feeCategories, setFeeCategories] = useState([]);

  // Fetch real relational data for dropdowns to enforce Foreign Key relations
  useEffect(() => {
    if (!localStorage.getItem('tenantId')) return;
    
    // Fetch Courses
    fetchApi('/resource/academic/Course').then(data => {
      if (Array.isArray(data)) setCourses(data.map(c => ({ label: c.name || c.code, value: c._id })));
    }).catch(console.error);

    // Fetch Batches
    fetchApi('/resource/academic/Batch').then(data => {
      if (Array.isArray(data)) setAcademicBatches(data.map(b => ({ label: b.name || b.code, value: b._id })));
    }).catch(console.error);

    // Fetch Routes
    fetchApi('/resource/logistics/TransportRoute').then(data => {
      if (Array.isArray(data)) setBusRoutes(data.map(r => ({ label: r.routeName || r.routeCode, value: r._id })));
    }).catch(console.error);

    // Fetch Hostel Rooms
    fetchApi('/resource/hostel/HostelRoom').then(data => {
      if (Array.isArray(data)) setHostelRooms(data.map(r => ({ label: r.roomNumber || r.roomName, value: r._id })));
    }).catch(console.error);

    // Fetch Fee Heads (Categories)
    fetchApi('/resource/finance/FeeHead').then(data => {
      if (Array.isArray(data)) setFeeCategories(data.map(f => ({ label: f.name || f.code, value: f._id })));
    }).catch(console.error);
  }, []);


  const handleAddCustomField = async (e) => {
    e.preventDefault();
    if (!newFieldName.trim()) return;
    const isDuplicate = customFields.some(field => field.label.toLowerCase() === newFieldName.toLowerCase());
    if (isDuplicate) { alert('Custom field name already exists.'); return; }
    
    const newField = { label: newFieldName, fieldType: newFieldType, required: newFieldRequired };
    const updatedFields = [...customFields, newField];
    
    try {
      await fetchApi('/tenants/custom-fields', {
        method: 'PATCH',
        body: JSON.stringify({ studentConfig: updatedFields })
      });
      setCustomFields(updatedFields);
      setNewFieldName('');
      setNewFieldRequired(false);
    } catch (err) {
      alert('Failed to update custom fields on the backend.');
      console.error(err);
    }
  };


  const tabLabel = {
    dashboard: 'Dashboard', reception: 'Reception', academic: 'Academic',
    student: 'Students', finance: 'Finance', exam: 'Examinations', employee: 'Employees',
    resource: 'Resources', transport: 'Transport', inventory: 'Inventory',
    library: 'Library', hostel: 'Hostel', helpdesk: 'Helpdesk',
    communication: 'Communication', calendar: 'Calendar', approval: 'Approvals',
    task: 'Task Manager', discipline: 'Discipline', gallery: 'Gallery',
    guardian: 'Guardians', contact: 'Contacts', mess: 'Mess & Canteen',
    activity: 'Activities', asset: 'Assets', site: 'Website & Blog',
    blog: 'Blog', news: 'News', recruitment: 'Recruitment',
    user: 'User Management', utility: 'System Utility', config: 'Configuration',
    customField: 'Custom Fields', form: 'Form Builder',
    admission: 'Admissions', daybook: 'Day Book Ledger', buzz: 'Campus Buzz',
  };

  const genericTabs = ['task','gallery','guardian','contact','user'];
  const saasAdminTabs = ['customField', 'form'];

  const activeIcon = {
    dashboard: Gauge, reception: UserCheck, academic: GraduationCap,
    student: Users, finance: DollarSign, exam: FileSpreadsheet, employee: UserCircle,
    resource: FolderOpen, transport: Bus, calendar: Calendar, inventory: Package,
    communication: MessageSquare, library: BookOpen, approval: CheckCheck,
    task: ListTodo, helpdesk: LifeBuoy, discipline: Gavel, gallery: Image,
    guardian: HeartHandshake, contact: Contact, mess: Utensils,
    activity: Activity, hostel: Home, form: FileDigit, asset: Building2,
    user: User, customField: Sliders, utility: Wrench, config: Settings,
    admission: UserPlus, daybook: DollarSign, buzz: Activity,
  };

  const PageIcon = activeIcon[activeTab] || Gauge;

  const { theme, toggleTheme } = useTheme();

  return (
    <div className="h-screen overflow-hidden flex bg-mesh" style={{ backgroundColor: 'var(--bg-base)' }}>
      {/* SIDE NAVIGATION */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Bar */}
        <header
          className="flex-shrink-0 flex justify-between items-center px-8 py-4"
          style={{
            background: 'var(--bg-overlay)',
            borderBottom: '1px solid var(--border-subtle)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            position: 'sticky',
            top: 0,
            zIndex: 30,
          }}
        >
          {/* Breadcrumb + Page Title */}
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(217,119,6,0.3))',
                border: '1px solid rgba(245,158,11,0.25)',
              }}
            >
              <PageIcon className="w-4 h-4" style={{ color: '#fbbf24' }} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#d97706' }}>
                Enterprise Sandbox
              </p>
              <h2
                className="text-base font-extrabold leading-none capitalize tracking-tight"
                style={{ color: 'var(--text-primary)', letterSpacing: '-0.02em' }}
              >
                {tabLabel[activeTab] || activeTab}
              </h2>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-black/5 dark:hover:bg-white/5"
              style={{ border: '1px solid var(--border-subtle)' }}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              ) : (
                <Moon className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              )}
            </button>

            {/* Branch Selector */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold" style={{ color: 'var(--text-muted)' }}>Branch:</span>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg focus:outline-none transition-all"
                style={{
                  background: 'rgba(245,158,11,0.1)',
                  border: '1px solid rgba(245,158,11,0.25)',
                  color: '#d97706',
                }}
              >
                {sandboxContext ? (
                  sandboxContext.branches.length > 0 ? (
                    sandboxContext.branches.map(b => (
                      <option key={b._id} value={b.name}>{b.name}</option>
                    ))
                  ) : (
                    <option value="">No Branches Found</option>
                  )
                ) : (
                  <option value="">Loading...</option>
                )}
              </select>
            </div>

            {/* Notification Bell */}
            <button
              className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-black/5 dark:hover:bg-white/5"
              style={{ border: '1px solid var(--border-subtle)' }}
            >
              <Bell className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              <span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                style={{ background: '#f59e0b', boxShadow: '0 0 6px rgba(245,158,11,0.8)' }}
              />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8 max-w-7xl w-full mx-auto">
          <div key={activeTab} className="page-enter">
            {activeTab === 'dashboard' && (
              <BranchDashboard selectedBranch={selectedBranch} setActiveTab={setActiveTab} />
            )}

            {activeTab === 'reception' && <ReceptionDesk selectedBranch={selectedBranch} />}
            {activeTab === 'academic' && <AcademicDesk selectedBranch={selectedBranch} />}

            {activeTab === 'student' && (
              <StudentDesk
                selectedBranch={selectedBranch} customFields={customFields}
                setActiveTab={setActiveTab}
                busRoutes={busRoutes} hostelRooms={hostelRooms} feeCategories={feeCategories} academicBatches={academicBatches}
              />
            )}

            {activeTab === 'finance' && (
              <FinanceDesk 
                feeCategories={feeCategories} academicBatches={academicBatches}
              />
            )}

            {activeTab === 'exam' && <ExamDesk selectedBranch={selectedBranch} />}
            {activeTab === 'employee' && <EmployeeDesk selectedBranch={selectedBranch} />}
            {activeTab === 'resource' && <ResourceDesk selectedBranch={selectedBranch} />}
            
            {activeTab === 'transport' && <TransportDesk selectedBranch={selectedBranch} busRoutes={busRoutes} setBusRoutes={setBusRoutes} />}
            
            {activeTab === 'inventory' && <InventoryDesk selectedBranch={selectedBranch} />}
            {activeTab === 'library' && <LibraryDesk selectedBranch={selectedBranch} />}
            {activeTab === 'hostel' && <HostelDesk selectedBranch={selectedBranch} hostelRooms={hostelRooms} setHostelRooms={setHostelRooms} />}
            {activeTab === 'helpdesk' && <HelpdeskDesk selectedBranch={selectedBranch} />}

            {activeTab === 'communication' && (
              <CommunicationDesk />
            )}

            {activeTab === 'calendar' && <CalendarDesk selectedBranch={selectedBranch} />}
            {activeTab === 'approval' && <ApprovalDesk selectedBranch={selectedBranch} />}
            {activeTab === 'discipline' && <DisciplineDesk selectedBranch={selectedBranch} />}
            {activeTab === 'task' && <TaskDesk selectedBranch={selectedBranch} />}
            {activeTab === 'gallery' && <GalleryDesk selectedBranch={selectedBranch} />}
            {activeTab === 'guardian' && <GuardianDesk selectedBranch={selectedBranch} />}
            {activeTab === 'contact' && <ContactDesk selectedBranch={selectedBranch} />}
            {activeTab === 'user' && <UserDesk selectedBranch={selectedBranch} />}
            {activeTab === 'forms' && <FormDesk selectedBranch={selectedBranch} />}
            {activeTab === 'public_forms' && <PublicFormsDesk selectedBranch={selectedBranch} />}
            {activeTab === 'mess' && <MessDesk selectedBranch={selectedBranch} />}
            {activeTab === 'activity' && <ActivityDesk selectedBranch={selectedBranch} />}
            {activeTab === 'asset' && <AssetDesk selectedBranch={selectedBranch} />}
            {activeTab === 'site' && <SiteDesk selectedBranch={selectedBranch} />}
            {activeTab === 'blog' && <SiteDesk selectedBranch={selectedBranch} defaultSubModule="blog-editor" />}
            {activeTab === 'news' && <SiteDesk selectedBranch={selectedBranch} defaultSubModule="news-releases" />}
            {activeTab === 'recruitment' && <RecruitmentDesk selectedBranch={selectedBranch} />}
            {activeTab === 'utility' && <UtilityDesk selectedBranch={selectedBranch} />}
            {activeTab === 'config' && <ConfigDesk selectedBranch={selectedBranch} />}
            {activeTab === 'admission' && <AdmissionDesk selectedBranch={selectedBranch} customFields={customFields} setActiveTab={setActiveTab} />}
            {activeTab === 'daybook' && <DayBookLedger selectedBranch={selectedBranch} />}
            {activeTab === 'buzz' && <CampusBuzz selectedBranch={selectedBranch} />}

            {saasAdminTabs.includes(activeTab) && (
              <SaaSAdminConsole
                tenants={tenants}
                customFields={customFields} setCustomFields={setCustomFields}
                newFieldName={newFieldName} setNewFieldName={setNewFieldName}
                newFieldType={newFieldType} setNewFieldType={setNewFieldType}
                newFieldRequired={newFieldRequired} setNewFieldRequired={setNewFieldRequired}
                handleAddCustomField={handleAddCustomField}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}


