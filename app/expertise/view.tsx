import {ServiceLinks} from '../components/ServiceLinks';
import type { Metadata } from 'next';
import { localize, type Route } from '../language';
import {catalog} from '../catalog';
import {Intro,ContactLink} from '../components/Intro';
export function generateMetadata({params:{lang}}:Route): Metadata {
  const {t}=localize(lang);
  return {title:t("Expertise et méthode | ORQ SOLUTIONS", "Expertise and approach | ORQ SOLUTIONS", "الخبرة والمنهجية | ORQ SOLUTIONS"),description:t("Les six étapes d’un projet technologique, du premier atelier métier au suivi des usages.", "Six stages of a technology project, from discovery to ongoing improvement.", "ست مراحل لمشروع برمجي من تحليل الاحتياجات إلى متابعة الاستخدام.")};
}
export default function Expertise({params:{lang="fr"}}:Route){
  const {t,url}=localize(lang);
  const {services,sectors,processSteps}=catalog(lang);

  return <div className="shell inside">
    <Intro label={t("Expertise", "Expertise", "الخبرات")} title={t("Comment se déroule un projet ?", "How does a project work?", "كيف ننفّذ المشروع؟")}>{t("À chaque étape, vos équipes peuvent tester les choix proposés et ajuster les priorités.", "At every stage, your team can test our proposals and adjust priorities.", "في كل مرحلة يمكن لفريقك اختبار المقترحات وتعديل الأولويات.")}</Intro>
    <div className="rows">{processSteps.map(([title,copy],i)=><article key={title}><small>0{i+1}</small><h2>{title}</h2><p>{copy}</p></article>)}</div>
    <ServiceLinks lang={lang}/>
    <ContactLink lang={lang}/>
  </div>
}
