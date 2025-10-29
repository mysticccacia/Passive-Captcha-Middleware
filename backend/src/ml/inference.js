 import fs from 'fs';
 const model = JSON.parse(fs.readFileSync(new URL('./model.json',
 import.meta.url)));
 import { predictProb } from './logistic.js';
 export function predictFromFeaturesObj(f) {
 // ensure consistent ordering
 const x = [f.mouseCount, f.mousePath, f.mouseSpeed, f.keyCount,
 f.typingSpeed, f.keyIntervalMean || 0, f.scrollCount, f.pauses];
 const prob = predictProb(x, model.weights, model.bias);
 const score = Math.round(prob * 100);
 return score;
 }