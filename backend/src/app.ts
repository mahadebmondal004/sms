import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { connectDB } from './config/db';
import { loadAllModels } from './utils/loadAllModels';
import { tenantResolver } from './middleware/tenantResolver';
import studentRoutes from './routes/studentRoutes';
import tenantRoutes from './routes/tenantRoutes';
import academicRoutes from './routes/academicRoutes';
import hrRoutes from './routes/hrRoutes';
import financeRoutes from './routes/financeRoutes';
import examRoutes from './routes/examRoutes';
import logisticsRoutes from './routes/logisticsRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import hostelHealthRoutes from './routes/hostelHealthRoutes';
import auxiliaryRoutes from './routes/auxiliaryRoutes';
import academicOpsRoutes from './routes/academicOpsRoutes';
import configRoutes from './routes/configRoutes';
import resourceRoutes from './routes/resourceRoutes';

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Database connection and preload models
connectDB().then(() => {
  loadAllModels();
});

// Global Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded assets
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// Enforce Multi-tenant logical resolution & Auth boundaries
app.use(tenantResolver);

// REST API Router Registrations
app.use('/api/tenants', tenantRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/academics', academicRoutes);
app.use('/api/hr', hrRoutes);
app.use('/api/finance', financeRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/logistics', logisticsRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/hostel-health', hostelHealthRoutes);
app.use('/api/auxiliary', auxiliaryRoutes);
app.use('/api/academic-ops', academicOpsRoutes);
app.use('/api/config', configRoutes);
app.use('/api/resource', resourceRoutes);

// Base Status Route
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    timestamp: new Date(),
    environment: process.env.NODE_ENV || 'development',
    systemName: 'Multi-Branch SaaS SMS Backend'
  });
});

app.listen(PORT, () => {
  console.log(`MERN Multi-Branch SaaS Backend running on port ${PORT}`);
});

export default app;
// Force restart

