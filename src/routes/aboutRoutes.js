import express from 'express';
import { getAboutPage } from '../controllers/aboutController.js';
import { logger } from '../middleware/aboutLogger.js';

const router = express.Router();
router.get('/about', logger, getAboutPage);

export default router;
