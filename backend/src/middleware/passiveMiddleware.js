import { getScore } from '../store.js';


export function passiveCaptchaMiddleware() {
return async (req, res, next) => {
// check session id in cookie or header
const sessionId = req.cookies['__pc_sid'] || req.headers['x-pc-sid'];
if (!sessionId) return next();
const score = await getScore(sessionId);
if (score === null || score === undefined) return next();


if (score >= 60) return next();
if (score < 40) return res.status(403).json({ error: 'blocked_by_passive_captcha', score });
// 40-59: soft challenge
return res.status(429).json({ challenge: true, score });
};
}