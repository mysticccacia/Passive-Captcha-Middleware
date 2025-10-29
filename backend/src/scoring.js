// heuristics scoring -> 0..100
export function computeScoreFromFeatures(f) {
if (!f) return 50;
let score = 50;


// suspicious: almost no mouse activity
if ((f.mouseCount === 0 && f.keyCount > 0) || (f.mousePath < 5 && f.keyCount > 0)) {
score -= 30;
}


// immediate action: low key intervals or very high typing speed
if (f.typingSpeed && f.typingSpeed > 12) score -= 20;
if (f.keyIntervalMean && f.keyIntervalMean < 30) score -= 15;


// human-like: multiple pauses
if (f.pauses >= 3) score += 15;


// mouse path length indicates human
if (f.mousePath > 200) score += 10;


// scroll events are human-ish
if (f.scrollCount > 0) score += 5;


// clamp
if (score > 100) score = 100;
if (score < 0) score = 0;
return Math.round(score);
}