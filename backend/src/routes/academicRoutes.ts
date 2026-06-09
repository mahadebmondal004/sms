import { Router, Request, Response } from 'express';
import { Session } from '../models/academic/Session';
import { Course } from '../models/academic/Course';
import { Batch } from '../models/academic/Batch';
import { Subject } from '../models/academic/Subject';

const router = Router();

// 1. Session Manager
router.post('/sessions', async (req: Request, res: Response) => {
  try {
    const { tenantId } = req;
    if (!tenantId) return res.status(400).json({ error: 'Tenant context is missing.' });

    const { name, startDate, endDate, isDefault } = req.body;
    
    // If isDefault is true, set others to false
    if (isDefault) {
      await Session.updateMany({ tenantId }, { isDefault: false });
    }

    const session = new Session({
      tenantId,
      name,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      isDefault
    });
    await session.save();

    return res.status(201).json({ message: 'Academic session configured successfully!', session });
  } catch (error) {
    console.error('Error creating session:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/sessions', async (req: Request, res: Response) => {
  try {
    const { tenantId } = req;
    if (!tenantId) return res.status(400).json({ error: 'Tenant context is missing.' });

    const sessions = await Session.find({ tenantId });
    return res.json({ count: sessions.length, sessions });
  } catch (error) {
    console.error('Error fetching sessions:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 2. Course Manager
router.post('/courses', async (req: Request, res: Response) => {
  try {
    const { tenantId } = req;
    if (!tenantId) return res.status(400).json({ error: 'Tenant context is missing.' });

    const { name, code, description } = req.body;
    const course = new Course({
      tenantId,
      name,
      code: code.toUpperCase(),
      description
    });
    await course.save();

    return res.status(201).json({ message: 'Course registered successfully!', course });
  } catch (error: any) {
    console.error('Error creating course:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Course code already exists.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/courses', async (req: Request, res: Response) => {
  try {
    const { tenantId } = req;
    if (!tenantId) return res.status(400).json({ error: 'Tenant context is missing.' });

    const courses = await Course.find({ tenantId });
    return res.json({ count: courses.length, courses });
  } catch (error) {
    console.error('Error fetching courses:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 3. Batch Manager (Section scopes under branches)
router.post('/batches', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { courseId, name, code, maxCapacity, mentorId } = req.body;
    const batch = new Batch({
      tenantId,
      branchId,
      courseId,
      name,
      code: code.toUpperCase(),
      maxCapacity,
      mentorId
    });
    await batch.save();

    return res.status(201).json({ message: 'Section batch allocated successfully!', batch });
  } catch (error: any) {
    console.error('Error creating batch:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Batch code already allocated in this campus.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/batches', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const batches = await Batch.find({ tenantId, branchId }).populate('courseId mentorId');
    return res.json({ count: batches.length, batches });
  } catch (error) {
    console.error('Error fetching batches:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 4. Subject Catalogue
router.post('/subjects', async (req: Request, res: Response) => {
  try {
    const { tenantId } = req;
    if (!tenantId) return res.status(400).json({ error: 'Tenant context is missing.' });

    const { name, code, type } = req.body;
    const subject = new Subject({
      tenantId,
      name,
      code: code.toUpperCase(),
      type
    });
    await subject.save();

    return res.status(201).json({ message: 'Subject registered successfully!', subject });
  } catch (error: any) {
    console.error('Error creating subject:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Subject code already registered.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/subjects', async (req: Request, res: Response) => {
  try {
    const { tenantId } = req;
    if (!tenantId) return res.status(400).json({ error: 'Tenant context is missing.' });

    const subjects = await Subject.find({ tenantId });
    return res.json({ count: subjects.length, subjects });
  } catch (error) {
    console.error('Error fetching subjects:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
