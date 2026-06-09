import { Router, Request, Response } from 'express';
import { Employee } from '../models/hr/Employee';
import { LeaveRequest } from '../models/hr/LeaveRequest';
import { Payroll } from '../models/hr/Payroll';

const router = Router();

// 1. Employee Directory
router.post('/employees', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { employeeCode, firstName, lastName, designation, department, dateOfJoining, qualification, experience, epfNumber, panNumber, bankDetails, customFieldsData } = req.body;

    const employee = new Employee({
      tenantId,
      branchId,
      employeeCode,
      firstName,
      lastName,
      designation,
      department,
      dateOfJoining: new Date(dateOfJoining),
      qualification,
      experience,
      epfNumber,
      panNumber,
      bankDetails,
      customFieldsData
    });
    await employee.save();

    return res.status(201).json({ message: 'Employee profile registered successfully!', employee });
  } catch (error: any) {
    console.error('Error creating employee:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Employee code already exists in this branch.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/employees', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const employees = await Employee.find({ tenantId, branchId });
    return res.json({ count: employees.length, employees });
  } catch (error) {
    console.error('Error fetching employees:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 2. Leave Request Workflow
router.post('/leaves', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { requesterId, requesterRole, leaveType, startDate, endDate, isHalfDay, reason } = req.body;
    const leave = new LeaveRequest({
      tenantId,
      branchId,
      requesterId,
      requesterRole,
      leaveType,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      isHalfDay,
      reason,
      status: 'pending'
    });
    await leave.save();

    return res.status(201).json({ message: 'Leave request submitted successfully!', leave });
  } catch (error) {
    console.error('Error submitting leave:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/leaves', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const leaves = await LeaveRequest.find({ tenantId, branchId }).populate('requesterId approverId');
    return res.json({ count: leaves.length, leaves });
  } catch (error) {
    console.error('Error fetching leaves:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 3. Payroll Calculation
router.post('/payrolls', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId, user } = req;
    if (!tenantId || !branchId || !user) return res.status(400).json({ error: 'Unauthenticated context.' });

    const { employeeId, month, year, basicSalary, allowances, deductions } = req.body;

    const totalAllowances = allowances.reduce((acc: number, cur: any) => acc + cur.amount, 0);
    const totalDeductions = deductions.reduce((acc: number, cur: any) => acc + cur.amount, 0);
    const netSalary = basicSalary + totalAllowances - totalDeductions;

    const payroll = new Payroll({
      tenantId,
      branchId,
      employeeId,
      month,
      year,
      basicSalary,
      allowances,
      deductions,
      netSalary,
      status: 'draft',
      processedBy: user.id
    });
    await payroll.save();

    return res.status(201).json({ message: 'Salary ledger sheet compiled successfully!', payroll });
  } catch (error: any) {
    console.error('Error generating payroll:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Payroll sheet already compiled for this employee.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
