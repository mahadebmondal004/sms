import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { Types } from 'mongoose';

// Extend Request interface to include tenant-resolving fields
declare global {
  namespace Express {
    interface Request {
      tenantId?: Types.ObjectId;
      branchId?: Types.ObjectId;
      user?: {
        id: string;
        email: string;
        role: string;
        tenantId: string;
        branches: string[];
      };
    }
  }
}

export const tenantResolver = (req: Request, res: Response, next: NextFunction) => {
  try {
    // 1. Check for Tenant and Branch IDs in headers
    const tenantHeader = req.headers['x-tenant-id'] as string;
    const branchHeader = req.headers['x-branch-id'] as string;

    if (tenantHeader) {
      if (Types.ObjectId.isValid(tenantHeader)) {
        req.tenantId = new Types.ObjectId(tenantHeader);
      } else {
        return res.status(400).json({ error: 'Invalid format for Tenant ID header.' });
      }
    }

    if (branchHeader) {
      if (Types.ObjectId.isValid(branchHeader)) {
        req.branchId = new Types.ObjectId(branchHeader);
      } else {
        return res.status(400).json({ error: 'Invalid format for Branch ID header.' });
      }
    }

    // 2. Resolve Authorization & Token validation
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret_code_2026') as any;
      
      req.user = decoded;

      // Ensure logged in tenant matches header tenant
      if (req.user && req.user.tenantId) {
        const decodedTenantId = new Types.ObjectId(req.user.tenantId);
        if (req.tenantId && !req.tenantId.equals(decodedTenantId)) {
          return res.status(403).json({ error: 'Security violation: Tenant ID mismatch.' });
        }
        req.tenantId = decodedTenantId;
      }

      // Check branch permission
      if (req.branchId && req.user && req.user.branches) {
        const hasAccess = req.user.branches.includes(req.branchId.toString()) || req.user.role === 'tenant_admin' || req.user.role === 'saas_super_admin';
        if (!hasAccess) {
          return res.status(403).json({ error: 'Forbidden: You do not have permissions to access this campus branch.' });
        }
      }
    }

    // Allow requests to pass if they don't require tenant auth (e.g. login, signups)
    next();
  } catch (error) {
    console.error('Tenant Resolver error:', error);
    return res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
};
