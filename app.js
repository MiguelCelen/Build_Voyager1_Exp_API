import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import mongoose from 'mongoose';
import createError from 'http-errors';
import routes from './config/routes.js';
import errorHandler from './middlewares/error-handler.js';

const app = express();

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/voyager');

app.use('/', routes);

app.use((req, res, next) => {
  next(createError(404, 'Deze route bestaat niet'));
});

app.use(errorHandler);

export default app;
