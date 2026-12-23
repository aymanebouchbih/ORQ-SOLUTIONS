import {emails} from '../emails';
import {Brand} from './Brand';
import { localize, type Language } from '../language';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
export function SiteFooter({lang}:{lang:Language}){
  const {t,url}=localize(lang);

  return <footer><div className="shell">
    <div className="columns">
      <div><Link href={url("/")}><Brand dark/></Link>
        <p>{t("IA, ingénierie logicielle, transformation digitale et produits SaaS.", "AI, software engineering, digital transformation and SaaS products.", "الذكاء الاصطناعي وهندسة البرمجيات والتحول الرقمي والمنتجات السحابية.")}</p>
        <a className="inline" href={`mailto:${emails.office}`}><bdi dir="ltr">{emails.office}</bdi> <ArrowUpRight size={16}/></a>
      </div>
      <div><strong>{t("Nos métiers", "What we do", "مجالات عملنا")}</strong><Link href={url("/solutions")}>{t("Solutions", "Solutions", "الحلول")}</Link><Link href={url("/expertise")}>{t("Expertise", "Expertise", "الخبرات")}</Link><Link href={url("/industries")}>{t("Secteurs", "Industries", "القطاعات")}</Link><Link href={url("/products")}>{t("Produits SaaS", "SaaS products", "المنتجات السحابية")}</Link></div>
      <div><strong>ORQ SOLUTIONS</strong><Link href={url("/contact")}>{t("Contact", "Contact", "تواصل معنا")}</Link></div>
    </div>
    <div className="legal">© {new Date().getFullYear()} ORQ SOLUTIONS <a href="#top">{t("Haut de page ↑", "Back to top ↑", "أعلى الصفحة ↑")}</a></div>
  </div></footer>
}
