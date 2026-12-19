import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync,statSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {lessons,modules,lessonMarkdown,pathFor} from '../content/index.mjs';
const routes=['/','/roadmap/','/hld/','/lld/','/case-studies/','/interview/','/glossary/','/progress/',...lessons.map(pathFor)];
assert.equal(lessons.length,49);
assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length);
assert.equal(modules.length,6);
for(const l of lessons){
 for(const key of ['definition','prerequisites','analogy','diagram','tradeoff','question','answer','mistake','disadvantages'])assert(l[key],l.id+' missing '+key);
 assert(l.working.length>=3,l.id+' missing steps');
 assert.equal(l.quiz.options.length,3,l.id+' quiz choices');
 assert(l.quiz.options[l.quiz.correct]&&l.quiz.explanation,l.id+' quiz');
 if(['fundamentals','building-blocks','databases','distributed-systems','low-level-design'].includes(l.module)){
  assert.equal(l.chapter.quizzes.length,5,l.id+' needs five MCQs');
  for(const quiz of l.chapter.quizzes)assert(quiz.options[quiz.correct]&&quiz.explanation,l.id+' invalid expanded MCQ');
 }
 if(l.module==='case-studies')for(const key of ['functional','nonfunctional','capacity','api','schema','scalability','failure'])assert(l[key],l.id+' '+key);
 const required=['fundamentals','building-blocks','databases','distributed-systems','low-level-design'].includes(l.module)?['Introduction and motivation','Prerequisite concepts','The problem before this technology','Detailed definition','Internal architecture','Step-by-step working','Numerical example','Practical implementation','Failure scenarios and recovery','Interview questions and answers','Interactive MCQs','Chapter summary and revision notes']:['Definition','Prerequisites','Real-world analogy','Architecture','Step-by-step working','Advantages','Disadvantages','Trade-offs','Interview question','Common mistakes','Quick quiz'];
 for(const h of required)assert(lessonMarkdown(l).includes('## '+h),l.id+' '+h);
}
const out=resolve('out');
function fileFor(path){const p=resolve(out,'.'+path);return existsSync(p)&&statSync(p).isDirectory()?join(p,'index.html'):p}
let linkCount=0;const checked=new Set();
for(const route of routes){
 const file=fileFor(route);assert(existsSync(file),route+' missing');
 const html=readFileSync(file,'utf8');assert(html.includes('<h1'),route+' no heading');
 for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const link=match[1].replaceAll('&amp;','&');
  if(link.startsWith('//')||!link.startsWith('/')&&!link.startsWith('#'))continue;
  const target=new URL(link,'https://example.test'+route),id=decodeURIComponent(target.hash.slice(1)),path=decodeURIComponent(target.pathname);
  const checkKey=path+'#'+id;if(checked.has(checkKey))continue;checked.add(checkKey);linkCount++;
  const f=fileFor(path);assert(existsSync(f),route+' broken link '+link);
  if(id&&f.endsWith('.html'))assert(readFileSync(f,'utf8').includes('id="'+id+'"'),route+' missing anchor '+link);
 }
}
assert(existsSync(join(out,'404.html')));
const temp=resolve('.test-cpp');mkdirSync(temp,{recursive:true});
let compiled=0;
try{
 try{execFileSync('g++',['--version'],{stdio:'ignore'})}catch{console.log('g++ unavailable; skipped C++ compile test.')}
 try{execFileSync('g++',['--version'],{stdio:'ignore'});for(const l of lessons.filter(l=>l.code)){
  const file=join(temp,l.id+'.cpp'),bin=join(temp,l.id);writeFileSync(file,l.code);execFileSync('g++',['-std=c++17','-Wall','-Wextra',file,'-o',bin],{stdio:'pipe'});execFileSync(bin,{stdio:'pipe'});compiled++;
 }}catch(e){if(e.code!=='ENOENT')throw e}
}finally{rmSync(temp,{recursive:true,force:true})}
console.log('PASS: '+lessons.length+' complete lessons and quizzes; '+routes.length+' exported pages; '+linkCount+' unique internal links/assets/anchors; '+compiled+' compiled and executed C++ examples.');
