'use strict';
// Candidate ingress adapter. No authority, network, or dependencies.
const {TextDecoder}=require('node:util');
function parseIngress(bytes){
 if(!Buffer.isBuffer(bytes)||bytes.length>131072)throw Error('byte budget');
 const s=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(bytes);
 let i=0,n=0;
 const ws=()=>{while(i<s.length&&/[ \t\r\n]/.test(s[i]))i++};
 function str(){const start=i++;while(i<s.length){const c=s[i++];if(c==='"')return JSON.parse(s.slice(start,i));if(c==='\\')i++;}throw Error('unterminated string')}
 function value(d){ws();if(++n>8192||d>12)throw Error('input budget');const c=s[i];
 if(c==='"'){str();return}
 if(c==='{'||c==='['){i++;ws();const obj=c==='{',end=obj?'}':']',keys=new Set();if(s[i]===end){i++;return}while(true){ws();if(obj){if(s[i]!=='"')throw Error('key required');const k=str();if(keys.has(k))throw Error('duplicate key: '+k);keys.add(k);ws();if(s[i++]!==':')throw Error('colon required')}value(d+1);ws();if(s[i]===end){i++;return}if(s[i++]!==',')throw Error('separator required')}}
 const m=/^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(s.slice(i));if(!m)throw Error('invalid value');i+=m[0].length;
 }
 value(0);ws();if(i!==s.length)throw Error('trailing input');return JSON.parse(s);
}
module.exports={parseIngress};
if(require.main===module){const assert=require('node:assert/strict');const cases=[['ordinary','{"command":"observe","input":null}',true],['nested','{"a":{"x":1},"b":{"x":2}}',true],['escaped key','{"a":1,"\\u0061":2}',false],['duplicate command','{"command":"authorize","command":"observe","input":null}',false],['nested duplicate','{"a":[{"x":1,"x":2}]}',false],['trailing comma','{"a":1,}',false],['trailing text','{}null',false],['array','[1,-2.5e+3,true,false,null,"a\\\"b"]',true],['invalid utf8',Buffer.from([0x22,0xff,0x22]),false],['depth','['.repeat(14)+'0'+']'.repeat(14),false],['byte budget',Buffer.alloc(131073,32),false],['invalid escape','"\\q"',false],['duplicate empty','{"":0,"":1}',false],['leading zero','01',false]];let passed=0;for(const [id,input,ok] of cases){const b=Buffer.isBuffer(input)?input:Buffer.from(input);if(ok)assert.deepEqual(parseIngress(b),JSON.parse(b.toString('utf8')));else assert.throws(()=>parseIngress(b));passed++;}console.log(JSON.stringify({passed,total:cases.length,authority:'NONE',independentReview:'NOT_PERFORMED'}));}
