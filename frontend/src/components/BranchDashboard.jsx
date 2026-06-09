import React, { useState, useEffect } from 'react';
import { Users, TrendingUp, TrendingDown, AlertCircle, UserPlus, Activity, DollarSign, BookOpen, ChevronRight, Loader } from 'lucide-react';
import { fetchApi } from '../utils/api';

const KPI_CARDS = [
  {
    color: 'amber',
    label: 'Total Students',
    getValue: (stats) => stats?.students?.total ?? 0,
    suffix: '',
    unit: 'enrolled',
    icon: Users,
    getTrend: (stats) => ({ label: stats?.students?.newThisMonth ? `+${stats.students.newThisMonth} this month` : 'Up to date', up: true }),
  },
  {
    color: 'emerald',
    label: 'Attendance Rate',
    getValue: (stats) => stats?.attendance?.rate != null ? stats.attendance.rate.toFixed(1) : '—',
    suffix: stats => stats?.attendance?.rate != null ? '%' : '',
    unit: 'today',
    icon: Activity,
    getTrend: (stats) => ({ label: stats?.attendance?.rate >= 90 ? 'On track' : 'Below target', up: (stats?.attendance?.rate ?? 0) >= 90 }),
  },
  {
    color: 'amber',
    label: 'Pending Admissions',
    getValue: (stats) => stats?.students?.provisional ?? 0,
    suffix: '',
    unit: 'awaiting docs',
    icon: AlertCircle,
    getTrend: (stats) => ({ label: (stats?.students?.provisional ?? 0) === 0 ? 'All cleared' : 'Action needed', up: (stats?.students?.provisional ?? 0) === 0 }),
  },
  {
    color: 'cyan',
    label: 'Daily Collection',
    getValue: (stats) => stats?.finance?.totalCredits != null ? `₹${Number(stats.finance.totalCredits).toLocaleString('en-IN')}` : '₹0',
    suffix: '',
    unit: 'collected today',
    icon: DollarSign,
    getTrend: (stats) => ({ label: stats?.finance?.totalCredits > 0 ? 'Active' : 'No collections', up: (stats?.finance?.totalCredits ?? 0) > 0 }),
  },
];

const STATUS_COLORS = {
  active: { bg: 'rgba(16,185,129,0.1)', text: '#34d399', border: 'rgba(16,185,129,0.25)', dot: '#10b981' },
  provisional: { bg: 'rgba(245,158,11,0.1)', text: '#fbbf24', border: 'rgba(245,158,11,0.25)', dot: '#f59e0b' },
};

