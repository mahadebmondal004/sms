import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Package, Tag, ShoppingCart, ArrowLeftRight, RotateCcw, Sliders, BarChart2, Users, Plus, Search
} from 'lucide-react';

const subModules = [
  { id: 'stock-categories', label: 'Stock Categories',   icon: Tag,          desc: 'Organize inventory into categories and groups.' },
  { id: 'stock-items',      label: 'Stock Items',        icon: Package,      desc: 'Manage all inventory items and their quantities.' },
  { id: 'vendors',          label: 'Vendors',            icon: Users,        desc: 'Manage supplier and vendor details.' },
  { id: 'stock-purchases',  label: 'Stock Purchases',    icon: ShoppingCart, desc: 'Record all stock purchase transactions.' },
  { id: 'stock-requisitions', label: 'Stock Requisitions', icon: ArrowLeftRight, desc: 'Manage department-wise stock requests.' },
  { id: 'stock-returns',    label: 'Stock Returns',      icon: RotateCcw,    desc: 'Process and track stock return transactions.' },
  { id: 'stock-transfers',  label: 'Stock Transfers',    icon: ArrowLeftRight, desc: 'Transfer stock between branches or departments.' },
  { id: 'stock-adjustments', label: 'Stock Adjustments', icon: Sliders,     desc: 'Make manual inventory adjustment entries.' },
  { id: 'report-summary',   label: 'Item Summary Report', icon: BarChart2,  desc: 'View stock-wise inventory summary reports.' },
];

import InteractiveTable from './InteractiveTable';

function TableView({ title, icon, iconColor, columns, rows, addLabel }) {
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
  'categories':   () => <TableView title="Stock Categories" icon={Layers} iconColor="text-blue-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Inventory',key:'inventory',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="inventory/StockCategory" addLabel="Add Category" />,
  'items':        () => <TableView title="Stock Items" icon={Package} iconColor="text-violet-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Category',key:'category',type:'text'},{label:'Place',key:'place',type:'text'},{label:'Type',key:'type',type:'text'},{label:'Quantity',key:'quantity',type:'number'},{label:'Unit',key:'unit',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="inventory/StockItem" addLabel="Add Item" />,
  'vendors':      () => <TableView title="Vendor Directory" icon={Users} iconColor="text-green-400" columns={['Vendor ID','Vendor Name','Contact Person','Phone', {label: 'Status', type: 'select', options: ['Active', 'Blacklisted']}]} resourceEndpoint="inventory/Vendor" addLabel="Add Vendor" />,
  'purchases':    () => <TableView title="Purchase Orders" icon={ShoppingCart} iconColor="text-orange-400" columns={[{label:'Inventory',key:'inventory',type:'text'},{label:'Vendor',key:'vendor',type:'text'},{label:'Place',key:'place',type:'text'},{label:'Voucher Number',key:'voucher_number',type:'date'},{label:'Date',key:'date',type:'date'},{label:'Description',key:'description',type:'text'},{label:'Amount',key:'amount',type:'text'}]} resourceEndpoint="inventory/StockPurchase" addLabel="New Purchase" />,
  'requisitions': () => <TableView title="Stock Requisitions" icon={ClipboardList} iconColor="text-yellow-400" columns={[{label:'Inventory',key:'inventory',type:'text'},{label:'Vendor',key:'vendor',type:'text'},{label:'Employee',key:'employee',type:'text'},{label:'Date',key:'date',type:'date'},{label:'Place',key:'place',type:'text'},{label:'Description',key:'description',type:'text'},{label:'Items',key:'items',type:'text'}]} resourceEndpoint="inventory/StockRequisition" addLabel="New Request" />,
  'returns':      () => <TableView title="Stock Returns" icon={RotateCcw} iconColor="text-sky-400" columns={[{label:'Inventory',key:'inventory',type:'text'},{label:'Vendor',key:'vendor',type:'text'},{label:'Place',key:'place',type:'text'},{label:'Voucher Number',key:'voucher_number',type:'text'},{label:'Date',key:'date',type:'date'},{label:'Description',key:'description',type:'text'},{label:'Amount',key:'amount',type:'text'}]} resourceEndpoint="inventory/StockReturn" addLabel="Log Return" />,
  'transfers':    () => <TableView title="Stock Transfers" icon={TrendingUp} iconColor="text-teal-400" columns={[{label:'Date',key:'date',type:'date'},{label:'From Place',key:'from_place',type:'text'},{label:'To Place',key:'to_place',type:'text'},{label:'Description',key:'description',type:'text'},{label:'Items',key:'items',type:'text'}]} resourceEndpoint="inventory/StockTransfer" addLabel="Transfer Stock" />,
  'adjustments':  () => <TableView title="Stock Adjustments" icon={Edit3} iconColor="text-amber-400" columns={[{label:'Date',key:'date',type:'date'},{label:'Place',key:'place',type:'text'},{label:'Description',key:'description',type:'text'},{label:'Items',key:'items',type:'text'}]} resourceEndpoint="inventory/StockAdjustment" addLabel="Add Adjustment" />,
  'report-summary':     () => <TableView title="Inventory Summary Report" icon={BarChart2} iconColor="text-blue-400" columns={[{label:'Category',key:'category',type:'text'},{label:'Total Items',key:'totalItems',type:'text'},{label:'Total Qty',key:'totalQty',type:'text'},{label:'Low Stock Items',key:'lowStockItems',type:'text'},{label:'Total Value',key:'totalValue',type:'text'}]} resourceEndpoint="inventory/ReportSummary" />,
};

export default function InventoryDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Inventory"
      moduleDesc="Manage school inventory, stock items, vendors, purchases and transfers."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
