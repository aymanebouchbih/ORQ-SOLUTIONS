import type { Metadata } from 'next';
import { localize, type Route } from '../language';
import {catalog} from '../catalog';
import {Intro} from '../components/Intro';
import Link from 'next/link';
export function generateMetadata({params:{lang}}:Route): Metadata {
  const {t}=localize(lang);
  return {title:t("Secteurs et cas d’usage | ORQ SOLUTIONS", "Industries and use cases | ORQ SOLUTIONS", "القطاعات وحالات الاستخدام | ORQ SOLUTIONS"),description:t("Sept exemples de solutions possibles dans l’hôtellerie, le commerce, la finance, les services et l’industrie.", "Seven potential applications across hospitality, retail, finance, services and manufacturing.", "سبعة أمثلة لحلول ممكنة في الفندقة والتجارة والتمويل والخدمات والصناعة.")};
}
export default function Industries({params:{lang="fr"}}:Route){
  const {t,url}=localize(lang);
  const {services,sectors,processSteps}=catalog(lang);

  return <div className="shell inside">
    <Intro label={t("Secteurs", "Industries", "القطاعات")} title={t("Quels usages dans votre secteur ?", "What could this look like in your industry?", "كيف نطبّق الحلول في قطاعك؟")}>{t("Découvrez comment nos quatre domaines d’activité répondent à des besoins concrets dans sept secteurs.", "See how our four areas of expertise address practical needs across seven industries.", "اكتشف كيف تلبّي مجالات عملنا الأربعة احتياجات عملية في سبعة قطاعات.")}</Intro>
    <div className="rows">{sectors.map(([title,copy,index],i)=><article key={title}><small>0{i+1}</small><h2>{title}</h2><div><p>{copy}</p><Link className="inline" href={url('/solutions#solution-'+index)}>{services[index].title} ↗</Link></div></article>)}</div>
  </div>
}
