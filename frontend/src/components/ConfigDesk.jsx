import React, { useState, useEffect, useCallback } from 'react';
import {
  Settings, Save, Loader2, AlertCircle, RefreshCw, Search, X,
  Globe, Shield, Bell, Mail, MessageSquare, Phone, Image, Database,
  Users, GraduationCap, DollarSign, UserCheck, FileSpreadsheet, Package,
  Bus, Utensils, BookOpen, Image as Gallery, CheckCheck, ListTodo,
  LifeBuoy, ChevronRight, Monitor, Sliders, Zap, Check, Eye, EyeOff
} from 'lucide-react';
import { fetchApi } from '../utils/api';

// ─── Icon mapping for each category tab ────────────────────────────────────
const TAB_META = {
  general:       { label: 'General',        icon: Globe,          color: '#60a5fa' },
  system:        { label: 'System',          icon: Monitor,        color: '#a78bfa' },
  feature:       { label: 'Features',        icon: Zap,            color: '#f59e0b' },
  assets:        { label: 'Assets',          icon: Image,          color: '#34d399' },
  auth:          { label: 'Auth & Security', icon: Shield,         color: '#f87171' },
  notification:  { label: 'Notifications',   icon: Bell,           color: '#fbbf24' },
  mail:          { label: 'Mail',            icon: Mail,           color: '#60a5fa' },
  sms:           { label: 'SMS',             icon: Phone,          color: '#fb923c' },
  whatsapp:      { label: 'WhatsApp',        icon: MessageSquare,  color: '#2dd4bf' },
  student:       { label: 'Student',         icon: Users,          color: '#818cf8' },
  employee:      { label: 'Employee',        icon: Users,          color: '#c084fc' },
  finance:       { label: 'Finance',         icon: DollarSign,     color: '#34d399' },
  reception:     { label: 'Reception',       icon: UserCheck,      color: '#f472b6' },
  academic:      { label: 'Academic',        icon: GraduationCap,  color: '#38bdf8' },
  exam:          { label: 'Exam',            icon: FileSpreadsheet,color: '#a3e635' },
  resource:      { label: 'Resources',       icon: Database,       color: '#fb923c' },
  inventory:     { label: 'Inventory',       icon: Package,        color: '#94a3b8' },
  transport:     { label: 'Transport',       icon: Bus,            color: '#fbbf24' },
  mess:          { label: 'Mess',            icon: Utensils,       color: '#f97316' },
  library:       { label: 'Library',         icon: BookOpen,       color: '#06b6d4' },
  gallery:       { label: 'Gallery',         icon: Gallery,        color: '#e879f9' },
  approval:      { label: 'Approvals',       icon: CheckCheck,     color: '#34d399' },
  task:          { label: 'Tasks',           icon: ListTodo,       color: '#a78bfa' },
  helpdesk:      { label: 'Helpdesk',        icon: LifeBuoy,       color: '#60a5fa' },
  communication: { label: 'Communication',   icon: MessageSquare,  color: '#2dd4bf' },
  recruitment:   { label: 'Recruitment',     icon: Users,          color: '#f59e0b' },
  calendar:      { label: 'Calendar',        icon: Sliders,        color: '#818cf8' },
  site:          { label: 'Website',         icon: Globe,          color: '#34d399' },
};

const ASSET_KEYS = ['favicon', 'logo', 'logo_light', 'icon', 'icon_light', 'guest_background', 'guest_full_page_background'];

