import {modules,coreLessons} from './lessons.mjs';
import {cases} from './cases.mjs';
import {cpp} from './code.mjs';
import {componentDetails,caseTradeoffs} from './case-components.mjs';
import {umlClass,umlSequence} from './uml.mjs';
export {modules};
export const lessons=[...coreLessons,...cases].map(l=>({...l,...(caseTradeoffs[l.id]?{advantages:[caseTradeoffs[l.id][0]],disadvantages:caseTradeoffs[l.id][1]}:{}),...(l.id==='uml-class-and-sequence-diagrams'?{diagram:umlClass,secondDiagram:umlSequence}:{}),code:cpp[l.id]||null,minutes:l.module==='case-studies'?18:l.module==='low-level-design'?12:8}));
export const byId=id=>lessons.find(l=>l.id===id);
export const byModule=id=>lessons.filter(l=>l.module===id);
export const pathFor=l=>'/learn/'+l.id+'/';
export function lessonMarkdown(l){
 const list=a=>a.map(x=>'- '+x).join('\n');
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
