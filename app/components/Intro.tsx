import { localize, type Language } from '../language';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
export function Intro({label,title,children}:{label:string,title:string,children:React.ReactNode}){
  return <div className="intro"><p className="label">{label}</p><h1>{title}</h1><p>{children}</p></div>
}
export function ContactLink({lang}:{lang:Language}){
  const {t,url}=localize(lang);

  return <Link className="button" href={url("/contact")}>{t("Parlons de votre projet ", "Let’s discuss your project ", "لنتحدث عن مشروعك ")}<ArrowUpRight size={18}/></Link>
}
