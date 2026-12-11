import express from 'express';
import voyagerRouter from '../routes/api/v1/voyager.js';

const router = express.Router();

router.use('/api/v1/voyager', voyagerRouter);

export default router;
