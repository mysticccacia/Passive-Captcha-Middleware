 export function sigmoid(z){ return 1/(1+Math.exp(-z)); }
 export function predictProb(x, weights, bias){
 let z = bias;
 for (let i=0;i<weights.length;i++) z += weights[i]*x[i];
 return sigmoid(z);
 }
 export function trainLR(X, y, opts = {}){
 const n = X.length; const d = X[0].length;
 let weights = new Array(d).fill(0); let bias = 0;
 const lr = opts.lr || 0.01; const epochs = opts.epochs || 1000;
 for (let ep=0; ep<epochs; ep++){
 let dw = new Array(d).fill(0); let db = 0;
 for (let i=0;i<n;i++){
 const xi = X[i]; const yi = y[i];
 let z = bias; for (let j=0;j<d;j++) z += weights[j]*xi[j];
 const pred = sigmoid(z);
 const err = pred- yi;
 for (let j=0;j<d;j++) dw[j] += err * xi[j];
 db += err;
 }
 for (let j=0;j<d;j++) weights[j]-= lr * (dw[j]/n);
 bias-= lr * (db/n);
 }
 return { weights, bias };
 }