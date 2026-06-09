import { Router, Request, Response } from 'express';
import { Book } from '../models/logistics/Book';
import { BookIssue } from '../models/logistics/BookIssue';
import { Vehicle } from '../models/logistics/Vehicle';
import { StockItem } from '../models/logistics/StockItem';
import { StockRequisition } from '../models/logistics/StockRequisition';

const router = Router();

// 1. Library catalog Manager
router.post('/books', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { title, author, isbn, barcode, category, shelfLocation, price } = req.body;
    const book = new Book({
      tenantId,
      branchId,
      title,
      author,
      isbn,
      barcode,
      category,
      shelfLocation,
      price
    });
    await book.save();

    return res.status(201).json({ message: 'Book catalog volume saved successfully!', book });
  } catch (error: any) {
    console.error('Error creating book:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Book Barcode already registered.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.post('/books/issue', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId, user } = req;
    if (!tenantId || !branchId || !user) return res.status(400).json({ error: 'Unauthenticated context.' });

    const { bookId, borrowerId, borrowerRole, dueDate } = req.body;
    
    // Check book availability
    const book = await Book.findById(bookId);
    if (!book || book.status !== 'available') {
      return res.status(400).json({ error: 'Book is not available for issuance.' });
    }

    const issue = new BookIssue({
      tenantId,
      branchId,
      bookId,
      borrowerId,
      borrowerRole,
      dueDate: new Date(dueDate),
      issuedBy: user.id
    });
    await issue.save();

    // Mark book as issued
    book.status = 'issued';
    await book.save();

    return res.status(201).json({ message: 'Book issued successfully!', issue });
  } catch (error) {
    console.error('Error issuing book:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 2. Transport Fleet Planner
router.post('/vehicles', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { registrationNumber, modelName, driverName, driverPhone, routes } = req.body;
    const vehicle = new Vehicle({
      tenantId,
      branchId,
      registrationNumber,
      modelName,
      driverName,
      driverPhone,
      routes
    });
    await vehicle.save();

    return res.status(201).json({ message: 'Transport Fleet vehicle registered!', vehicle });
  } catch (error: any) {
    console.error('Error registering vehicle:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Vehicle registration code already exists.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 3. Inventory Stock Control
router.post('/stock-items', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { name, itemCode, category, quantityInStock, minimumQuantityWarning, unitOfMeasure } = req.body;
    const item = new StockItem({
      tenantId,
      branchId,
      name,
      itemCode,
      category,
      quantityInStock,
      minimumQuantityWarning,
      unitOfMeasure
    });
    await item.save();

    return res.status(201).json({ message: 'Stock item registered successfully!', item });
  } catch (error: any) {
    console.error('Error creating stock item:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Stock Item code already registered.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.post('/stock-requisitions', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId, user } = req;
    if (!tenantId || !branchId || !user) return res.status(400).json({ error: 'Unauthenticated context.' });

    const { requisitionNumber, itemId, quantityRequested, purpose } = req.body;

    const requisition = new StockRequisition({
      tenantId,
      branchId,
      requisitionNumber,
      itemId,
      requestedBy: user.id,
      quantityRequested,
      purpose,
      status: 'pending'
    });
    await requisition.save();

    return res.status(201).json({ message: 'Material stock requisition submitted successfully!', requisition });
  } catch (error: any) {
    console.error('Error submitting requisition:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Requisition number already exists.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
