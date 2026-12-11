import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import mongoose from 'mongoose';
import Onderdeel from './models/api/v1/Onderdeel.js';

await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/voyager');

const onderdelen = JSON.parse(await readFile(new URL('./data/onderdelen.json', import.meta.url), 'utf8'));

await Onderdeel.deleteMany({});
await Onderdeel.insertMany(onderdelen);

console.log(`${onderdelen.length} onderdelen in de database gezet`);

await mongoose.disconnect();
