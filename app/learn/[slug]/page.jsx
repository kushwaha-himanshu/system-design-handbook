import {lessons,byId} from '../../../content/index.mjs';
import Lesson from '../../../components/Lesson';
import {notFound} from 'next/navigation';
export function generateStaticParams(){return lessons.map(l=>({slug:l.id}))}
export const dynamicParams=false;
export async function generateMetadata({params}){const {slug}=await params;const l=byId(slug);return {title:l?.title||'Lesson',description:l?.definition}}
export default async function Page({params}){const {slug}=await params;const l=byId(slug);if(!l)notFound();return <Lesson lesson={l}/>}
