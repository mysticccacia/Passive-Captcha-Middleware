// small wrapper to support Redis if available, otherwise fallback to in-memory store
import { createClient } from 'redis';
import dotenv from "dotenv";
dotenv.config();

let client;
let useRedis = false;
const inMemory = new Map();


async function initRedis() {
try {
    client = createClient({
    username: 'default',
    password: 'KAS6ONglXAz89xp1ebw5jQJKEdgvtrnW',
    socket: {
        host: 'redis-14529.crce182.ap-south-1-1.ec2.redns.redis-cloud.com',
        port: 14529
    }
});
client.on('error', (err) => console.warn('Redis Client Error', err));
await client.connect();
useRedis = true;
console.log('Connected to Redis');
} catch (e) {
console.warn('Redis not available, using in-memory store');
useRedis = false;
}
}


await initRedis();


export async function storeScore(sessionId, score, ttl = 300) {
const key = `pc:score:${sessionId}`;
if (useRedis) {
await client.set(key, String(score), { EX: ttl });
} else {
inMemory.set(key, { score, expiresAt: Date.now() + ttl * 1000 });
}
}


export async function getScore(sessionId) {
if (!sessionId) return null;
const key = `pc:score:${sessionId}`;
if (useRedis) {
const v = await client.get(key);
return v ? Number(v) : null;
} else {
const rec = inMemory.get(key);
if (!rec) return null;
if (rec.expiresAt < Date.now()) { inMemory.delete(key); return null; }
return rec.score;
}
}