import dotenv from 'dotenv';
import path from 'node:path';
const projectRoot = path.basename(process.cwd()) === 'server'
  ? path.resolve(process.cwd(), '..')
  : path.resolve(process.cwd());
dotenv.config({ path: path.join(projectRoot, '.env') });

import { openDatabase } from './database/database.js';
import { initializeDatabase } from './database/init.js';
import { createApp } from './app.js';

const db = initializeDatabase(openDatabase());
const app = createApp({ db });
const port = Number(process.env.PORT || 5000);
app.listen(port, '127.0.0.1', () => {
  console.log(`Campus Complaint API running at http://127.0.0.1:${port}`);
});
