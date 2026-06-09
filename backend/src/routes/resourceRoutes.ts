import { Router } from 'express';
import { index, show, store, update, destroy, toggleStatus } from '../controllers/ResourceController';

const router = Router();

// We use :folder/:model to match paths like academic/Holiday
router.get('/:folder/:model', index);
router.post('/:folder/:model', store);
router.get('/:folder/:model/:id', show);
router.put('/:folder/:model/:id', update);
router.delete('/:folder/:model/:id', destroy);
router.patch('/:folder/:model/:id/toggle-status', toggleStatus);

export default router;
