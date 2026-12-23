import path from 'path';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const app = express();

const port = process.env.PORT;

app.use(express.static(path.join(__dirname, 'public')));

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});