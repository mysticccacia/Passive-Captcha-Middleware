import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import passiveRoutes from './src/routes/passiveRoutes.js';
import { passiveCaptchaMiddleware } from './src/middleware/passiveMiddleware.js';


const app = express();
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(cookieParser());


// public API
app.use('/api/passive', passiveRoutes);


// Protected route example
app.post('/api/login', passiveCaptchaMiddleware(), (req, res) => {
// pretend login logic
res.json({ ok: true, message: 'login success (demo)' });
});


app.listen(3000, () => console.log('Backend listening on http://localhost:3000'));