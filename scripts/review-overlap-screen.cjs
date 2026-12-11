'use strict';
const fs=require('node:fs'),path=require('node:path');
const src=process.argv[2]||path.join(__dirname,'../research/foundry/REVIEW-INVENTORY-2026-12-11.json');
const data=JSON.parse(fs.readFileSync(src,'utf8')),rows=data.rows;
if(!Array.isArray(rows)||new Set(rows.map(r=>r.number)).size!==rows.length)throw Error('invalid PR inventory');
const stop=new Set('draft yellow review only candidate bounded preserve record evidence research specialist handoff test tests add v0 v1 v01 v02 the and for from with of to a an in on'.split(' '));
const tokens=s=>new Set(s.toLowerCase().match(/[a-z0-9]+/g)?.filter(x=>x.length>2&&!stop.has(x))||[]);
const ids=s=>new Set(s.toUpperCase().match(/\b(?:BT|EC|EOC|RB)-[A-Z0-9]+(?:-[A-Z0-9]+)+/g)||[]);
const intersect=(a,b)=>[...a].filter(x=>b.has(x)).sort();
const pairs=[];let comparisons=0;
for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
 const a=rows[i],b=rows[j],x=tokens(a.title),y=tokens(b.title),common=intersect(x,y),sharedIds=intersect(ids(a.title),ids(b.title));
 const baseRelated=a.head===b.base||b.head===a.base;
 const score=common.length/(new Set([...x,...y]).size||1);comparisons++;
 if(baseRelated||sharedIds.length||score>=0.35)pairs.push({a:a.number,b:b.number,baseRelated,sharedIds,common,score:Number(score.toFixed(4))});
}
pairs.sort((a,b)=>Number(b.baseRelated)-Number(a.baseRelated)||b.sharedIds.length-a.sharedIds.length||b.score-a.score||a.a-b.a||a.b-b.b);
console.log(JSON.stringify({scope:'metadata candidate routing only; no content equivalence or disposition',baseline:data.baseline,rows:rows.length,comparisons,pairs,authority:'NONE'},null,2));
