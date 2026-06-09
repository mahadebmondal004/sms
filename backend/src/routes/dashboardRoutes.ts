import { Router, Request, Response } from 'express';
import { Student } from '../models/Student';
import { Employee } from '../models/hr/Employee';
import { Transaction } from '../models/finance/Transaction';
import { Batch } from '../models/academic/Batch';

const router = Router();

// 1. Unified Dashboard Stats Counters
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    // Aggregate Student metrics
    const totalStudents = await Student.countDocuments({ tenantId, branchId });
    const activeStudents = await Student.countDocuments({ tenantId, branchId, status: 'active' });
    const provisionalStudents = await Student.countDocuments({ tenantId, branchId, status: 'provisional' });

    // Aggregate Employee metrics
    const totalEmployees = await Employee.countDocuments({ tenantId, branchId });
    const activeEmployees = await Employee.countDocuments({ tenantId, branchId, status: 'active' });

    // Aggregate Cash flow credits & debits
    const transactions = await Transaction.find({ tenantId, branchId });
    let totalCredits = 0;
    let totalDebits = 0;
    
    transactions.forEach(tx => {
      if (tx.type === 'credit') totalCredits += tx.amount;
      else totalDebits += tx.amount;
    });

    return res.json({
      students: {
        total: totalStudents,
        active: activeStudents,
        provisional: provisionalStudents
      },
      employees: {
        total: totalEmployees,
        active: activeEmployees
      },
      finance: {
        totalCredits,
        totalDebits,
        netCashFlow: totalCredits - totalDebits
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 2. Transaction Flow Chart Data (Monthly credit vs debit trends)
router.get('/transaction-chart', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const txs = await Transaction.find({ tenantId, branchId });
    
    // Group transaction summaries by month names
    const monthlySummary: Record<string, { credit: number; debit: number }> = {};
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    // Initialize all months
    months.forEach(m => {
      monthlySummary[m] = { credit: 0, debit: 0 };
    });

    txs.forEach(tx => {
      const monthIndex = new Date(tx.date).getMonth();
      const monthName = months[monthIndex];
      
      if (tx.type === 'credit') {
        monthlySummary[monthName].credit += tx.amount;
      } else {
        monthlySummary[monthName].debit += tx.amount;
      }
    });

    // Format chart payload
    const chartData = Object.entries(monthlySummary).map(([month, data]) => ({
      name: month,
      credits: data.credit,
      debits: data.debit
    }));

    return res.json({ chartData });
  } catch (error) {
    console.error('Error fetching transaction chart data:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 3. Celebrations Service (Find birthdays matching today for students & staff)
router.get('/celebrations', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const today = new Date();
    const currentMonth = today.getMonth() + 1; // 1-12
    const currentDay = today.getDate();

    // Query students having birthdays today
    // MongoDB aggregation to project month and day
    const birthdayStudents = await Student.aggregate([
      {
        $match: {
          tenantId,
          branchId,
          status: 'active'
        }
      },
      {
        $project: {
          firstName: 1,
          lastName: 1,
          admissionNumber: 1,
          month: { $month: '$dateOfBirth' },
          day: { $dayOfMonth: '$dateOfBirth' }
        }
      },
      {
        $match: {
          month: currentMonth,
          day: currentDay
        }
      }
    ]);

    // Query employees having birthdays today
    const birthdayEmployees = await Employee.aggregate([
      {
        $match: {
          tenantId,
          branchId,
          status: 'active'
        }
      },
      {
        $project: {
          firstName: 1,
          lastName: 1,
          employeeCode: 1,
          designation: 1,
          month: { $month: '$dateOfJoining' }, // Work Anniversaries matching
          day: { $dayOfMonth: '$dateOfJoining' }
        }
      },
      {
        $match: {
          month: currentMonth,
          day: currentDay
        }
      }
    ]);

    return res.json({
      birthdays: birthdayStudents.map(s => ({
        type: 'student',
        name: `${s.firstName} ${s.lastName}`,
        code: s.admissionNumber
      })),
      anniversaries: birthdayEmployees.map(e => ({
        type: 'employee',
        name: `${e.firstName} ${e.lastName}`,
        code: e.employeeCode,
        detail: e.designation
      }))
    });
  } catch (error) {
    console.error('Error fetching celebrations:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
