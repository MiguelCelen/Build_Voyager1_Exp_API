import express from 'express';
import { list, create, update } from '../../../controllers/api/v1/berichten.js';

const router = express.Router();

router.get('/', list);
router.post('/', create);
router.put('/:id', update);

export default router;
