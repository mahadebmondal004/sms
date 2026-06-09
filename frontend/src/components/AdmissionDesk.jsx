import React from 'react';
import { ChevronRight, Sparkles, AlertTriangle } from 'lucide-react';

export default function AdmissionDesk({
  customFields,
  studentName,
  setStudentName,
  studentAdmissionNo,
  setStudentAdmissionNo,
  studentGrade,
  setStudentGrade,
  studentSection,
  setStudentSection,
  guardianName,
  setGuardianName,
  dynamicInputData,
  handleDynamicInputChange,
  handleEnrollStudent,
  setActiveTab
}) {
  return (
    <div className="grid grid-cols-3 gap-8">
      {/* Enrollment Form */}
      <div className="col-span-2 glass-panel p-8 border-slate-850">
        <div className="border-b border-slate-850 pb-4 mb-6">
          <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider">Step 1 of 2: Core and dynamic profiles</span>
          <h3 className="text-xl font-extrabold text-slate-100 mt-1">Register New Student Profile</h3>
        </div>

        <form onSubmit={handleEnrollStudent} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-2">Student Full Name</label>
              <input 
                type="text" 
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter student first & last name"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-amber-600"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-2">Admission No (Unique)</label>
              <input 
                type="text" 
                value={studentAdmissionNo}
                onChange={(e) => setStudentAdmissionNo(e.target.value)}
                placeholder="e.g., ADM-2026-98"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-amber-600 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-2">Course / Grade</label>
              <select 
                value={studentGrade}
                onChange={(e) => setStudentGrade(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-amber-600"
              >
                <option value="Grade 9">Grade 9</option>
                <option value="Grade 10">Grade 10</option>
                <option value="Grade 11">Grade 11</option>
                <option value="Grade 12">Grade 12</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-2">Batch / Division</label>
              <select 
                value={studentSection}
                onChange={(e) => setStudentSection(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-amber-600"
              >
                <option value="A">Section A</option>
                <option value="B">Section B</option>
                <option value="C">Section C</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-2">Parent / Guardian Name</label>
              <input 
                type="text" 
                value={guardianName}
                onChange={(e) => setGuardianName(e.target.value)}
                placeholder="Primary Guardian Name"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-amber-600"
              />
            </div>
          </div>

          {/* ---------------- DYNAMIC SCHEMA INPUT RENDERING ---------------- */}
          {customFields.length > 0 && (
            <div className="border-t border-slate-850 pt-6 mt-6">
              <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block mb-4">
                Dynamic Custom Attributes (Configured dynamically in SaaS Dashboard tab)
              </span>
              <div className="grid grid-cols-2 gap-6">
                {customFields.map((field, idx) => (
                  <div key={idx}>
                    <label className="text-xs text-slate-300 font-semibold block mb-2">
                      {field.label} {field.required && <span className="text-rose-500">*</span>}
                    </label>
                    
                    {field.fieldType === 'dropdown' ? (
                      <select 
                        value={dynamicInputData[field.label] || ''}
                        onChange={(e) => handleDynamicInputChange(field.label, e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-amber-600"
                      >
                        <option value="">Select Option</option>
                        {field.options?.map((opt, i) => (
                          <option key={i} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : (
                      <input 
                        type={field.fieldType === 'number' ? 'number' : 'text'}
                        value={dynamicInputData[field.label] || ''}
                        onChange={(e) => handleDynamicInputChange(field.label, e.target.value)}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-amber-600"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-slate-850 pt-6 mt-6 flex justify-end gap-3">
            <button 
              type="button" 
              onClick={() => setActiveTab('branch')}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs font-semibold px-6 py-3 rounded-xl transition"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-500 hover:to-yellow-400 text-white text-xs font-semibold px-6 py-3 rounded-xl shadow-md transition-all duration-300 flex items-center gap-1"
            >
              Enroll & Allocate Seat <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Sidebar Context Helper explaining Dynamic Rendering */}
      <div className="space-y-6">
        <div className="glass-panel p-6 border-slate-850 bg-gradient-to-br from-slate-900/60 to-amber-950/20">
          <h4 className="font-bold text-slate-200 flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-amber-400" /> Interactive Demo Sandbox Guide
          </h4>
          <ol className="text-xs text-slate-400 space-y-3 list-decimal list-inside leading-relaxed">
            <li>Go to the <span className="text-amber-400 font-semibold cursor-pointer" onClick={() => setActiveTab('saas')}>SaaS Admin Console</span> tab.</li>
            <li>Create a new Custom Field (e.g., <strong>Mother Tongue</strong> or <strong>Height (cm)</strong>).</li>
            <li>Come back here to the <span className="text-amber-400 font-semibold">Admission Desk</span> tab.</li>
            <li>You will see your new custom field rendered dynamically with proper validation!</li>
          </ol>
        </div>

        <div className="glass-panel p-6 border-slate-850">
          <h4 className="font-bold text-slate-200 flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-amber-500" /> Validation Engine
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Required fields are audited immediately on submit. Validation maps schema constraints configured globally inside the tenant's configuration structure.
          </p>
        </div>
      </div>
    </div>
  );
}
