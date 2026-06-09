import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Tenant } from '../models/Tenant';
import { Branch } from '../models/Branch';
import { User } from '../models/User';
import { Student } from '../models/Student';
import { Session } from '../models/academic/Session';
import { Course } from '../models/academic/Course';
import { Batch } from '../models/academic/Batch';
import { Subject } from '../models/academic/Subject';
import { FeeComponent } from '../models/finance/FeeComponent';
import { FeeStructure } from '../models/finance/FeeStructure';
import { Transaction } from '../models/finance/Transaction';
import { Exam } from '../models/exam/Exam';
import { OnlineExam } from '../models/exam/OnlineExam';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_sms_tenant';

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB database...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected. Clearing existing database collections...');

    // Clear old data
    await Tenant.deleteMany({});
    await Branch.deleteMany({});
    await User.deleteMany({});
    await Student.deleteMany({});
    await Session.deleteMany({});
    await Course.deleteMany({});
    await Batch.deleteMany({});
    await Subject.deleteMany({});
    await FeeComponent.deleteMany({});
    await FeeStructure.deleteMany({});
    await Transaction.deleteMany({});
    await Exam.deleteMany({});
    await OnlineExam.deleteMany({});

    console.log('Database cleared. Beginning seeding of SaaS Enterprise...');

    // 1. Seed Tenant (School Society)
    const dpsTenant = new Tenant({
      name: 'Delhi Public School Society',
      slug: 'dps',
      status: 'active',
      plan: 'enterprise',
      branding: {
        primaryColor: '#8b5cf6',
        secondaryColor: '#ec4899'
      },
      subscriptionExpiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 Year subscription
      customFieldsConfig: {
        student: [
          { label: 'Blood Group', fieldType: 'text', required: true },
          { label: 'Bus Route Stoppage', fieldType: 'dropdown', options: ['Stop A - Sector 12', 'Stop B - Crossing Mall', 'Stop C - Central Arcade'], required: false },
          { label: 'Parent Profession', fieldType: 'text', required: false }
        ],
        employee: [
          { label: 'EPF Number', fieldType: 'text', required: true }
        ]
      }
    });
    await dpsTenant.save();
    console.log('Tenant "Delhi Public School Society" seeded.');

    // 2. Seed Branches (DPS East, DPS West, DPS North)
    const branchEast = new Branch({
      tenantId: dpsTenant._id,
      name: 'DPS East Campus',
      code: 'DPSE',
      address: { street: '12 Outer Ring Road', city: 'East Delhi', state: 'Delhi', zip: '110001', country: 'India' },
      timezone: 'Asia/Kolkata',
      currency: 'INR',
      settings: { smsEnabled: true, whatsappEnabled: false, emailVerificationRequired: true }
    });
    await branchEast.save();

    const branchWest = new Branch({
      tenantId: dpsTenant._id,
      name: 'DPS West Campus',
      code: 'DPSW',
      address: { street: '45 West Avenue', city: 'West Delhi', state: 'Delhi', zip: '110018', country: 'India' },
      timezone: 'Asia/Kolkata',
      currency: 'INR',
      settings: { smsEnabled: false, whatsappEnabled: false, emailVerificationRequired: true }
    });
    await branchWest.save();
    console.log('Branches "DPS East" and "DPS West" seeded.');

    // 3. Seed Users (Tenant Admin and Branch Staff)
    const tenantAdmin = new User({
      tenantId: dpsTenant._id,
      email: 'admin@dpssociety.com',
      password: 'AdminPassword2026', // Raw for demo, hash in prod
      role: 'tenant_admin',
      status: 'active',
      branches: [branchEast._id, branchWest._id]
    });
    await tenantAdmin.save();

    const cashierEast = new User({
      tenantId: dpsTenant._id,
      email: 'cashier.east@dps.com',
      password: 'CashierEast2026',
      role: 'accountant',
      status: 'active',
      branches: [branchEast._id]
    });
    await cashierEast.save();

    const teacherEast = new User({
      tenantId: dpsTenant._id,
      email: 'teacher.east@dps.com',
      password: 'TeacherEast2026',
      role: 'teacher',
      status: 'active',
      branches: [branchEast._id]
    });
    await teacherEast.save();
    console.log('Users (Admin, Cashier, Teacher) seeded.');

    // 4. Seed Academic Sessions
    const session = new Session({
      tenantId: dpsTenant._id,
      name: '2026-2027',
      startDate: new Date('2026-04-01'),
      endDate: new Date('2027-03-31'),
      isDefault: true,
      status: 'active'
    });
    await session.save();
    console.log('Academic Session "2026-2027" seeded.');

    // 5. Seed Courses (Grade 9 & Grade 10)
    const course9 = new Course({
      tenantId: dpsTenant._id,
      name: 'Grade 9',
      code: 'G09',
      status: 'active'
    });
    await course9.save();

    const course10 = new Course({
      tenantId: dpsTenant._id,
      name: 'Grade 10',
      code: 'G10',
      status: 'active'
    });
    await course10.save();
    console.log('Courses (Grade 9 & 10) seeded.');

    // 6. Seed Batches (Grade 10 - Section A & Section B)
    const batch10A = new Batch({
      tenantId: dpsTenant._id,
      branchId: branchEast._id,
      courseId: course10._id,
      name: 'Section A',
      code: 'G10-A',
      maxCapacity: 35,
      mentorId: teacherEast._id,
      status: 'active'
    });
    await batch10A.save();

    const batch10B = new Batch({
      tenantId: dpsTenant._id,
      branchId: branchEast._id,
      courseId: course10._id,
      name: 'Section B',
      code: 'G10-B',
      maxCapacity: 35,
      status: 'active'
    });
    await batch10B.save();
    console.log('Batches "G10-A" and "G10-B" seeded for East Campus.');

    // 7. Seed Subjects
    const subMath = new Subject({
      tenantId: dpsTenant._id,
      name: 'Mathematics',
      code: 'MTH10',
      type: 'compulsory',
      status: 'active'
    });
    await subMath.save();

    const subScience = new Subject({
      tenantId: dpsTenant._id,
      name: 'Science',
      code: 'SCI10',
      type: 'compulsory',
      status: 'active'
    });
    await subScience.save();
    console.log('Subjects (Math, Science) seeded.');

    // 8. Seed Students with Dynamic Custom Fields Map
    const student1 = new Student({
      tenantId: dpsTenant._id,
      branchId: branchEast._id,
      admissionNumber: 'ADM-2026-001',
      firstName: 'Aarav',
      lastName: 'Sharma',
      dateOfBirth: new Date('2011-05-15'),
      gender: 'male',
      courseId: course10._id.toString(),
      batchId: batch10A._id.toString(),
      guardian: { name: 'Ramesh Sharma', relation: 'Father', phone: '9876543210', email: 'ramesh.sharma@gmail.com' },
      status: 'active',
      customFieldsData: new Map([
        ['Blood Group', 'O+'],
        ['Bus Route Stoppage', 'Stop A - Sector 12'],
        ['Parent Profession', 'Software Engineer']
      ])
    });
    await student1.save();

    const student2 = new Student({
      tenantId: dpsTenant._id,
      branchId: branchEast._id,
      admissionNumber: 'ADM-2026-002',
      firstName: 'Ananya',
      lastName: 'Iyer',
      dateOfBirth: new Date('2011-09-22'),
      gender: 'female',
      courseId: course10._id.toString(),
      batchId: batch10A._id.toString(),
      guardian: { name: 'Suresh Iyer', relation: 'Father', phone: '9823456789' },
      status: 'active',
      customFieldsData: new Map([
        ['Blood Group', 'A+'],
        ['Bus Route Stoppage', 'Stop B - Crossing Mall']
      ])
    });
    await student2.save();
    console.log('Students Aarav and Ananya enrolled and seeded with dynamic attributes map.');

    // 9. Seed Fee Components and structures
    const feeTuition = new FeeComponent({
      tenantId: dpsTenant._id,
      name: 'Tuition Fee',
      code: 'TUIT',
      description: 'Monthly core educational fee'
    });
    await feeTuition.save();

    const feeTransport = new FeeComponent({
      tenantId: dpsTenant._id,
      name: 'Transport Fee',
      code: 'TRAN',
      description: 'Monthly campus transit cost'
    });
    await feeTransport.save();

    const feeStructure = new FeeStructure({
      tenantId: dpsTenant._id,
      branchId: branchEast._id,
      name: 'Grade 10 General Fee Structure',
      components: [
        { componentId: feeTuition._id, amount: 2500 },
        { componentId: feeTransport._id, amount: 800 }
      ],
      installments: [
        { name: 'Term 1 Installment', percentage: 50, dueDate: new Date('2026-04-15') },
        { name: 'Term 2 Installment', percentage: 50, dueDate: new Date('2026-10-15') }
      ],
      status: 'active'
    });
    await feeStructure.save();
    console.log('Fee Components & Structure successfully seeded.');

    // 10. Seed transactions inside the ledger
    const tx1 = new Transaction({
      tenantId: dpsTenant._id,
      branchId: branchEast._id,
      voucherNumber: 'VCH-2026-1001',
      type: 'credit',
      category: 'Tuition Fee Collection',
      amount: 1250,
      paymentMethod: 'gateway',
      referenceDetails: 'pay_txn_897123',
      description: 'Term 1 partial fee received for Aarav Sharma',
      date: new Date(),
      cashierId: cashierEast._id
    });
    await tx1.save();

    const tx2 = new Transaction({
      tenantId: dpsTenant._id,
      branchId: branchEast._id,
      voucherNumber: 'VCH-2026-1002',
      type: 'debit',
      category: 'Office Supplies Purchase',
      amount: 450,
      paymentMethod: 'cash',
      description: 'A4 printing sheet box collection',
      date: new Date(),
      cashierId: cashierEast._id
    });
    await tx2.save();
    console.log('Cash Ledger Transactions seeded.');

    console.log('----------------------------------------------------');
    console.log('ALL SAAS ENTERPRISE SEED DATA LOADED SUCCESSFULLY!');
    console.log('Active Tenant Slug: /dps');
    console.log('Primary Branch Code: DPSE');
    console.log('Admin Email: admin@dpssociety.com');
    console.log('Admin Password: AdminPassword2026');
    console.log('----------------------------------------------------');

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
    process.exit(0);
  } catch (error) {
    console.error('Fatal error during database seeding:', error);
    process.exit(1);
  }
}

seedDatabase();
