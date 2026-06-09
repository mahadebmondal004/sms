import { Router, Request, Response } from 'express';
import { FeeComponent } from '../models/finance/FeeComponent';
import { FeeStructure } from '../models/finance/FeeStructure';
import { Transaction } from '../models/finance/Transaction';
import { DayClosure } from '../models/finance/DayClosure';

const router = Router();

// 1. Fee Component Definition
router.post('/fee-components', async (req: Request, res: Response) => {
  try {
    const { tenantId } = req;
    if (!tenantId) return res.status(400).json({ error: 'Tenant context is missing.' });

    const { name, code, description } = req.body;
    const component = new FeeComponent({
      tenantId,
      name,
      code: code.toUpperCase(),
      description
    });
    await component.save();

    return res.status(201).json({ message: 'Fee Head Component registered!', component });
  } catch (error: any) {
    console.error('Error creating fee component:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Fee component code already registered.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 2. Fee Structure Manager
router.post('/fee-structures', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { name, components, installments } = req.body;
    const structure = new FeeStructure({
      tenantId,
      branchId,
      name,
      components,
      installments
    });
    await structure.save();

    return res.status(201).json({ message: 'Fee Structure configured successfully!', structure });
  } catch (error) {
    console.error('Error creating fee structure:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 3. Counter Collections desk
router.post('/transactions', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId, user } = req;
    if (!tenantId || !branchId || !user) return res.status(400).json({ error: 'Unauthenticated context.' });

    const { voucherNumber, type, category, amount, paymentMethod, referenceDetails, description } = req.body;
    
    // Check if the current date is locked by a Day Closure
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const lockedDay = await DayClosure.findOne({
      tenantId,
      branchId,
      closedDate: { $gte: todayStart },
      status: 'locked'
    });
    if (lockedDay) {
      return res.status(403).json({ error: 'Ledger locked! Cashier cannot process transactions after Day Closure.' });
    }

    const transaction = new Transaction({
      tenantId,
      branchId,
      voucherNumber,
      type,
      category,
      amount,
      paymentMethod,
      referenceDetails,
      description,
      cashierId: user.id
    });
    await transaction.save();

    return res.status(201).json({ message: 'Transaction logged in Day Book!', transaction });
  } catch (error: any) {
    console.error('Error recording transaction:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Voucher number already exists in this branch.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 4. Day Closure Counter Lock
router.post('/day-closure', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId, user } = req;
    if (!tenantId || !branchId || !user) return res.status(400).json({ error: 'Unauthenticated context.' });

    const { closedDate, openingBalance, closingBalance, differenceAmount, remarks } = req.body;

    // Fetch credits & debits for the day
    const startOfDay = new Date(closedDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(closedDate);
    endOfDay.setHours(23, 59, 59, 999);

    const txs = await Transaction.find({
      tenantId,
      branchId,
      date: { $gte: startOfDay, $lte: endOfDay }
    });

    let totalCredits = 0;
    let totalDebits = 0;
    txs.forEach(tx => {
      if (tx.type === 'credit') totalCredits += tx.amount;
      else totalDebits += tx.amount;
    });

    const closure = new DayClosure({
      tenantId,
      branchId,
      closedDate: startOfDay,
      openingBalance,
      totalCredits,
      totalDebits,
      closingBalance,
      differenceAmount,
      remarks,
      cashierId: user.id,
      status: 'locked'
    });
    await closure.save();

    // Lock all the transactions for this day
    await Transaction.updateMany(
      { tenantId, branchId, date: { $gte: startOfDay, $lte: endOfDay } },
      { dayClosureId: closure._id }
    );

    return res.status(201).json({ message: 'Day Closure locked successfully! Counter logs finalized.', closure });
  } catch (error) {
    console.error('Error running day closure:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
