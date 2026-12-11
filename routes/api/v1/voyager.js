import express from 'express';
import { show } from '../../../controllers/api/v1/voyager.js';

const router = express.Router();

router.get('/', show);

export default router;
