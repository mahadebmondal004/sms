import { Router, Request, Response } from 'express';
import { ChatMessage } from '../models/communication/ChatMessage';
import { Ticket } from '../models/helpdesk/Ticket';
import { JobOpening } from '../models/recruitment/JobOpening';
import { Applicant } from '../models/recruitment/Applicant';
import { BlogPost } from '../models/site/BlogPost';
import { NewsArticle } from '../models/site/NewsArticle';
import { Types } from 'mongoose';

const router = Router();

// 1. Real-time Chat Messaging logs
router.post('/chat', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId, user } = req;
    if (!tenantId || !branchId || !user) return res.status(400).json({ error: 'Unauthenticated context.' });

    const { receiverId, channelId, message, attachments } = req.body;

    const chat = new ChatMessage({
      tenantId,
      branchId,
      senderId: user.id,
      receiverId: receiverId ? new Types.ObjectId(receiverId) : undefined,
      channelId,
      message,
      attachments
    });
    await chat.save();

    return res.status(201).json({ message: 'Message sent successfully!', chat });
  } catch (error) {
    console.error('Error sending chat:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 2. Helpdesk Tickets pipeline
router.post('/tickets', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId, user } = req;
    if (!tenantId || !branchId || !user) return res.status(400).json({ error: 'Unauthenticated context.' });

    const { ticketNumber, subject, category, priority, description } = req.body;

    const ticket = new Ticket({
      tenantId,
      branchId,
      ticketNumber,
      subject,
      category,
      priority,
      status: 'open',
      requesterId: user.id,
      description
    });
    await ticket.save();

    return res.status(201).json({ message: 'Support ticket submitted!', ticket });
  } catch (error: any) {
    console.error('Error creating ticket:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Ticket number already registered.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 3. HR Recruitment & Job Vacancies
router.post('/jobs', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { title, department, designation, numberOfVacancies, requirements, description, salaryRange } = req.body;

    const job = new JobOpening({
      tenantId,
      branchId,
      title,
      department,
      designation,
      numberOfVacancies,
      requirements,
      description,
      salaryRange,
      status: 'active'
    });
    await job.save();

    return res.status(201).json({ message: 'HR Job opening listed!', job });
  } catch (error) {
    console.error('Error listing job vacancy:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.post('/jobs/apply', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { jobOpeningId, firstName, lastName, email, phone, resumeUrl, experienceYears } = req.body;

    const applicant = new Applicant({
      tenantId,
      branchId,
      jobOpeningId,
      firstName,
      lastName,
      email,
      phone,
      resumeUrl,
      experienceYears,
      status: 'applied'
    });
    await applicant.save();

    return res.status(201).json({ message: 'Application submitted successfully!', applicant });
  } catch (error) {
    console.error('Error applying for job:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 4. Website public blogs & News Releases
router.post('/posts', async (req: Request, res: Response) => {
  try {
    const { tenantId, user } = req;
    if (!tenantId || !user) return res.status(400).json({ error: 'Unauthenticated context.' });

    const { title, content, coverImage, category, tags } = req.body;
    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    const post = new BlogPost({
      tenantId,
      title,
      slug,
      content,
      coverImage,
      authorId: user.id,
      category,
      tags,
      status: 'published'
    });
    await post.save();

    return res.status(201).json({ message: 'Blog article published successfully!', post });
  } catch (error: any) {
    console.error('Error publishing blog post:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'Blog title slug already exists.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.post('/news', async (req: Request, res: Response) => {
  try {
    const { tenantId } = req;
    if (!tenantId) return res.status(400).json({ error: 'Tenant context is missing.' });

    const { title, summary, content, coverImage, isAnnouncement } = req.body;
    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    const article = new NewsArticle({
      tenantId,
      title,
      slug,
      summary,
      content,
      coverImage,
      isAnnouncement,
      status: 'published'
    });
    await article.save();

    return res.status(201).json({ message: 'News article published successfully!', article });
  } catch (error: any) {
    console.error('Error publishing news:', error);
    if (error.code === 11000) return res.status(409).json({ error: 'News title slug already exists.' });
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
