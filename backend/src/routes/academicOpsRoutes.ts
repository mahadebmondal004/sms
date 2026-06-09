import { Router, Request, Response } from 'express';
import { Holiday } from '../models/academic/Holiday';
import { OnlineClass } from '../models/academic/OnlineClass';
import { Syllabus } from '../models/academic/Syllabus';
import { StudentDiary } from '../models/StudentDiary';
import { MealSchedule } from '../models/logistics/MealSchedule';
import { Types } from 'mongoose';

const router = Router();

// 1. Holidays Planner
router.post('/holidays', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { name, startDate, endDate, description, isCustomForBranch } = req.body;
    const holiday = new Holiday({
      tenantId,
      branchId,
      name,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      description,
      isCustomForBranch
    });
    await holiday.save();

    return res.status(201).json({ message: 'Holiday schedule configured successfully!', holiday });
  } catch (error) {
    console.error('Error creating holiday:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/holidays', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const holidays = await Holiday.find({ tenantId, branchId });
    return res.json({ count: holidays.length, holidays });
  } catch (error) {
    console.error('Error fetching holidays:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 2. Online Virtual Classes
router.post('/online-classes', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId, user } = req;
    if (!tenantId || !branchId || !user) return res.status(400).json({ error: 'Unauthenticated context.' });

    const { topic, courseId, batchId, subjectId, scheduledTime, durationMinutes, meetingUrl, meetingPassword, platform } = req.body;
    const sessionClass = new OnlineClass({
      tenantId,
      branchId,
      topic,
      courseId,
      batchId,
      subjectId,
      hostId: user.id,
      scheduledTime: new Date(scheduledTime),
      durationMinutes,
      meetingUrl,
      meetingPassword,
      platform,
      status: 'scheduled'
    });
    await sessionClass.save();

    return res.status(201).json({ message: 'Virtual Online class scheduled!', onlineClass: sessionClass });
  } catch (error) {
    console.error('Error creating online class:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 3. Curriculum Syllabus Manager
router.post('/syllabuses', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { courseId, subjectId, units } = req.body;
    const syllabus = new Syllabus({
      tenantId,
      branchId,
      courseId,
      subjectId,
      units
    });
    await syllabus.save();

    return res.status(201).json({ message: 'Course Syllabus outline created successfully!', syllabus });
  } catch (error: any) {
    console.error('Error creating syllabus:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Syllabus already outline registered for this course subject.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 4. Student diaries & signatures checks
router.post('/diaries', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId, user } = req;
    if (!tenantId || !branchId || !user) return res.status(400).json({ error: 'Unauthenticated context.' });

    const { studentId, date, entryText, subjectId } = req.body;
    const diary = new StudentDiary({
      tenantId,
      branchId,
      studentId,
      date: date ? new Date(date) : undefined,
      entryText,
      subjectId,
      loggedBy: user.id
    });
    await diary.save();

    return res.status(201).json({ message: 'Homework diary entry logged successfully!', diary });
  } catch (error) {
    console.error('Error creating diary entry:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Parent signature sign off
router.patch('/diaries/:id/sign', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { signedBy } = req.body;
    const diary = await StudentDiary.findOne({ _id: req.params.id, tenantId, branchId });
    if (!diary) return res.status(404).json({ error: 'Diary log entry not found.' });

    diary.parentSignature = {
      signed: true,
      signedDate: new Date(),
      signedBy
    };
    await diary.save();

    return res.json({ message: 'Diary entry successfully signed off by parent.', diary });
  } catch (error) {
    console.error('Error signing off diary entry:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 5. Weekly Mess Meal schedules
router.post('/meals', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { dayOfWeek, meals } = req.body;
    const mealSchedule = new MealSchedule({
      tenantId,
      branchId,
      dayOfWeek,
      meals
    });
    await mealSchedule.save();

    return res.status(201).json({ message: 'Canteen Mess Meal schedule configured!', mealSchedule });
  } catch (error: any) {
    console.error('Error creating meal schedule:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Meal schedule already exists for this day of week.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
