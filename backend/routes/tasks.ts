import { Router } from 'express';
import { getTasks } from '../controllers/tasksController.js';

const router = Router();

router.get('/', getTasks);

export default router;
