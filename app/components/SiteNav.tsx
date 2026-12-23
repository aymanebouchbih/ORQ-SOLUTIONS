'use client';
import {LanguageIcons} from './LanguageIcons';
import {Brand} from './Brand';
import { localize, type Language } from '../language';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const paths = ['/solutions','/expertise','/industries','/products','/contact'];

export function SiteNav({lang}:{lang:Language}){
  const {t,url}=localize(lang);
const links = [t("Solutions", "Solutions", "الحلول"),t("Expertise", "Expertise", "الخبرات"),t("Secteurs", "Industries", "القطاعات"),t("Produits", "Products", "المنتجات"),t("Contact", "Contact", "تواصل معنا")];

  const [open,setOpen] = useState(false);
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  return <header onKeyDown={event=>{
    if(event.key==='Escape' && open){setOpen(false); toggle.current?.focus()}
  }} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget)) setOpen(false)}}>
    <div className="shell bar">
      <Link href={url("/")} aria-label={t("ORQ SOLUTIONS, accueil", "ORQ SOLUTIONS home", "الصفحة الرئيسية لـ ORQ SOLUTIONS")} onClick={()=>setOpen(false)}><Brand/></Link>
      <LanguageIcons lang={lang} path={path}/>
      <button ref={toggle} className="menu" aria-label={open?t("Fermer le menu", "Close menu", "إغلاق القائمة"):t("Ouvrir le menu", "Open menu", "فتح القائمة")} aria-controls="navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav id="navigation" aria-label={t("Navigation principale", "Main navigation", "التنقل الرئيسي")} className={open?'open':''}>
        {links.map((label,i)=><Link key={label} href={url(paths[i])} aria-current={path===url(paths[i])?'page':undefined} onClick={()=>setOpen(false)}>{label}{paths[i]==="/contact" && <ArrowUpRight size={16}/>}</Link>)}
      </nav>
    </div>
  </header>
}
