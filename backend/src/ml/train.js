 // generate synthetic feature vectors and fit weights via gradient descent (toy 

 import fs from 'fs';
 import { sigmoid, trainLR } from './ml/logistic.js';
 import { extractFeatures } from '../features.js';
 // synthetic generator (very rough)
 function synthSample(human=true) {
 if (human) {
 return {
 mouseCount: Math.floor(Math.random()*200 + 20),
 mousePath: Math.random()*200 + 100,
 mouseSpeed: Math.random()*0.5 + 0.05,
 keyCount: Math.floor(Math.random()*50),
 typingSpeed: Math.random()*4 + 1,
 keyIntervalMean: Math.random()*200 + 50,
 scrollCount: Math.floor(Math.random()*10),
 pauses: Math.floor(Math.random()*5)
 }
 } else {
 return {
 mouseCount: Math.floor(Math.random()*3),
 mousePath: Math.random()*5,
 mouseSpeed: Math.random()*3,
 keyCount: Math.floor(Math.random()*10 + 1),
 typingSpeed: Math.random()*20 + 5,
 keyIntervalMean: Math.random()*50,
 scrollCount: 0,
 pauses: 0
 }
 }
 }
 // build dataset
 const X = [];
 const y = [];
 for (let i=0;i<2000;i++){ X.push(Object.values(synthSample(true))); y.push(1); }
 for (let i=0;i<2000;i++){ X.push(Object.values(synthSample(false)));
 y.push(0); }
 const {weights, bias} = trainLR(X,y, { lr: 0.01, epochs: 2000 });
 fs.writeFileSync('backend/src/ml/model.json', JSON.stringify({weights, bias}));
 console.log('trained model saved to model.json');