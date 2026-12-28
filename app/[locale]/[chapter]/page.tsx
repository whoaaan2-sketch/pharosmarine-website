import {notFound} from 'next/navigation';
import MarineSite from '../../marine-site';
import {locales,chapters,isLocale,isChapter,pageMetadata} from '../../i18n';
type Props={params:Promise<{locale:string;chapter:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return locales.flatMap(locale=>chapters.filter(chapter=>chapter!=='home').map(chapter=>({locale,chapter})));}
async function resolve(params:Props['params']){const {locale,chapter}=await params;if(!isLocale(locale)||!isChapter(chapter)||chapter==='home')notFound();return {locale,chapter};}
export async function generateMetadata({params}:Props){const {locale,chapter}=await resolve(params);return pageMetadata(locale,chapter);}
export default async function Page({params}:Props){const {locale,chapter}=await resolve(params);return <MarineSite locale={locale} chapter={chapter}/>;}
