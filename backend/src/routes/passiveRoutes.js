import express from 'express';
import { extractFeatures } from '../features.js';
import { computeScoreFromFeatures } from '../scoring.js';
import { storeScore, getScore } from '../store.js';
import { v4 as uuidv4 } from 'uuid';


const router = express.Router();


// create/get session id
router.get('/session', (req, res) => {
const sid = uuidv4();
res.json({ sessionId: sid });
});


// ingest events -> compute features and score
router.post('/events', async (req, res) => {
const { sessionId, events } = req.body;
if (!sessionId || !Array.isArray(events)) return res.status(400).json({ error: 'invalid' });
const features = extractFeatures(events);
const score = computeScoreFromFeatures(features);
await storeScore(sessionId, score, 300);
res.json({ score, features });
});


router.get('/score/:sessionId', async (req, res) => {
const { sessionId } = req.params;
const score = await getScore(sessionId);
res.json({ score });
});


export default router;