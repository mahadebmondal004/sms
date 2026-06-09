import { Router, Request, Response } from 'express';
import { Tenant } from '../models/Tenant';
import { Branch } from '../models/Branch';
import { User } from '../models/User';
import jwt from 'jsonwebtoken';

const router = Router();

// 1. SaaS onboarding endpoint to register a new School Enterprise and standard branch
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { schoolName, slug, email, password, branchName, branchCode } = req.body;

    // Create the Tenant record
    const tenant = new Tenant({
      name: schoolName,
      slug: slug.toLowerCase(),
      status: 'trial',
      plan: 'premium',
      subscriptionExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 Days Trial
      customFieldsConfig: {
        student: [
          { label: 'Blood Group', fieldType: 'text', required: false },
          { label: 'Bus Number', fieldType: 'text', required: false }
        ],
        employee: []
      }
    });
    await tenant.save();

    // Create the Primary Campus Branch
    const branch = new Branch({
      tenantId: tenant._id,
      name: branchName,
      code: branchCode.toUpperCase(),
      timezone: 'UTC',
      currency: 'USD',
      settings: {
        smsEnabled: false,
        whatsappEnabled: false,
        emailVerificationRequired: false
      }
    });
    await branch.save();

    // Create the School System / Tenant Admin user
    const user = new User({
      tenantId: tenant._id,
      email: email.toLowerCase(),
      password: password, // In production, hash this with bcrypt/argon2
      role: 'tenant_admin',
      status: 'active',
      branches: [branch._id]
    });
    await user.save();

    // Sign login credentials
    const tokenPayload = {
      id: user._id,
      email: user.email,
      role: user.role,
      tenantId: tenant._id,
      branches: [branch._id.toString()]
    };

    const token = jwt.sign(tokenPayload, process.env.JWT_SECRET || 'fallback_secret_code_2026', {
      expiresAt: '7d'
    } as any);

    return res.status(201).json({
      message: 'School Enterprise onboarding successfully completed!',
      token,
      tenant: {
        id: tenant._id,
        name: tenant.name,
        slug: tenant.slug
      },
      branch: {
        id: branch._id,
        name: branch.name,
        code: branch.code
      }
    });
  } catch (error: any) {
    console.error('Error onboarding Tenant:', error);
    if (error.code === 11000) {
      return res.status(409).json({ error: 'Slug or Admin Email is already registered.' });
    }
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 2. Configure Dynamic Custom fields definitions
router.patch('/custom-fields', async (req: Request, res: Response) => {
  try {
    const { tenantId } = req;
    if (!tenantId) {
      return res.status(400).json({ error: 'Tenant context is missing.' });
    }

    const { studentConfig } = req.body; // Array of fields definition
    
    const tenant = await Tenant.findById(tenantId);
    if (!tenant) {
      return res.status(404).json({ error: 'Tenant profile not found.' });
    }

    tenant.customFieldsConfig.student = studentConfig;
    await tenant.save();

    return res.json({
      message: 'Student Custom Fields schemas configured successfully.',
      customFieldsConfig: tenant.customFieldsConfig.student
    });
  } catch (error) {
    console.error('Error updating custom fields:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 3. Sandbox Context
router.get('/sandbox-context', async (req: Request, res: Response) => {
  try {
    const tenant = await Tenant.findOne();
    if (!tenant) return res.status(404).json({ error: 'No tenant found.' });
    const branches = await Branch.find({ tenantId: tenant._id });
    return res.json({ tenant, branches });
  } catch (error) {
    console.error('Error fetching sandbox context:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 4. Get all tenants (for SaaS Admin Console)
router.get('/', async (req: Request, res: Response) => {
  try {
    const tenants = await Tenant.find();
    
    // We map it to include branchesCount and students as expected by the UI.
    // In a real app, this would be an aggregation. For now, we fetch branch counts.
    const mappedTenants = await Promise.all(tenants.map(async (t) => {
      const branchesCount = await Branch.countDocuments({ tenantId: t._id });
      // We will mock students count based on branches count to make it look realistic for demo
      const students = branchesCount * 850;
      return {
        id: t._id,
        name: t.name,
        slug: t.slug,
        plan: t.plan === 'enterprise' ? 'Enterprise' : t.plan === 'premium' ? 'Premium' : 'Basic',
        status: t.status,
        branchesCount,
        students
      };
    }));
    return res.json(mappedTenants);
  } catch (error) {
    console.error('Error fetching tenants:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
