import express from 'express';
import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  getApplicationStats,
} from '../controllers/applicationController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getApplications);
router.post('/', createApplication);
router.get('/stats', getApplicationStats);
router.put('/:id', updateApplication);
router.delete('/:id', deleteApplication);

export default router;
