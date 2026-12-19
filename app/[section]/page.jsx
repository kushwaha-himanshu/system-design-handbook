import {Catalog} from '../../components/Catalog';
import {notFound} from 'next/navigation';
const sections=['roadmap','hld','lld','case-studies','interview','glossary','progress'];
export function generateStaticParams(){return sections.map(section=>({section}))}
export const dynamicParams=false;
export async function generateMetadata({params}){const {section}=await params;return {title:section.split('-').map(s=>s[0].toUpperCase()+s.slice(1)).join(' ')}}
export default async function Page({params}){const {section}=await params;if(!sections.includes(section))notFound();return <Catalog section={section}/>}
