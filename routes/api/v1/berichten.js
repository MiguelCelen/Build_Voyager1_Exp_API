import express from 'express';
import { list, create } from '../../../controllers/api/v1/berichten.js';

const router = express.Router();

router.get('/', list);
router.post('/', create);

export default router;
