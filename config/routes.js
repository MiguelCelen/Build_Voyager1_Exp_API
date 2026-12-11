import express from 'express';
import voyagerRouter from '../routes/api/v1/voyager.js';
import onderdelenRouter from '../routes/api/v1/onderdelen.js';

const router = express.Router();

router.use('/api/v1/voyager', voyagerRouter);
router.use('/api/v1/onderdelen', onderdelenRouter);

export default router;
