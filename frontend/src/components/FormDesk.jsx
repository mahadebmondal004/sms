import React from 'react';
import InteractiveTable from './InteractiveTable';
import { PenTool } from 'lucide-react';

export default function FormDesk({ selectedBranch }) {
  const formViews = [
    {
      id: 'form-builder',
      title: 'Form Builder',
      icon: PenTool,
      description: 'Create and manage dynamic custom forms',
      resourceEndpoint: 'form/Form',
      columns: [
        'name',
        'summary',
        { label: 'Due Date', type: 'date', key: 'dueDate' },
        { label: 'Target Students', type: 'select', key: 'studentAudienceType', options: ['everyone', 'division_wise', 'course_wise', 'batch_wise'] },
        { label: 'Target Employees', type: 'select', key: 'employeeAudienceType', options: ['everyone', 'department_wise', 'designation_wise'] },
        { label: 'Fields Config', type: 'text', key: 'fields' } // Can be extended to a visual JSON builder later
      ]
    },
    {
      id: 'form-submissions',
      title: 'Submissions',
      icon: PenTool,
      description: 'View submitted records for custom forms',
      resourceEndpoint: 'form/FormSubmission',
      columns: [
        { label: 'Form ID', type: 'text', key: 'formId' },
        { label: 'User ID', type: 'text', key: 'userId' },
        { label: 'Submission Data', type: 'text', key: 'data' },
        { label: 'Status', type: 'select', key: 'status', options: ['submitted', 'draft'] }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Form Management</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Build dynamic forms and view responses</p>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {formViews.map(view => (
          <InteractiveTable
            key={view.id}
            title={view.title}
            description={view.description}
            columns={view.columns}
            resourceEndpoint={view.resourceEndpoint}
            selectedBranch={selectedBranch}
          />
        ))}
      </div>
    </div>
  );
}
