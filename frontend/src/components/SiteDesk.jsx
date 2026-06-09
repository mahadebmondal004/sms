import React, { useState, useEffect } from 'react';
import { useLocationSync } from '../utils/useLocationSync';
import ModuleHub from './ModuleHub';
import {
  Globe, Sliders, PenSquare, Newspaper
} from 'lucide-react';
import InteractiveTable from './InteractiveTable';

const subModules = [
  { id: 'site-setup',     label: 'Site Configurations',  icon: Globe,         desc: 'Configure landing pages and portal registration widgets.' },
  { id: 'seo-metadata',   label: 'SEO & Meta Tags',      icon: Sliders,       desc: 'Configure keywords, author, and description metadata for search index.' },
  { id: 'blog-editor',    label: 'Blog Editor',          icon: PenSquare,     desc: 'Publish public school articles, events coverage, and stories.' },
  { id: 'news-releases',  label: 'News & Announcements', icon: Newspaper,     desc: 'Manage press newsletters and monthly announcements.' },
];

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
  'site-setup':     () => (
    <div className="space-y-6 max-w-xl">
      <div>
        <h3 className="text-lg font-bold text-white flex items-center gap-2"><Globe className="w-5 h-5 text-blue-400" /> Public Portal Setup</h3>
        <p className="text-xs text-slate-400 mt-0.5">Manage landing configurations, layouts, and public branding.</p>
      </div>
      <div className="glass-panel p-6 border-slate-850 space-y-4">
        <div>
          <label className="text-[10px] text-slate-400 block mb-1">Public Portal Brand Title</label>
          <input type="text" defaultValue="Delhi Public School Society - Group Portal" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500" />
        </div>
        <div>
          <label className="text-[10px] text-slate-400 block mb-1">Support Email Address</label>
          <input type="email" defaultValue="support@eduaitutors.com" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500" />
        </div>
        <button className="bg-amber-600 text-white text-xs font-semibold px-4 py-2 rounded-xl" onClick={() => alert('Branding configuration saved!')}>Save branding</button>
      </div>
    </div>
  ),
  'seo-metadata':   () => (
    <div className="space-y-6 max-w-xl">
      <div>
        <h3 className="text-lg font-bold text-white flex items-center gap-2"><Sliders className="w-5 h-5 text-violet-400" /> SEO & Meta Configuration</h3>
        <p className="text-xs text-slate-400 mt-0.5">Configure meta headers and search crawler optimizations.</p>
      </div>
      <div className="glass-panel p-6 border-slate-850 space-y-4">
        <div>
          <label className="text-[10px] text-slate-400 block mb-1">Meta Keywords</label>
          <input type="text" defaultValue="delhi public school, mern school software, multicampus erp" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500" />
        </div>
        <div>
          <label className="text-[10px] text-slate-400 block mb-1">Meta Description</label>
          <textarea defaultValue="EduCore Multi-Campus Enterprise portal layout optimized for SEO indexing." className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500 h-20 resize-none" />
        </div>
        <button className="bg-amber-600 text-white text-xs font-semibold px-4 py-2 rounded-xl" onClick={() => alert('SEO configurations saved!')}>Save SEO tags</button>
      </div>
    </div>
  ),
  'blog-editor':    () => <TableView title="Blog Articles" icon={PenSquare} iconColor="text-green-400" columns={[{label:'Title',key:'title',type:'text'},{label:'Slug',key:'slug',type:'text'},{label:'Content',key:'content',type:'text'},{label:'Published',key:'isPublished',type:'text'}]} resourceEndpoint="site/SitePage" addLabel="Write Article" />,
  'news-releases':  () => <TableView title="News releases" icon={Newspaper} iconColor="text-yellow-400" columns={[{label:'ID',key:'id',type:'text'},{label:'News Subject',key:'newsSubject',type:'text'},{label:'Audience',key:'audience',type:'text'},{label:'Published Date',key:'publishedDate',type:'text'},{label:'Status',key:'status',type:'text'}]} resourceEndpoint="site/ReportNews" addLabel="Release Notice" />,
};

export default function SiteDesk({ selectedBranch, defaultSubModule = null }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(defaultSubModule, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  useEffect(() => {
    if (defaultSubModule && !window.location.pathname.split('/')[2]) {
      setActiveSubModule(defaultSubModule);
    }
  }, [defaultSubModule]);

  return (
    <ModuleHub
      moduleName="Website & Blog"
      moduleDesc="Configure public landing pages, edit blog article drafts, and release newsletters."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
