import path from 'path';
import dotenv from 'dotenv';
import express from 'express';
import tasksRouter from './api/tasks';
import './db';
// other imports
import cors from 'cors';
//... other imports
import usersRouter from './api/users';
import authenticate from './authenticate';

dotenv.config();

const errHandler = (err, req, res, next) => {
  /* if the error in development then send stack trace to display whole error,
  if it's in production then just send error message  */
  if(process.env.NODE_ENV === 'production') {
    return res.status(500).send(`Something went wrong!`);
  }
  res.status(500).send(`Hey!! You caught the error 👍👍. Here's the details: ${err.stack} `);
};

const app = express();
// Enable CORS for all requests
app.use(cors());

const port = process.env.PORT;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
//Users router
app.use('/api/users', usersRouter);
app.use('/api/tasks', authenticate, tasksRouter);
app.use(errHandler);

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});