export default function BranchDashboard({ selectedBranch, setActiveTab }) {
  const [liveStats, setLiveStats] = useState(null);
  const [liveStudents, setLiveStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, studentsRes] = await Promise.all([
        fetchApi('/dashboard/stats'),
        fetchApi('/students')
      ]);
      setLiveStats(statsRes);
      // Backend student model maps fields differently (e.g., _id, admissionNumber, firstName)
      setLiveStudents(studentsRes.students || []);
    } catch (error) {
      console.error('Failed to load dashboard live data', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();

    const handleBranchChange = () => fetchDashboardData();
    window.addEventListener('branchChanged', handleBranchChange);
    return () => window.removeEventListener('branchChanged', handleBranchChange);
  }, [selectedBranch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-amber-400">
        <Loader className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  const branchStudents = liveStudents; // use fetched students


  return (
    <div className="space-y-8">

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {KPI_CARDS.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className={`metric-card ${card.color} group`}>
              {/* Background glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: card.color === 'amber' ? 'radial-gradient(circle at 80% 20%, rgba(124,58,237,0.08) 0%, transparent 60%)' :
                              card.color === 'emerald' ? 'radial-gradient(circle at 80% 20%, rgba(16,185,129,0.08) 0%, transparent 60%)' :
                              card.color === 'amber' ? 'radial-gradient(circle at 80% 20%, rgba(245,158,11,0.08) 0%, transparent 60%)' :
                              'radial-gradient(circle at 80% 20%, rgba(6,182,212,0.08) 0%, transparent 60%)',
                }}
              />

              <div className="relative flex items-start justify-between">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: card.color === 'amber' ? 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(109,40,217,0.3))' :
                                card.color === 'emerald' ? 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(5,150,105,0.25))' :
                                card.color === 'amber' ? 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(217,119,6,0.25))' :
                                'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(8,145,178,0.25))',
                    border: `1px solid ${card.color === 'amber' ? 'rgba(124,58,237,0.25)' : card.color === 'emerald' ? 'rgba(16,185,129,0.2)' : card.color === 'amber' ? 'rgba(245,158,11,0.2)' : 'rgba(6,182,212,0.2)'}`,
                  }}
                >
                  <Icon
                    className="w-4.5 h-4.5"
                    style={{
                      color: card.color === 'amber' ? '#fbbf24' : card.color === 'emerald' ? '#34d399' : card.color === 'amber' ? '#fbbf24' : '#22d3ee',
                    }}
                  />
                </div>

                {/* Trend badge */}
                <span
                  className="text-[10px] font-bold flex items-center gap-0.5"
                  style={{ color: card.getTrend(liveStats).up ? '#34d399' : '#f87171' }}
                >
                  {card.getTrend(liveStats).up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {card.getTrend(liveStats).label}
                </span>
              </div>

              <div className="relative mt-4">
                <div
                  className="text-3xl font-extrabold tracking-tight"
                  style={{
                    color: card.color === 'amber' ? '#fcd34d' : card.color === 'emerald' ? '#6ee7b7' : card.color === 'amber' ? '#fcd34d' : '#67e8f9',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {card.getValue(liveStats)}{typeof card.suffix === 'function' ? card.suffix(liveStats) : card.suffix}
                </div>
                <p className="text-[11px] font-semibold mt-0.5" style={{ color: '#94a3b8' }}>{card.label}</p>
                <p className="text-[10px] mt-0.5" style={{ color: '#475569' }}>{card.unit}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Student Directory */}
      <div className="glass-panel overflow-hidden">
        {/* Panel header */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(109,40,217,0.3))', border: '1px solid rgba(124,58,237,0.2)' }}
            >
              <BookOpen className="w-4 h-4" style={{ color: '#fbbf24' }} />
            </div>
            <div>
              <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Student Directory</h3>
              <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{selectedBranch} • {branchStudents.length} students</p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('student')}
            className="btn btn-primary text-[11px] py-1.5 px-3"
          >
            <UserPlus className="w-3.5 h-3.5" />
            Enroll Student
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead>
              <tr>
                <th>Admission ID</th>
                <th>Student</th>
                <th>Grade / Section</th>
                <th>Guardian</th>
                <th>Custom Fields</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {branchStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12" style={{ color: 'var(--text-muted)' }}>
                    No students enrolled in this branch yet.
                  </td>
                </tr>
              ) : (
                branchStudents.map(student => {
                  const sc = STATUS_COLORS[student.status] || STATUS_COLORS.provisional;
                  return (
                    <tr key={student._id || student.id} className="group">
                      <td>
                        <span className="font-mono text-xs font-bold" style={{ color: '#fbbf24' }}>
                          {student.admissionNumber || student.id}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                            style={{
                              background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(109,40,217,0.3))',
                              border: '1px solid rgba(124,58,237,0.2)',
                              color: '#fcd34d',
                            }}
                          >
                            {(student.firstName || student.name || 'U').charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{student.firstName} {student.lastName}</p>
                            <p className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>{selectedBranch}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span
                          className="badge badge-amber text-[10px]"
                        >
                          {student.grade} – {student.section}
                        </span>
                      </td>
                      <td>
                        <span className="text-xs" style={{ color: '#94a3b8' }}>{student.guardian?.name || student.guardian}</span>
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-1">
                          {Object.entries(student.customFieldsData || student.customFields || {}).slice(0, 2).map(([key, val]) => (
                            <span key={key} className="text-[10px] badge badge-gray">
                              {key}: {val}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <span
                          className="badge text-[10px]"
                          style={{ background: sc.bg, color: sc.text, borderColor: sc.border }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: sc.dot }} />
                          {student.status === 'active' ? 'Active' : 'Provisional'}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between px-6 py-3 border-t"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
            Showing {branchStudents.length} of {branchStudents.length} records
          </p>
          <button
            onClick={() => setActiveTab('student')}
            className="text-[11px] font-semibold flex items-center gap-1 hover:gap-2 transition-all"
            style={{ color: '#fbbf24' }}
          >
            View all students <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
}