const formatLabel = (key) =>
  key.split(/_|-/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

export default function ConfigDesk() {
  const [configData, setConfigData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('general');
  const [modifiedData, setModifiedData] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [savedKeys, setSavedKeys] = useState(new Set());   // keys that just saved (for flash)
  const [showSecrets, setShowSecrets] = useState({});      // per-key password visibility
  const [toast, setToast] = useState(null);
  const [autoSaveTimeout, setAutoSaveTimeout] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchConfig = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchApi('/config');
      setConfigData(data);
      // Set default active tab to first available
      const cats = Object.keys(data).filter(c => TAB_META[c]);
      if (cats.length > 0 && !cats.includes(activeTab)) {
        setActiveTab(cats[0]);
      }
    } catch (err) {
      console.error(err);
      setError('Could not load configurations from the server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchConfig(); }, [fetchConfig]);

  // ── Realtime single-key save ─────────────────────────────────────────────
  const saveKey = useCallback(async (category, key, value) => {
    if (value === '******') return; // skip masked secrets
    try {
      await fetchApi('/config', {
        method: 'POST',
        body: JSON.stringify({ category, name: key, value }),
      });
      setSavedKeys(prev => new Set([...prev, `${category}.${key}`]));
      setTimeout(() => {
        setSavedKeys(prev => { const n = new Set(prev); n.delete(`${category}.${key}`); return n; });
      }, 2000);
    } catch (err) {
      console.error('Failed to save', key, err);
    }
  }, []);

  // ── Input change — realtime update UI, debounce-save ─────────────────────
  const handleChange = (category, key, value) => {
    // Immediate UI update
    setConfigData(prev => ({
      ...prev,
      [category]: { ...prev[category], [key]: value }
    }));
    setModifiedData(prev => ({
      ...prev,
      [`${category}.${key}`]: { category, name: key, value }
    }));

    // Debounce auto-save (1.5s for text fields)
    if (autoSaveTimeout) clearTimeout(autoSaveTimeout);
    const t = setTimeout(() => {
      saveKey(category, key, value);
      setModifiedData(prev => {
        const n = { ...prev };
        delete n[`${category}.${key}`];
        return n;
      });
    }, 1500);
    setAutoSaveTimeout(t);
  };

  // For booleans and selects — save instantly
  const handleInstantChange = (category, key, value) => {
    setConfigData(prev => ({
      ...prev,
      [category]: { ...prev[category], [key]: value }
    }));
    saveKey(category, key, value);
    setModifiedData(prev => {
      const n = { ...prev };
      delete n[`${category}.${key}`];
      return n;
    });
  };

  // ── File upload ───────────────────────────────────────────────────────────
  const handleFileUpload = async (category, key, file) => {
    if (!file) return;
    const formData = new FormData();
    formData.append('asset', file);
    try {
      const tenantId = localStorage.getItem('tenantId');
      const branchId = localStorage.getItem('branchId');
      const res = await fetch('http://localhost:5000/api/config/upload', {
        method: 'POST',
        headers: {
          ...(tenantId && { 'x-tenant-id': tenantId }),
          ...(branchId && { 'x-branch-id': branchId }),
        },
        body: formData,
      });
      if (!res.ok) throw new Error('Upload failed');
      const data = await res.json();
      handleInstantChange(category, key, data.url);
      showToast('Asset uploaded successfully!');
    } catch (err) {
      showToast('Failed to upload image', 'error');
      console.error(err);
    }
  };

  // ── Bulk save all pending ─────────────────────────────────────────────────
  const saveAll = async () => {
    const mods = Object.values(modifiedData);
    if (mods.length === 0) return;
    setSaving(true);
    try {
      await Promise.all(mods.map(mod =>
        fetchApi('/config', { method: 'POST', body: JSON.stringify(mod) })
      ));
      setModifiedData({});
      showToast(`${mods.length} settings saved!`);
      fetchConfig();
    } catch {
      showToast('Error saving some settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  // ── Derived ───────────────────────────────────────────────────────────────
  const categories = Object.keys(configData).filter(c => TAB_META[c]);
  const activeFields = configData[activeTab] || {};
  const hasUnsaved = Object.keys(modifiedData).length > 0;
  const activeMeta = TAB_META[activeTab] || { label: activeTab, color: '#f59e0b', icon: Settings };
  const ActiveIcon = activeMeta.icon;

  // Filter within active tab
  const filteredFields = Object.entries(activeFields).filter(([key]) =>
    !searchQuery || key.toLowerCase().includes(searchQuery.toLowerCase()) ||
    formatLabel(key).toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ── Render a single field ─────────────────────────────────────────────────
  const renderField = (key, value) => {
    const isBoolean = typeof value === 'boolean';
    const isNumber = typeof value === 'number';
    const isSecret = typeof value === 'string' && value === '******';
    const isAsset = activeTab === 'assets' && ASSET_KEYS.includes(key);
    const isArray = Array.isArray(value);
    const isDirty = modifiedData[`${activeTab}.${key}`] !== undefined;
    const justSaved = savedKeys.has(`${activeTab}.${key}`);
    const secretVisible = showSecrets[key];

    if (isBoolean) {
      return (
        <div
          key={key}
          className="flex flex-row items-center justify-between p-4 rounded-xl transition-all"
          style={{
            background: 'var(--bg-overlay)',
            border: `1px solid ${isDirty ? 'rgba(245,158,11,0.4)' : 'var(--border-subtle)'}`,
          }}
        >
          <div className="max-w-[75%]">
            <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{formatLabel(key)}</p>
            <p className="font-mono text-[9px]" style={{ color: 'var(--text-muted)' }}>{key}</p>
          </div>
          <div className="flex items-center gap-2">
            {justSaved && <Check className="w-3.5 h-3.5" style={{ color: '#34d399' }} />}
            <button
              onClick={() => handleInstantChange(activeTab, key, !value)}
              className="w-11 h-6 rounded-full transition-all relative flex items-center flex-shrink-0"
              style={{
                background: value ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'var(--bg-elevated)',
                border: value ? '1px solid rgba(245,158,11,0.4)' : '1px solid var(--border-strong)',
                boxShadow: value ? '0 0 12px rgba(245,158,11,0.3)' : 'none',
              }}
            >
              <div
                className="w-4 h-4 bg-white rounded-full absolute transition-transform shadow-sm"
                style={{ transform: value ? 'translateX(1.375rem)' : 'translateX(0.25rem)' }}
              />
            </button>
          </div>
        </div>
      );
    }

    if (isAsset) {
      return (
        <div key={key} className="flex flex-col gap-1.5">
          <label className="input-label">{formatLabel(key)}</label>
          <div className="flex items-center gap-3">
            {value && (
              <div
                className="shrink-0 w-14 h-10 rounded-lg flex items-center justify-center p-1"
                style={{ background: 'var(--bg-overlay)', border: '1px solid var(--border-subtle)' }}
              >
                <img src={value} alt={key} className="max-h-full max-w-full object-contain" />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={e => handleFileUpload(activeTab, key, e.target.files[0])}
              className="w-full text-xs cursor-pointer file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            />
          </div>
        </div>
      );
    }

    if (isArray) {
      return (
        <div key={key} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="input-label">{formatLabel(key)}</label>
            {justSaved && <span className="text-[9px] font-bold" style={{ color: '#34d399' }}>✓ Saved</span>}
          </div>
          <input
            type="text"
            value={Array.isArray(value) ? value.join(', ') : value}
            onChange={e => handleChange(activeTab, key, e.target.value.split(',').map(s => s.trim()))}
            className="input-field"
            style={{ borderColor: isDirty ? 'rgba(245,158,11,0.5)' : undefined }}
            placeholder={`Comma-separated values...`}
          />
          <p className="text-[9px] font-mono" style={{ color: 'var(--text-muted)' }}>{key}</p>
        </div>
      );
    }

    return (
      <div key={key} className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label className="input-label">{formatLabel(key)}</label>
          {isDirty && (
            <span className="text-[9px] font-bold animate-pulse" style={{ color: '#f59e0b' }}>Saving…</span>
          )}
          {justSaved && (
            <span className="text-[9px] font-bold" style={{ color: '#34d399' }}>✓ Saved</span>
          )}
        </div>
        <div className="relative">
          <input
            type={isSecret && !secretVisible ? 'password' : isNumber ? 'number' : 'text'}
            value={value || ''}
            onChange={e => handleChange(activeTab, key, isNumber ? Number(e.target.value) : e.target.value)}
            placeholder={isSecret ? '●●●●●● Enter new value to update' : `Enter ${formatLabel(key).toLowerCase()}...`}
            className="input-field"
            style={{ borderColor: isDirty ? 'rgba(245,158,11,0.5)' : undefined, paddingRight: isSecret ? '2.5rem' : undefined }}
          />
          {isSecret && (
            <button
              onClick={() => setShowSecrets(prev => ({ ...prev, [key]: !prev[key] }))}
              className="absolute right-2.5 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            >
              {secretVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
        <p className="text-[9px] font-mono" style={{ color: 'var(--text-muted)' }}>{key}</p>
      </div>
    );
  };

  // ── Loading / Error states ────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <Loader2 className="w-8 h-8 animate-spin" style={{ color: '#f59e0b' }} />
        <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Loading system configurations…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4" style={{ color: '#f87171' }}>
        <AlertCircle className="w-8 h-8" />
        <p className="font-medium">{error}</p>
        <button onClick={fetchConfig} className="btn btn-ghost text-xs">Retry</button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div
          className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl text-xs font-semibold shadow-xl flex items-center gap-2 animate-fade-in"
          style={{
            background: toast.type === 'error' ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)',
            border: `1px solid ${toast.type === 'error' ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)'}`,
            color: toast.type === 'error' ? '#f87171' : '#34d399',
          }}
        >
          {toast.type === 'error' ? <X className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(217,119,6,0.3))', border: '1px solid rgba(245,158,11,0.25)' }}
          >
            <Settings className="w-5 h-5" style={{ color: '#f59e0b' }} />
          </div>
          <div>
            <h3 className="text-lg font-extrabold" style={{ color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              System Configuration
            </h3>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {categories.length} sections • Changes auto-save in realtime
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={fetchConfig} className="btn btn-ghost" title="Refresh all">
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={saveAll}
            disabled={!hasUnsaved || saving}
            className={`btn ${hasUnsaved && !saving ? 'btn-primary' : 'btn-ghost'}`}
            style={!hasUnsaved ? { cursor: 'not-allowed', opacity: 0.5 } : {}}
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            Save All
            {hasUnsaved && (
              <span className="ml-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold" style={{ background: 'rgba(0,0,0,0.25)' }}>
                {Object.keys(modifiedData).length}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* ── Left: Tab Sidebar ── */}
        <div className="lg:col-span-1">
          <div className="glass-panel p-2 space-y-0.5 sticky top-4">
            {/* Search within config */}
            <div className="flex items-center gap-2 px-2 py-2 mb-1">
              <Search className="w-3 h-3 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search settings…"
                className="bg-transparent text-xs outline-none flex-1"
                style={{ color: 'var(--text-primary)' }}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')}><X className="w-3 h-3" style={{ color: 'var(--text-muted)' }} /></button>
              )}
            </div>
            <div style={{ height: '1px', background: 'var(--border-subtle)', margin: '0 0.5rem 0.5rem' }} />

            <div className="max-h-[70vh] overflow-y-auto space-y-0.5 pr-1" style={{ scrollbarWidth: 'none' }}>
              {categories.map(cat => {
                const meta = TAB_META[cat];
                const isActive = activeTab === cat;
                const Icon = meta.icon;
                const catDirtyCount = Object.keys(modifiedData).filter(k => k.startsWith(cat + '.')).length;
                return (
                  <button
                    key={cat}
                    onClick={() => { setActiveTab(cat); setSearchQuery(''); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all text-left"
                    style={{
                      background: isActive ? `${meta.color}18` : 'transparent',
                      border: isActive ? `1px solid ${meta.color}35` : '1px solid transparent',
                      color: isActive ? meta.color : 'var(--text-muted)',
                    }}
                  >
                    <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="flex-1 truncate">{meta.label}</span>
                    {catDirtyCount > 0 && (
                      <span
                        className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                        style={{ background: 'rgba(245,158,11,0.2)', color: '#f59e0b' }}
                      >{catDirtyCount}</span>
                    )}
                    {isActive && <ChevronRight className="w-3 h-3 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Right: Form Panel ── */}
        <div className="lg:col-span-3 glass-panel overflow-hidden">
          {/* Panel Header */}
          <div
            className="px-6 py-4 flex items-center justify-between border-b"
            style={{ borderColor: 'var(--border-subtle)', background: `linear-gradient(90deg, ${activeMeta.color}10, transparent)` }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${activeMeta.color}18`, border: `1px solid ${activeMeta.color}30` }}
              >
                <ActiveIcon className="w-4 h-4" style={{ color: activeMeta.color }} />
              </div>
              <div>
                <h4 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  {activeMeta.label} Settings
                </h4>
                <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  {filteredFields.length} {searchQuery ? 'matching' : 'total'} settings
                  {hasUnsaved && (
                    <span className="ml-2 font-bold" style={{ color: '#f59e0b' }}>
                      • {Object.keys(modifiedData).length} unsaved
                    </span>
                  )}
                </p>
              </div>
            </div>
            <span
              className="text-[10px] font-bold px-2.5 py-1 rounded-lg"
              style={{ background: `${activeMeta.color}18`, color: activeMeta.color, border: `1px solid ${activeMeta.color}30` }}
            >
              {activeMeta.label}
            </span>
          </div>

          {/* Fields Grid */}
          <div className="p-6 max-h-[70vh] overflow-y-auto">
            {filteredFields.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <Settings className="w-10 h-10" style={{ color: 'var(--border-default)' }} />
                <p className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                  {searchQuery ? `No settings matching "${searchQuery}"` : 'No settings in this category.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Booleans first (full width) */}
                {filteredFields.filter(([, v]) => typeof v === 'boolean').map(([k, v]) => (
                  <div key={k} className="lg:col-span-2">
                    {renderField(k, v)}
                  </div>
                ))}
                {/* Rest */}
                {filteredFields.filter(([, v]) => typeof v !== 'boolean').map(([k, v]) =>
                  renderField(k, v)
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
