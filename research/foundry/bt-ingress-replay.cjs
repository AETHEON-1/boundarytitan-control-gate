'use strict';
const {parseIngress}=require('./foundry-strict-ingress.cjs');
const assert=require('node:assert/strict');
let seed=42;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function gen(d){const k=Math.floor(rand()*(d?6:4));switch(k){case 0:return null;case 1:return rand()<.5;case 2:return (rand()-.5)*1e8;case 3:return ['','a\\b','é','\u0000','🦝','"'][Math.floor(rand()*6)];case 4:return Array.from({length:Math.floor(rand()*5)},()=>gen(d-1));default:return Object.fromEntries(Array.from({length:Math.floor(rand()*5)},(_,i)=>['k'+i,gen(d-1)]));}}
for(let i=0;i<10000;i++){const s=JSON.stringify(gen(4));assert.deepEqual(parseIngress(Buffer.from(s)),JSON.parse(s));}
console.log(JSON.stringify({seed:42,generated:10000,matched:10000,authority:'NONE',independentReview:'NOT_PERFORMED'}));
