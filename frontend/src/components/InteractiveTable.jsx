import React, { useState, useEffect, useCallback } from 'react';
import { fetchApi } from '../utils/api';
import { Eye, Edit2, Trash2, Check, X, Plus, Search, CheckCircle2, AlertCircle, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';

const PAGE_SIZE = 20;

/**
 * InteractiveTable — A highly reusable, premium interactive table component
 * supporting Add, Edit, Delete, View Detail, Active/Inactive Toggle, Search, and Pagination.
 *
 * Column format: string | { label, key, type, options?, optional? }
 */
export default function InteractiveTable({
  title,
  icon: Icon,
  iconColor = 'text-amber-400',
  columns = [],
  initialRows = [],
  addLabel = '',
  resourceEndpoint = '', // e.g., 'academic/Holiday'
  description = '',
}) {
  const [data, setData] = useState(initialRows);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState(null);

  const isApiMode = Boolean(resourceEndpoint);

  // Normalize a column definition into { label, key, type, options?, optional? }
  const normalizeCol = (col) =>
    typeof col === 'string' ? { label: col, key: col, type: 'text' } : { ...col, key: col.key || col.label };

  const normalizedColumns = columns.map(normalizeCol);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const isIdField = (col) => {
    const label = (typeof col === 'string' ? col : col.label).toLowerCase();
    return label === 'id' || (label.endsWith(' id') && label.length < 10);
  };

  const renderCell = (cell) => {
    if (cell === null || cell === undefined) return '—';
    if (typeof cell === 'boolean') return cell ? 'Yes' : 'No';
    if (Array.isArray(cell)) return cell.length > 0 ? `[${cell.length} items]` : '—';
    if (typeof cell === 'object') {
      return (
        cell.name || cell.firstName || cell.title || cell.code ||
        cell.roomNumber || cell.routeName || cell.bookTitle ||
        cell.departmentName || cell.stoppageName || cell.zoneName ||
        cell.programName || cell.courseName || cell.batchName || cell._id || '—'
      );
    }
    // Truncate very long strings
    const str = String(cell);
    return str.length > 60 ? str.slice(0, 60) + '…' : str;
  };

  // State for forms
  const [formData, setFormData] = useState({});
  const [selectedRowId, setSelectedRowId] = useState(null);

  // Sync state if initialRows changes (only if not in API mode)
  useEffect(() => {
    if (!isApiMode) {
      setData(initialRows);
    }
  }, [initialRows, isApiMode]);

  // Fetch data from API
  const fetchData = useCallback(() => {
    if (isApiMode) {
      setIsLoading(true);
      fetchApi(`/resource/${resourceEndpoint}`)
        .then(json => {
          setData(Array.isArray(json) ? json : []);
        })
        .catch(err => console.error('Failed to fetch data', err))
        .finally(() => setIsLoading(false));
    }
  }, [resourceEndpoint, isApiMode]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Find status column index for badge rendering
  const statusColIndex = normalizedColumns.findIndex(
    c => c.key === 'status' || c.label.toLowerCase() === 'status'
  );

  // Filter data based on search
  const filteredData = data.filter(row => {
    const rowValues = normalizedColumns.map(col =>
      isApiMode ? row[col.key] : row[col.key]
    );
    return rowValues.some(cell =>
      String(cell || '').toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredData.length / PAGE_SIZE));
  const safeCurrentPage = Math.min(page, totalPages);
  const pagedData = filteredData.slice((safeCurrentPage - 1) * PAGE_SIZE, safeCurrentPage * PAGE_SIZE);

  // Reset page on search
  useEffect(() => { setPage(1); }, [searchQuery]);

  // Open add modal — initialise form with empty values keyed by column key
  const openAddModal = () => {
    const initial = {};
    normalizedColumns.forEach(col => {
      if (!isIdField(col)) initial[col.key] = col.defaultValue ?? '';
    });
    setFormData(initial);
    setIsAddModalOpen(true);
  };

  // Build API payload from formData
  const buildPayload = () => {
    const payload = {};
    normalizedColumns.forEach(col => {
      if (!isIdField(col) && formData[col.key] !== undefined) {
        payload[col.key] = formData[col.key];
      }
    });
    return payload;
  };

  // Save new record
  const handleAddRecord = async (e) => {
    e.preventDefault();
    const payload = buildPayload();

    if (isApiMode) {
      try {
        const newRecord = await fetchApi(`/resource/${resourceEndpoint}`, {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        setData(prev => [newRecord, ...prev]);
        showToast(`${title} record added successfully!`);
      } catch (err) {
        showToast(`Failed to add record: ${err.message}`, 'error');
        console.error('Failed to add record', err);
      }
    } else {
      setData(prev => [payload, ...prev]);
      showToast(`${title} record added.`);
    }
    setIsAddModalOpen(false);
  };

  // Open edit modal — populate form with existing row values
  const openEditModal = (rowId) => {
    const row = isApiMode ? data.find(r => r._id === rowId) : data[rowId];
    if (!row) return;
    const initial = {};
    normalizedColumns.forEach(col => {
      if (!isIdField(col)) {
        const val = row[col.key];
        // If it's a populated object, take its string display value
        initial[col.key] = (val && typeof val === 'object' && !Array.isArray(val))
          ? (val.name || val.title || val.code || val._id || '')
          : (val ?? '');
      }
    });
    setFormData(initial);
    setSelectedRowId(rowId);
    setIsEditModalOpen(true);
  };

  // Save edited record
  const handleEditRecord = async (e) => {
    e.preventDefault();
    const payload = buildPayload();

    if (isApiMode) {
      try {
        const updatedRecord = await fetchApi(`/resource/${resourceEndpoint}/${selectedRowId}`, {
          method: 'PUT',
          body: JSON.stringify(payload)
        });
        setData(prev => prev.map(r => r._id === selectedRowId ? updatedRecord : r));
        showToast(`${title} record updated successfully!`);
      } catch (err) {
        showToast(`Failed to update record: ${err.message}`, 'error');
        console.error('Failed to edit record', err);
      }
    } else {
      setData(prev => prev.map((r, i) => i === selectedRowId ? { ...r, ...payload } : r));
      showToast(`${title} record updated.`);
    }
    setIsEditModalOpen(false);
  };

  // Open view modal
  const openViewModal = (rowId) => {
    setSelectedRowId(rowId);
    setIsViewModalOpen(true);
  };

  // Delete record
  const handleDeleteRecord = async (rowId) => {
    if (!window.confirm(`Are you sure you want to delete this ${title} record?`)) return;
    if (isApiMode) {
      try {
        await fetchApi(`/resource/${resourceEndpoint}/${rowId}`, { method: 'DELETE' });
        setData(prev => prev.filter(r => r._id !== rowId));
        showToast(`${title} record deleted.`, 'warning');
      } catch (err) {
        showToast(`Failed to delete: ${err.message}`, 'error');
        console.error('Failed to delete record', err);
      }
    } else {
      setData(prev => prev.filter((_, i) => i !== rowId));
      showToast(`${title} record deleted.`, 'warning');
    }
  };

  // Toggle active/inactive status
  const handleToggleStatus = async (rowId) => {
    const row = isApiMode ? data.find(r => r._id === rowId) : data[rowId];
    if (!row) return;

    if (isApiMode) {
      try {
        const updatedRow = await fetchApi(`/resource/${resourceEndpoint}/${rowId}/toggle-status`, { method: 'PATCH' });
        setData(prev => prev.map(r => r._id === rowId ? updatedRow : r));
      } catch (err) {
        console.error('Failed to toggle status', err);
      }
    }
  };

  const getStatusBadge = (val) => {
    const s = String(val || '').toLowerCase();
    const isActive = ['active', 'uploaded', 'published', 'approved', 'verified', 'confirmed', 'closed', 'in stock', 'available', 'all done'].includes(s);
    const isWarning = ['pending', 'draft', 'follow-up', 'low stock', 'in progress', 'provisional', 'assigned'].includes(s);
    const cls = isActive ? 'badge-success' : isWarning ? 'badge-warning' : 'badge-danger';
    return <span className={`badge ${cls}`}>{val}</span>;
  };

  // Shared form renderer for Add and Edit modals
  const renderFormFields = () =>
    normalizedColumns.map((col) => {
      if (isIdField(col)) return null;
      const val = formData[col.key] ?? '';
      const onChange = (v) => setFormData(prev => ({ ...prev, [col.key]: v }));
      return (
        <div key={col.key}>
          <label className="input-label">{col.label}</label>
          {col.type === 'select' ? (
            <select
              required={!col.optional}
              value={val}
              onChange={e => onChange(e.target.value)}
              className="input-field"
            >
              <option value="" disabled>Select {col.label}</option>
              {(col.options || []).map(opt => (
                <option key={opt?.value ?? opt} value={opt?.value ?? opt}>
                  {opt?.label ?? opt}
                </option>
              ))}
            </select>
          ) : col.type === 'textarea' ? (
            <textarea
              value={val}
              onChange={e => onChange(e.target.value)}
              className="input-field"
              rows={3}
              placeholder={`Enter ${col.label.toLowerCase()}...`}
            />
          ) : col.type === 'file' ? (
            <input
              type="file"
              className="input-field"
              onChange={e => onChange(e.target.files[0]?.name || '')}
            />
          ) : (
            <input
              type={col.type === 'number' ? 'number' : col.type === 'date' ? 'date' : col.type === 'time' ? 'time' : 'text'}
              required={!col.optional}
              value={val}
              onChange={e => onChange(e.target.value)}
              className="input-field"
              placeholder={`Enter ${col.label.toLowerCase()}...`}
            />
          )}
        </div>
      );
    });

  const viewRow = selectedRowId !== null
    ? (isApiMode ? data.find(r => r._id === selectedRowId) : data[selectedRowId])
    : null;

  return (
    <div className="space-y-5">
      {/* Toast */}
      {toast && (
        <div
          className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl text-xs font-semibold shadow-xl flex items-center gap-2 animate-fade-in"
          style={{
            background: toast.type === 'error' ? 'rgba(239,68,68,0.15)' : toast.type === 'warning' ? 'rgba(245,158,11,0.15)' : 'rgba(16,185,129,0.15)',
            border: `1px solid ${toast.type === 'error' ? 'rgba(239,68,68,0.3)' : toast.type === 'warning' ? 'rgba(245,158,11,0.3)' : 'rgba(16,185,129,0.3)'}`,
            color: toast.type === 'error' ? '#f87171' : toast.type === 'warning' ? '#fbbf24' : '#34d399',
          }}
        >
          {toast.type === 'error' ? <X className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
          {toast.message}
        </div>
      )}

      {/* Table Header Row */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div className="flex items-center gap-3">
          {Icon && (
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(109,40,217,0.3))', border: '1px solid rgba(124,58,237,0.2)' }}
            >
              <Icon className={`w-4 h-4 ${iconColor}`} />
            </div>
          )}
          <div>
            <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{title}</h3>
            {description && <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{description}</p>}
            <p className="text-[10px]" style={{ color: '#475569' }}>
              {filteredData.length} {filteredData.length === 1 ? 'record' : 'records'} found
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isApiMode && (
            <button
              onClick={fetchData}
              title="Refresh"
              className="btn btn-ghost btn-icon"
              disabled={isLoading}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          )}
          {addLabel && (
            <button onClick={openAddModal} className="btn btn-primary">
              <Plus className="w-3.5 h-3.5" /> {addLabel}
            </button>
          )}
        </div>
      </div>

      {/* Main Table Panel */}
      <div className="glass-panel overflow-hidden">
        {/* Search Bar */}
        <div
          className="flex items-center gap-3 px-4 py-3"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(10,15,30,0.4)' }}
        >
          <Search className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#475569' }} />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={`Search ${title.toLowerCase()}...`}
            className="bg-transparent text-xs outline-none flex-1"
            style={{ color: 'var(--text-primary)' }}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} style={{ color: '#475569' }}>
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-8 flex flex-col gap-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="skeleton h-10 rounded-xl w-full" />
              ))}
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  {normalizedColumns.map(col => (
                    <th key={col.key}>{col.label}</th>
                  ))}
                  <th style={{ textAlign: 'right', paddingRight: '1.5rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pagedData.length === 0 ? (
                  <tr>
                    <td colSpan={normalizedColumns.length + 1} style={{ textAlign: 'center', padding: '3rem', color: '#334155' }}>
                      <div className="flex flex-col items-center gap-2">
                        <AlertCircle className="w-8 h-8" style={{ color: '#1e293b' }} />
                        <p className="text-xs font-semibold" style={{ color: '#475569' }}>
                          {searchQuery ? `No results for "${searchQuery}"` : `No ${title} records yet. Click "${addLabel}" to add one.`}
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  pagedData.map((row, index) => {
                    const rowId = isApiMode ? row._id : index;
                    return (
                      <tr key={rowId} className="group">
                        {normalizedColumns.map((col, j) => {
                          const rawVal = row[col.key];
                          const cell = renderCell(rawVal);
                          const isStatusCell = j === statusColIndex;

                          if (isStatusCell) {
                            return <td key={col.key}>{getStatusBadge(rawVal)}</td>;
                          }
                          return (
                            <td key={col.key} style={{
                              color: j === 0 ? '#fbbf24' : j === 1 ? 'var(--text-primary)' : 'var(--text-muted)',
                              fontFamily: j === 0 ? "'JetBrains Mono', monospace" : undefined,
                              fontWeight: j === 0 ? 600 : j === 1 ? 500 : undefined,
                              maxWidth: '200px',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}>
                              {cell}
                            </td>
                          );
                        })}

                        {/* Action buttons */}
                        <td style={{ textAlign: 'right', paddingRight: '1rem' }}>
                          <div className="flex justify-end gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => openViewModal(rowId)}
                              title="View Details"
                              className="btn btn-ghost btn-icon"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => openEditModal(rowId)}
                              title="Edit Record"
                              className="btn btn-ghost btn-icon"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            {statusColIndex !== -1 && (
                              <button
                                onClick={() => handleToggleStatus(rowId)}
                                title="Toggle Status"
                                className="btn btn-ghost btn-icon"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteRecord(rowId)}
                              title="Delete Record"
                              className="btn btn-danger btn-icon"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          )}
        </div>

        {/* Footer with Pagination */}
        {filteredData.length > 0 && (
          <div
            className="px-4 py-3 flex items-center justify-between"
            style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
          >
            <p className="text-[10px]" style={{ color: '#475569' }}>
              Showing {Math.min((safeCurrentPage - 1) * PAGE_SIZE + 1, filteredData.length)}–{Math.min(safeCurrentPage * PAGE_SIZE, filteredData.length)} of {filteredData.length} records
            </p>
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={safeCurrentPage === 1}
                  className="btn btn-ghost btn-icon"
                  style={{ opacity: safeCurrentPage === 1 ? 0.3 : 1 }}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10px] font-semibold" style={{ color: '#64748b' }}>
                  {safeCurrentPage} / {totalPages}
                </span>
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={safeCurrentPage === totalPages}
                  className="btn btn-ghost btn-icon"
                  style={{ opacity: safeCurrentPage === totalPages ? 0.3 : 1 }}
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── ADD MODAL ── */}
      {isAddModalOpen && (
        <div className="modal-overlay">
          <div className="modal-panel">
            <div className="modal-header">
              <h4 className="text-sm font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                <Plus className="w-4 h-4" style={{ color: '#fbbf24' }} /> Add New {title}
              </h4>
              <button onClick={() => setIsAddModalOpen(false)} className="btn btn-ghost btn-icon">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddRecord} className="p-6 space-y-4">
              <div className="max-h-[60vh] overflow-y-auto space-y-3 pr-1">
                {renderFormFields()}
              </div>
              <div className="flex justify-end gap-2 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-ghost">Cancel</button>
                <button type="submit" className="btn btn-primary">Add Record</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── EDIT MODAL ── */}
      {isEditModalOpen && (
        <div className="modal-overlay">
          <div className="modal-panel">
            <div className="modal-header">
              <h4 className="text-sm font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                <Edit2 className="w-4 h-4" style={{ color: '#fbbf24' }} /> Edit {title}
              </h4>
              <button onClick={() => setIsEditModalOpen(false)} className="btn btn-ghost btn-icon">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleEditRecord} className="p-6 space-y-4">
              <div className="max-h-[60vh] overflow-y-auto space-y-3 pr-1">
                {renderFormFields()}
              </div>
              <div className="flex justify-end gap-2 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="btn btn-ghost">Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── VIEW DETAIL MODAL ── */}
      {isViewModalOpen && viewRow && (
        <div className="modal-overlay">
          <div className="modal-panel">
            <div className="modal-header">
              <h4 className="text-sm font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                <Eye className="w-4 h-4" style={{ color: '#fbbf24' }} /> Record Details
              </h4>
              <button onClick={() => setIsViewModalOpen(false)} className="btn btn-ghost btn-icon">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3 max-h-[60vh] overflow-y-auto">
              {normalizedColumns.map(col => (
                <div key={col.key} className="flex flex-col pb-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span className="input-label">{col.label}</span>
                  <span className="text-xs font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                    {renderCell(viewRow[col.key])}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-end px-6 pb-5">
              <button onClick={() => setIsViewModalOpen(false)} className="btn btn-primary">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
