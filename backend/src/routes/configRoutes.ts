import { Router } from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { getPreRequisite, fetchConfig, storeConfig, getModulePreRequisite, uploadAsset } from '../controllers/system/ConfigController';

const router = Router();

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../../public/uploads/assets');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    // Keep original filename or generate unique
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Retrieve pre-requisites config schemas and defaults
router.get('/pre-requisite', getPreRequisite);

// Retrieve module pre-requisites
router.get('/module-pre-requisite', getModulePreRequisite);

// Retrieve config with overrides applied
router.get('/', fetchConfig);

// Upload asset
router.post('/upload', upload.single('asset') as any, uploadAsset);

// Store or update configuration
router.post('/', storeConfig);

export default router;
