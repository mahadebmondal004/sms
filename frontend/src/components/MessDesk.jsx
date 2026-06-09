import { useLocationSync } from '../utils/useLocationSync';
import React, { useState } from 'react';
import ModuleHub from './ModuleHub';
import {
  Utensils, BookOpen, User, Plus, Search, Layers
} from 'lucide-react';

const subModules = [
  { id: 'meal-schedules', label: 'Meal Schedules',      icon: Utensils,   desc: 'Configure weekly breakfast, lunch, and dinner menus.' },
  { id: 'menu-planning',  label: 'Menu Planning',       icon: BookOpen,   desc: 'Plan and balance nutritional guidelines for student diets.' },
  { id: 'canteen-ledger', label: 'Canteen Accounts',    icon: User,       desc: 'Track student meal coupons and canteen ledger accounts.' },
  { id: 'food-inventory', label: 'Food Inventory',      icon: Layers,     desc: 'Manage raw grain supplies, storage, and food stock.' },
];

import InteractiveTable from './InteractiveTable';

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
  'meal-schedules': () => <TableView title="Meal Schedules" icon={Utensils} iconColor="text-blue-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Type',key:'type',type:'text'},{label:'Start Time',key:'startTime',type:'text'},{label:'End Time',key:'endTime',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="mess/MealType" addLabel="Configure Meal" />,
  'menu-planning':  () => <TableView title="Menu Planning" icon={BookOpen} iconColor="text-violet-400" columns={[{label:'Code',key:'code',type:'text'},{label:'Plan Name',key:'planName',type:'text'},{label:'Diet Type',key:'dietType',type:'text'},{label:'Calories',key:'calories',type:'text'},{label:'Status',key:'status',type:'text'}]} resourceEndpoint="mess/MessMenu" addLabel="Add Plan" />,
  'canteen-ledger': () => <TableView title="Canteen Accounts" icon={User} iconColor="text-green-400" columns={[{label:'ID',key:'id',type:'text'},{label:'Student Name',key:'studentName',type:'text'},{label:'Coupon Balance',key:'couponBalance',type:'text'},{label:'Last Transaction',key:'lastTransaction',type:'text'},{label:'Status',key:'status',type:'text'}]} resourceEndpoint="finance/StudentAccount" addLabel="Recharge Coupon" />,
  'food-inventory': () => <TableView title="Food Inventory" icon={Layers} iconColor="text-yellow-400" columns={[{label:'Name',key:'name',type:'text'},{label:'Code',key:'code',type:'text'},{label:'Category',key:'category',type:'text'},{label:'Place',key:'place',type:'text'},{label:'Type',key:'type',type:'text'},{label:'Quantity',key:'quantity',type:'number'},{label:'Unit',key:'unit',type:'text'},{label:'Description',key:'description',type:'text'}]} resourceEndpoint="inventory/StockItem" addLabel="Purchase Raw Stock" />,
};

export default function MessDesk({ selectedBranch }) {
  const [activeSubModule, setActiveSubModule] = useLocationSync(null, 1);
  const View = activeSubModule ? subModuleViews[activeSubModule] : null;

  return (
    <ModuleHub
      moduleName="Mess & Canteen"
      moduleDesc="Plan student menus, manage food inventory, and audit coupon accounts."
      subModules={subModules}
      activeSubModule={activeSubModule}
      onSelectSubModule={setActiveSubModule}
    >
      {View ? <View /> : null}
    </ModuleHub>
  );
}
