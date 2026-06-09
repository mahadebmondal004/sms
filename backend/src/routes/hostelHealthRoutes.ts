import { Router, Request, Response } from 'express';
import { Hostel } from '../models/hostel/Hostel';
import { HealthRecord } from '../models/health/HealthRecord';
import { SecurityLog } from '../models/system/SecurityLog';
import { Types } from 'mongoose';

const router = Router();

// 1. Hostel Dorm Management
router.post('/hostels', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { name, type, rooms, wardenName, wardenPhone } = req.body;
    
    const hostel = new Hostel({
      tenantId,
      branchId,
      name,
      type,
      rooms,
      wardenName,
      wardenPhone
    });
    await hostel.save();

    return res.status(201).json({ message: 'Hostel block registered successfully!', hostel });
  } catch (error) {
    console.error('Error creating hostel:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Allocate student room seat
router.post('/hostels/allocate', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { hostelId, roomNumber, studentId } = req.body;

    const hostel = await Hostel.findById(hostelId);
    if (!hostel) return res.status(404).json({ error: 'Hostel block not found.' });

    const room = hostel.rooms.find(r => r.roomNumber === roomNumber);
    if (!room) return res.status(404).json({ error: 'Room number not found in this block.' });

    if (room.filledSeats >= room.capacity) {
      return res.status(400).json({ error: 'Hostel room has no available seats remaining.' });
    }

    // Check if student already allocated
    const isAllocated = room.allocatedStudents.includes(new Types.ObjectId(studentId));
    if (isAllocated) {
      return res.status(400).json({ error: 'Student already allocated to this room.' });
    }

    room.allocatedStudents.push(new Types.ObjectId(studentId));
    room.filledSeats = room.allocatedStudents.length;

    await hostel.save();

    return res.json({ message: 'Room allocated successfully!', room });
  } catch (error) {
    console.error('Error allocating hostel room:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 2. Health & Clinical Diagnostic Logs
router.post('/health', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) return res.status(400).json({ error: 'Tenant or Branch context is missing.' });

    const { studentId, bloodGroup, allergies, medicalConditions, regularMedications, emergencyContact, checkups } = req.body;

    let record = await HealthRecord.findOne({ tenantId, branchId, studentId });
    
    if (record) {
      // Update checkups or profiles
      if (checkups && checkups.length > 0) {
        record.checkups.push(...checkups);
      }
      record.bloodGroup = bloodGroup || record.bloodGroup;
      record.allergies = allergies || record.allergies;
      record.medicalConditions = medicalConditions || record.medicalConditions;
      record.regularMedications = regularMedications || record.regularMedications;
      record.emergencyContact = emergencyContact || record.emergencyContact;
    } else {
      record = new HealthRecord({
        tenantId,
        branchId,
        studentId,
        bloodGroup,
        allergies,
        medicalConditions,
        regularMedications,
        emergencyContact,
        checkups
      });
    }

    await record.save();
    return res.status(201).json({ message: 'Health clinical record synchronized successfully!', record });
  } catch (error) {
    console.error('Error synchronizing health record:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 3. Security Audits & Logs
router.get('/security/logs', async (req: Request, res: Response) => {
  try {
    const { tenantId } = req;
    if (!tenantId) return res.status(400).json({ error: 'Tenant context is missing.' });

    const logs = await SecurityLog.find({ tenantId }).sort({ timestamp: -1 }).limit(100);
    return res.json({ count: logs.length, logs });
  } catch (error) {
    console.error('Error fetching security logs:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
