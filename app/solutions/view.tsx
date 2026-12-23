import type { Metadata } from 'next';
import { localize, type Route } from '../language';
import {catalog} from '../catalog';
import {Intro,ContactLink} from '../components/Intro';
export function generateMetadata({params:{lang}}:Route): Metadata {
  const {t}=localize(lang);
  return {title:t("Solutions métier | ORQ SOLUTIONS", "Business solutions | ORQ SOLUTIONS", "حلول الأعمال | ORQ SOLUTIONS"),description:t("Découvrez nos quatre domaines d’activité : IA, ingénierie logicielle, transformation digitale et produits SaaS.", "Explore AI, software engineering, digital transformation and SaaS products.", "اكتشف حلول الذكاء الاصطناعي وهندسة البرمجيات والتحول الرقمي والمنتجات السحابية.")};
}
export default function Solutions({params:{lang="fr"}}:Route){
  const {t,url}=localize(lang);
  const {services,sectors,processSteps}=catalog(lang);

  return <div className="shell inside">
    <Intro label={t("Solutions", "Solutions", "الحلول")} title={t("Nos quatre domaines d’activité", "Our four areas of expertise", "مجالات عملنا الأربعة")}>{t("Découvrez chaque domaine à travers un exemple concret.", "Explore each area through a practical example.", "تعرّف على كل مجال من خلال مثال عملي.")}</Intro>
    <div className="tiles service-grid">{services.map(({icon:Icon,title,summary,copy,example},i)=>
      <article key={title} id={'solution-'+i}><Icon/><h2>{title}</h2><p><strong>{summary}</strong></p><p>{copy}</p><p className="example">{example}</p></article>)}</div>
    <ContactLink lang={lang}/>
  </div>
}
