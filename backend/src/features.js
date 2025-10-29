// simple feature extraction from events
export function extractFeatures(events) {
// events: [{t, type: 'm'|'k'|'s', x?, y?}]
const now = Date.now();
const window = 30000; // 30s
const recent = events.filter(e => now - e.t <= window);


let mouse = recent.filter(e => e.type === 'm');
let keys = recent.filter(e => e.type === 'k');
let scroll = recent.filter(e => e.type === 's');


const mousePath = mouse.reduce((acc, cur, i, arr) => {
if (i === 0) return acc;
const prev = arr[i - 1];
const dx = cur.x - prev.x;
const dy = cur.y - prev.y;
return acc + Math.hypot(dx, dy);
}, 0);


const mouseSpeed = mouse.length > 1 ? mousePath / (mouse[mouse.length - 1].t - mouse[0].t + 1) : 0;


const interKeyIntervals = keys.slice(1).map((k, i) => k.t - keys[i].t);
const typingSpeed = keys.length / (window / 1000); // chars per sec (approx)
const keyIntervalMean = interKeyIntervals.length ? (interKeyIntervals.reduce((a,b)=>a+b,0)/interKeyIntervals.length) : null;


const pauses = mouse.reduce((acc, cur, i, arr) => {
if (i === 0) return acc;
const dt = cur.t - arr[i - 1].t;
if (dt > 300) return acc + 1; // pause >300ms
return acc;
}, 0);


return {
mouseCount: mouse.length,
mousePath,
mouseSpeed,
keyCount: keys.length,
typingSpeed,
keyIntervalMean,
scrollCount: scroll.length,
pauses,
windowSeconds: window / 1000,
};
}