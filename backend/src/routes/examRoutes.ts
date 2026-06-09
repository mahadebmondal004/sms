import { Router, Request, Response } from 'express';
import { Exam } from '../models/exam/Exam';
import { OnlineExam } from '../models/exam/OnlineExam';

const router = Router();

// 1. Exam Term Manager
router.post('/', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { name, termId, startDate, endDate, lockMarksAfterHours } = req.body;
    const exam = new Exam({
      tenantId,
      branchId,
      name,
      termId,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      lockMarksAfterHours
    });
    await exam.save();

    return res.status(201).json({ message: 'Exam schedule configured successfully!', exam });
  } catch (error) {
    console.error('Error creating exam:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 2. Online Exam Platform
router.post('/online-exams', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { title, courseId, batchId, subjectId, questions, durationMinutes, passingScore } = req.body;
    
    const onlineExam = new OnlineExam({
      tenantId,
      branchId,
      title,
      courseId,
      batchId,
      subjectId,
      questions,
      durationMinutes,
      passingScore,
      isPublished: false
    });
    await onlineExam.save();

    return res.status(201).json({ message: 'Online Exam Quiz successfully generated in bank!', onlineExam });
  } catch (error) {
    console.error('Error creating online exam:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/online-exams', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const exams = await OnlineExam.find({ tenantId, branchId });
    return res.json({ count: exams.length, exams });
  } catch (error) {
    console.error('Error fetching online exams:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
