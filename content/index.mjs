import {modules,coreLessons} from './lessons.mjs';
import {cases} from './cases.mjs';
import {cpp} from './code.mjs';
import {componentDetails,caseTradeoffs} from './case-components.mjs';
import {umlClass,umlSequence} from './uml.mjs';
import {fundamentals} from './fundamentals.mjs';
import {buildingBlocks} from './building-blocks.mjs';
import {databases} from './databases.mjs';
import {distributedSystems} from './distributed-systems.mjs';
import {lowLevelDesign} from './low-level-design.mjs';
export {modules};
export const lessons=[...coreLessons,...cases].map(l=>({...l,...(caseTradeoffs[l.id]?{advantages:[caseTradeoffs[l.id][0]],disadvantages:caseTradeoffs[l.id][1]}:{}),...(l.id==='uml-class-and-sequence-diagrams'?{diagram:umlClass,secondDiagram:umlSequence}:{}),...(fundamentals[l.id]?{chapter:fundamentals[l.id]}:{}),...(buildingBlocks[l.id]?{chapter:buildingBlocks[l.id]}:{}),...(databases[l.id]?{chapter:databases[l.id]}:{}),...(distributedSystems[l.id]?{chapter:distributedSystems[l.id]}:{}),...(lowLevelDesign[l.id]?{chapter:lowLevelDesign[l.id]}:{}),code:cpp[l.id]||null,minutes:(['fundamentals','building-blocks','databases','distributed-systems','low-level-design'].includes(l.module))?24:l.module==='case-studies'?18:8}));
export const byId=id=>lessons.find(l=>l.id===id);
export const byModule=id=>lessons.filter(l=>l.module===id);
export const pathFor=l=>'/learn/'+l.id+'/';
export function lessonMarkdown(l){
 const list=a=>a.map(x=>'- '+x).join('\n');
 if(l.chapter){const c=l.chapter;return [
  '## Introduction and motivation\n'+c.intro,
  '## Prerequisite concepts\n'+l.prerequisites,
  '## The problem before this technology\n'+c.problem,
  '## Why this technology is required\n'+l.explanation,
  '## Detailed definition\n'+c.definition,
  '## Intuitive real-world analogy\n'+l.analogy,
  '## Internal architecture\n{{diagram}}\n\n'+c.architecture,
  '## Step-by-step working\n'+l.working.map((x,i)=>(i+1)+'. '+x.trim()).join('\n')+'\n\n'+c.mechanism,
  '## Types and classifications\n'+l.tradeoff,
  '## Algorithms and internal mechanisms\n'+c.mechanism,
  '## Numerical example\n'+c.numbers,
  '## Practical implementation\n'+c.practical+(l.code?'\n\n```cpp\n'+l.code+'\n```':'') ,
  '## Real-world use cases\n'+c.uses,
  '## Advantages and disadvantages\n### Advantages\n'+list(l.advantages)+'\n\n### Limitations\n'+l.disadvantages,
  '## Comparison and design trade-offs\n'+c.tradeoffs,
  '## Scalability and performance considerations\n'+c.performance,
  '## Failure scenarios and recovery\n'+c.failure,
  '## Common misconceptions and mistakes\n'+c.mistakes+'\n\n'+l.mistake,
  '## Interview questions and answers\n'+c.interviews,
  '## Interactive MCQs\n{{quizzes}}',
  '## Chapter summary and revision notes\n'+c.revision
 ].join('\n\n')}
 return [
  '## Definition\n'+l.definition,
  '## Prerequisites\n'+l.prerequisites,
  ...(l.functional?['## Functional requirements\n'+l.functional,'## Non-functional requirements\n'+l.nonfunctional,'## Capacity estimation\n'+l.capacity,'## API design\n'+l.api.split(';').map(x=>'- `'+x.trim()+'`').join('\n'),'## Database schema\n'+l.schema.split(';').map(x=>'- `'+x.trim()+'`').join('\n')]:['## Intuition\n'+l.explanation]),
  '## Real-world analogy\n'+l.analogy,
  '## Architecture\n{{diagram}}',
  '## Step-by-step working\n'+l.working.map((x,i)=>(i+1)+'. '+x.trim()).join('\n'),
  ...(l.functional?['## Component design\n'+list(componentDetails[l.id]||[]),'## Scalability\n'+l.scalability,'## Failure handling\n'+l.failure]:['## Implementation example\n'+l.example+(l.code?'\n\n```cpp\n'+l.code+'\n```':'')]),
  '## Advantages\n'+list(l.advantages),
  '## Disadvantages\n'+l.disadvantages,
  '## Trade-offs\n'+l.tradeoff,
  '## Interview question\n**'+l.question+'**\n\n'+l.answer,
  '## Common mistakes\n'+l.mistake,
  '## Quick quiz\n{{quiz}}'
 ].join('\n\n');
}
export const glossaries=lessons.map(l=>({term:l.title,definition:l.definition,id:l.id}));
