import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  BookOpen, Book, Plus as PlusIcon, FileText, RefreshCw, BarChart2, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'books',            label: 'Books',              icon: Book,        desc: 'Manage all book catalog entries in the library.' },
  { id: 'book-additions',   label: 'Book Additions',     icon: PlusIcon,    desc: 'Record new book arrivals and additions to stock.' },
  { id: 'book-copies',      label: 'Book Copies',        icon: BookOpen,    desc: 'Track individual copies of books with status.' },
  { id: 'transactions',     label: 'Issue / Return',     icon: RefreshCw,   desc: 'Issue books to students and process returns.' },
  { id: 'book-wise-txn',    label: 'Book-Wise Transactions', icon: FileText, desc: 'View all transactions for a specific book.' },
  { id: 'report-borrowers', label: 'Top Borrowers Report', icon: BarChart2, desc: 'See who borrows the most books each month.' },
  { id: 'report-books',     label: 'Top Books Report',   icon: BarChart2,   desc: 'View most frequently borrowed books report.' },
];

import InteractiveTable from './InteractiveTable';

function TableView({ title, icon, iconColor, columns, resourceEndpoint, addLabel }) {
  return (
    <InteractiveTable
      title={title}
      icon={icon}
      iconColor={iconColor}
      columns={columns}
      resourceEndpoint={resourceEndpoint}
      addLabel={addLabel}
    />
  );
}

const subModuleViews = {
  'books':            () => <TableView title="Books Catalog" icon={Book} iconColor="text-blue-400" columns={[{label:'Title',key:'title',type:'text'},{label:'Author',key:'author',type:'text'},{label:'Publisher',key:'publisher',type:'text'},{label:'Language',key:'language',type:'text'},{label:'Topic',key:'topic',type:'text'},{label:'Category',key:'category',type:'text'},{label:'Sub Title',key:'sub_title',type:'text'},{label:'Subject',key:'subject',type:'text'},{label:'Year Published',key:'year_published',type:'text'},{label:'Volume',key:'volume',type:'text'},{label:'Isbn Number',key:'isbn_number',type:'text'},{label:'Call Number',key:'call_number',type:'text'},{label:'Edition',key:'edition',type:'text'},{label:'Type',key:'type',type:'text'},{label:'Page',key:'page',type:'number'},{label:'Price',key:'price',type:'number'},{label:'Summary',key:'summary',type:'text'}]} resourceEndpoint="library/Book" addLabel="Add Book" />,
  'book-additions':   () => <TableView title="Book Additions" icon={PlusIcon} iconColor="text-violet-400" columns={[{label:'Date',key:'date',type:'date'},{label:'Copies',key:'copies',type:'text'},{label:'Remarks',key:'remarks',type:'text'}]} resourceEndpoint="library/BookAddition" addLabel="Record Addition" />,
  'book-copies':      () => <TableView title="Book Copies" icon={BookOpen} iconColor="text-green-400" columns={[{label:'Copy ID',key:'copyId',type:'text'},{label:'Book Title',key:'bookTitle',type:'text'},{label:'Condition',key:'condition',type:'text'},{label:'Location',key:'location',type:'text'},{label:'Status',key:'status',type:'text'}]} resourceEndpoint="library/BookCopy" />,
  'transactions':     () => <TableView title="Issue / Return Register" icon={RefreshCw} iconColor="text-orange-400" columns={[{label:'Issue ID',key:'issueId',type:'text'},{label:'Student / Staff',key:'studentStaff',type:'text'},{label:'Book Title',key:'bookTitle',type:'text'},{label:'Issue Date',key:'issueDate',type:'text'},{label:'Due Date',key:'dueDate',type:'text'},{label:'Status',key:'status',type:'text'}]} resourceEndpoint="library/BookTransaction" addLabel="Issue Book" />,
  'book-wise-txn':    () => <TableView title="Book-Wise Transactions" icon={FileText} iconColor="text-yellow-400" columns={[{label:'Book Title',key:'bookTitle',type:'text'},{label:'Accession No',key:'accessionNo',type:'text'},{label:'Total Issues',key:'totalIssues',type:'text'},{label:'Currently Issued',key:'currentlyIssued',type:'text'},{label:'Last Issue',key:'lastIssue',type:'text'}]} resourceEndpoint="library/BookWiseTransaction" />,
  'report-borrowers': () => <TableView title="Top Borrowers Report" icon={BarChart2} iconColor="text-sky-400" columns={[{label:'Rank',key:'rank',type:'text'},{label:'Student / Staff',key:'borrower',type:'text'},{label:'Books Borrowed',key:'booksBorrowed',type:'text'},{label:'Last Month',key:'lastMonth',type:'text'},{label:'Avg Duration',key:'avgDuration',type:'text'},{label:'Status',key:'status',type:'text'}]} resourceEndpoint="library/ReportTopBorrowers" />,
  'report-books':     () => <TableView title="Top Borrowed Books Report" icon={BarChart2} iconColor="text-teal-400" columns={[{label:'Rank',key:'rank',type:'text'},{label:'Book Title',key:'bookTitle',type:'text'},{label:'Author',key:'author',type:'text'},{label:'Times Borrowed',key:'timesBorrowed',type:'text'},{label:'Rating',key:'rating',type:'text'}]} resourceEndpoint="library/ReportTopBooks" />,
};

export default function LibraryDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Library"
      moduleDesc="Manage library books, issue/return transactions, and borrowing reports."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
