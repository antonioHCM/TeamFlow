import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import routes from './routes';

const app = express();

// Middleware stack — executed in order for each incoming request
app.use(helmet()); // security headers
app.use(morgan('dev')); // logging
app.use(cors({ origin: 'http://localhost:5173', credentials: true })); // allow dev client
app.use(express.json()); // parse JSON bodies

app.use('/api', routes);

app.get('/', (_req, res) => res.json({ message: 'TeamFlow API' }));

export default app;
