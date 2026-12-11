'use strict';
// SPDX-License-Identifier: Apache-2.0
// Local, explicit packaging of pinned public research files. No network, install, publication or deployment.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto');
const pin=require('./foundry-pin.json');
const root=path.resolve(__dirname,'../..');
const dest=process.argv[2];
if(!dest||process.argv.length!==3)throw Error('usage: node research-edition/packaging/build-foundry.cjs OUTPUT_DIRECTORY');
const out=path.resolve(dest);if(fs.existsSync(out))throw Error('destination already exists');
const git=(args)=>cp.execFileSync('git',args,{cwd:root,maxBuffer:16*1024*1024});
const revision=git(['rev-parse','--verify',pin.source_commit+'^{commit}']).toString().trim();if(revision!==pin.source_commit)throw Error('unexpected source revision');
const material=pin.files.map(f=>{const b=git(['show',revision+':'+f.path]);const digest=crypto.createHash('sha1').update('blob '+b.length).update(Buffer.from([0])).update(b).digest('hex');if(digest!==f.blob)throw Error('blob mismatch '+f.path);return {name:path.basename(f.path),b}});
if(new Set(material.map(x=>x.name)).size!==material.length)throw Error('duplicate package names');
fs.mkdirSync(out,{recursive:false});for(const x of material)fs.writeFileSync(path.join(out,x.name),x.b,{flag:'wx'});
const meta={name:'boundarytitan-foundry-research',version:'0.14.0-research',private:true,description:'Pinned research-only Foundry source bundle',license:'(MIT AND Apache-2.0)',engines:{node:'>=24'},scripts:{test:'node cli.cjs --test',demo:'node demo.cjs'}};
fs.writeFileSync(path.join(out,'package.json'),JSON.stringify(meta,null,2)+'\n',{flag:'wx'});
fs.copyFileSync(path.join(__dirname,'demo.cjs'),path.join(out,'demo.cjs'),fs.constants.COPYFILE_EXCL);
fs.copyFileSync(path.join(__dirname,'DEMO-LICENSE.txt'),path.join(out,'DEMO-LICENSE.txt'),fs.constants.COPYFILE_EXCL);
fs.writeFileSync(path.join(out,'SOURCE-PIN.json'),JSON.stringify(pin,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({source:revision,files:material.length,output:out,authority:'NONE',disposition:'BUILT_NOT_TESTED_OR_RELEASED'}));
