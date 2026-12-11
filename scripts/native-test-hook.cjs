'use strict';
// Experimental adapter: original Jest assertions; native runner, no silent fallback.
const ts=require('typescript'),fs=require('node:fs'),t=require('node:test');
const {expect}=require('expect');
const opts=ts.readConfigFile(require('node:path').resolve('tsconfig.json'),ts.sys.readFile);
if(opts.error)throw Error('tsconfig read failed');
const parsed=ts.convertCompilerOptionsFromJson(opts.config.compilerOptions,process.cwd());
if(parsed.errors.length)throw Error('tsconfig conversion failed');
require.extensions['.ts']=(mod,file)=>{
 const result=ts.transpileModule(fs.readFileSync(file,'utf8'),{fileName:file,compilerOptions:parsed.options,reportDiagnostics:true});
 if(result.diagnostics?.some(x=>x.category===ts.DiagnosticCategory.Error))throw Error('transpile diagnostic: '+file);
 mod._compile(result.outputText,file);
};
global.expect=expect;
global.test=global.it=(name,fn,timeout)=>t.test(name,{timeout:timeout??30000},fn);
global.describe=(name,fn)=>t.describe(name,fn);
