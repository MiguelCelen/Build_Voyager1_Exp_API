import express from 'express';
import { list } from '../../../controllers/api/v1/berichten.js';

const router = express.Router();

router.get('/', list);

export default router;
