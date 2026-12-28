import {notFound} from 'next/navigation';
import MarineSite from '../marine-site';
import {locales,isLocale,pageMetadata} from '../i18n';
type Props={params:Promise<{locale:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return locales.map(locale=>({locale}));}
async function resolve(params:Props['params']){const {locale}=await params;if(!isLocale(locale))notFound();return locale;}
export async function generateMetadata({params}:Props){return pageMetadata(await resolve(params),'home');}
export default async function Page({params}:Props){return <MarineSite locale={await resolve(params)} chapter="home"/>;}
