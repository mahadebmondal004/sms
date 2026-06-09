import React from 'react';
import { Building2, Users, DollarSign, ShieldCheck, TrendingUp, Sparkles, Trash2, Plus } from 'lucide-react';

export default function SaaSAdminConsole({ 
  tenants, 
  customFields, 
  setCustomFields, 
  newFieldName, 
  setNewFieldName, 
  newFieldType, 
  setNewFieldType, 
  newFieldRequired, 
  setNewFieldRequired, 
  handleAddCustomField 
}) {
  return (
    <div className="space-y-8">
      {/* Quick Metrics Bar */}
      <div className="grid grid-cols-4 gap-6">
        <div className="glass-panel p-6 border-slate-850 relative overflow-hidden">
          <div className="absolute right-3 top-3 opacity-10"><Building2 className="w-16 h-16 text-amber-400" /></div>
          <span className="text-xs text-slate-400 font-semibold uppercase">Total Registered Tenants</span>
          <h3 className="text-3xl font-bold mt-2 text-white">{tenants.length} Schools</h3>
          <span className="text-[10px] text-emerald-400 font-medium mt-1 inline-flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +2 onboarding trials
          </span>
        </div>
        <div className="glass-panel p-6 border-slate-850 relative overflow-hidden">
          <div className="absolute right-3 top-3 opacity-10"><Users className="w-16 h-16 text-amber-400" /></div>
          <span className="text-xs text-slate-400 font-semibold uppercase">Platform Students</span>
          <h3 className="text-3xl font-bold mt-2 text-white">7,560 Active</h3>
          <span className="text-[10px] text-slate-400 mt-1 block">Cross-tenant aggregation</span>
        </div>
        <div className="glass-panel p-6 border-slate-850 relative overflow-hidden">
          <div className="absolute right-3 top-3 opacity-10"><DollarSign className="w-16 h-16 text-amber-400" /></div>
          <span className="text-xs text-slate-400 font-semibold uppercase">Monthly Revenue (MRR)</span>
          <h3 className="text-3xl font-bold mt-2 text-amber-400">$18,450 USD</h3>
          <span className="text-[10px] text-emerald-400 font-medium mt-1 inline-flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +12.5% vs last month
          </span>
        </div>
        <div className="glass-panel p-6 border-slate-850 relative overflow-hidden">
          <div className="absolute right-3 top-3 opacity-10"><ShieldCheck className="w-16 h-16 text-amber-400" /></div>
          <span className="text-xs text-slate-400 font-semibold uppercase">Data Isolation Engine</span>
          <h3 className="text-3xl font-bold mt-2 text-emerald-400">Secure</h3>
          <span className="text-[10px] text-slate-400 mt-1 block">Logical partition indexing active</span>
        </div>
      </div>

      {/* Layout Grid: Left Tenants, Right Custom Fields Config */}
      <div className="grid grid-cols-3 gap-8">
        {/* Tenant Directory */}
        <div className="col-span-2 space-y-6">
          <div className="glass-panel p-6 border-slate-850">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-amber-400" /> Registered School Groups (Tenants)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                    <th className="pb-3">School Name</th>
                    <th className="pb-3">Slug Domain</th>
                    <th className="pb-3">Plan Package</th>
                    <th className="pb-3">Campuses</th>
                    <th className="pb-3">Users</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {tenants.map(t => (
                    <tr key={t.id} className="group hover:bg-slate-900/30">
                      <td className="py-3 font-semibold text-slate-200">{t.name}</td>
                      <td className="py-3 font-mono text-amber-400">/{t.slug}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${t.plan === 'Enterprise' ? 'bg-amber-900/50 text-amber-300 border border-amber-800' : t.plan === 'Premium' ? 'bg-yellow-900/50 text-yellow-300 border border-yellow-800' : 'bg-slate-800 text-slate-300'}`}>
                          {t.plan}
                        </span>
                      </td>
                      <td className="py-3 font-medium text-slate-300">{t.branchesCount} campuses</td>
                      <td className="py-3 text-slate-400">{t.students} registered</td>
                      <td className="py-3">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold ${t.status === 'active' ? 'text-emerald-400' : 'text-amber-400'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${t.status === 'active' ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                          {t.status === 'active' ? 'Active' : 'On Trial'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Database Tenancy Logic Explanation Card */}
          <div className="glass-panel p-6 border-slate-850 bg-gradient-to-r from-slate-900/60 to-amber-950/10">
            <h4 className="font-bold text-slate-200 flex items-center gap-2 mb-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" /> Multi-Branch SaaS Database Architecture
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              This sandbox runs on a MERN configuration. All data queries are partitioned dynamically inside a single MongoDB collection using logical index scopes. Mongoose pre-save middlewares automatically parse the active tenant header context (<code className="text-amber-400">x-tenant-id</code>) and restrict querying.
            </p>
          </div>
        </div>

        {/* Dynamic Custom Fields Schema Generator */}
        <div className="space-y-6">
          <div className="glass-panel p-6 border-slate-850">
            <h3 className="text-lg font-bold mb-1 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" /> Dynamic Schema Control
            </h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Create custom data fields dynamically. These config parameters update the MongoDB document structure and render immediately in the enrollment form!
            </p>

            {/* List of current dynamic fields config */}
            <div className="space-y-3 mb-6">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Current Dynamic Fields:</span>
              {customFields.map((cf, idx) => (
                <div key={idx} className="flex justify-between items-center bg-slate-900/60 border border-slate-800 p-2.5 rounded-xl text-xs">
                  <div>
                    <p className="font-semibold text-slate-200">{cf.label}</p>
                    <span className="text-[10px] text-amber-400 font-mono">{cf.fieldType} {cf.required && '(Required)'}</span>
                  </div>
                  <button 
                    onClick={() => setCustomFields(customFields.filter((_, i) => i !== idx))}
                    className="text-slate-500 hover:text-rose-400 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Dynamic fields creator form */}
            <form onSubmit={handleAddCustomField} className="space-y-4 border-t border-slate-800 pt-4">
              <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">Add New Schema Field:</span>
              <div>
                <label className="text-[10px] text-slate-400 font-medium block mb-1">Field Label (Name)</label>
                <input 
                  type="text" 
                  value={newFieldName}
                  onChange={(e) => setNewFieldName(e.target.value)}
                  placeholder="e.g., Mother Tongue, Height (cm)"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-600"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-slate-400 font-medium block mb-1">Field Type</label>
                  <select 
                    value={newFieldType}
                    onChange={(e) => setNewFieldType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="text">Short Text</option>
                    <option value="number">Number</option>
                    <option value="date">Date</option>
                  </select>
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={newFieldRequired}
                      onChange={(e) => setNewFieldRequired(e.target.checked)}
                      className="accent-amber-600 rounded"
                    />
                    Required?
                  </label>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-500 hover:to-yellow-400 text-white text-xs font-semibold py-2.5 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4" /> Save Schema Attribute
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
