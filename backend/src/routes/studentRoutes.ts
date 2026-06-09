import { Router, Request, Response } from 'express';
import { Student } from '../models/Student';
import { Tenant } from '../models/Tenant';
import { Types } from 'mongoose';

const router = Router();

// Create Student Profile with validation of dynamic fields defined by Tenant Config
router.post('/', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) {
      return res.status(400).json({ error: 'Missing active Tenant ID or Branch ID context.' });
    }

    const {
      admissionNumber,
      firstName,
      lastName,
      dateOfBirth,
      gender,
      courseId,
      batchId,
      guardian,
      customFieldsData
    } = req.body;

    // Fetch tenant dynamic configuration to validate incoming data
    const tenant = await Tenant.findById(tenantId);
    if (!tenant) {
      return res.status(404).json({ error: 'Active tenant configuration not found.' });
    }

    // Validate dynamic fields
    const validatedCustomData = new Map<string, any>();
    const incomingFields = customFieldsData || {};
    
    for (const field of tenant.customFieldsConfig.student) {
      const value = incomingFields[field.label];
      
      if (field.required && (value === undefined || value === null || value === '')) {
        return res.status(400).json({ error: `Dynamic custom field [${field.label}] is required.` });
      }

      if (value !== undefined && value !== null && value !== '') {
        // Run simple type assertions
        if (field.fieldType === 'number' && isNaN(Number(value))) {
          return res.status(400).json({ error: `Dynamic field [${field.label}] must be a valid number.` });
        }
        validatedCustomData.set(field.label, value);
      }
    }

    // Save Student profile
    const student = new Student({
      tenantId,
      branchId,
      admissionNumber,
      firstName,
      lastName,
      dateOfBirth: new Date(dateOfBirth),
      gender,
      courseId,
      batchId,
      guardian,
      customFieldsData: validatedCustomData,
      status: 'active'
    });

    await student.save();
    return res.status(201).json({ message: 'Student profile enrolled successfully!', student });
  } catch (error: any) {
    console.error('Error enrolling student:', error);
    if (error.code === 11000) {
      return res.status(409).json({ error: 'Admission number already exists in this branch.' });
    }
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Get List of Students for current Tenant & Branch
router.get('/', async (req: Request, res: Response) => {
  try {
    const { tenantId, branchId } = req;
    if (!tenantId || !branchId) {
      return res.status(400).json({ error: 'Missing active Tenant ID or Branch ID context.' });
    }

    const students = await Student.find({ tenantId, branchId });
    return res.json({ count: students.length, students });
  } catch (error) {
    console.error('Error fetching students:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
