import {Brand} from './components/Brand';
import {Perspectives} from './components/Perspectives';
import { localize, type Route } from './language';
import Link from 'next/link';
import {ArrowRight,ArrowUpRight,BrainCircuit,Cloud,Database} from 'lucide-react';
import {Services} from './components/Services';

export default function Home({params:{lang="fr"}}:Route){
  const {t,url}=localize(lang);

  return <>
    <section className="hero">
      <div className="shell">
        <div>
          <p className="label">ORQ SOLUTIONS</p>
          <h1>{t("Des solutions intelligentes ", "Intelligent solutions ", "حلول ذكية ")}<em>{t("pour les entreprises", "for businesses", "للشركات")}</em></h1>
          <p>{t("Chez ORQ SOLUTIONS, nous combinons intelligence artificielle, ingénierie logicielle, automatisation des processus et innovation digitale pour concevoir vos outils métier et développer nos propres produits SaaS.", "At ORQ SOLUTIONS, we combine AI, software engineering, process automation and digital innovation to build your business tools and our own SaaS products.", "في ORQ SOLUTIONS، نجمع بين الذكاء الاصطناعي وهندسة البرمجيات وأتمتة العمليات والابتكار الرقمي لبناء أدوات تناسب أعمالكم وتطوير منتجاتنا السحابية الخاصة.")}</p>
          <div className="actions"><Link className="button" href={url("/solutions")}>{t("Découvrir nos solutions ", "Explore our solutions ", "اكتشف حلولنا ")}<ArrowRight size={18}/></Link>
          <Link className="inline" href={url("/contact")}>{t("Parlons de votre projet ", "Let’s discuss your project ", "لنتحدث عن مشروعك ")}<ArrowUpRight size={17}/></Link></div>
        </div>
        <div className="orbital" aria-hidden="true">
          <svg viewBox="0 0 480 480" fill="none" stroke="currentColor">
            <circle cx="240" cy="240" r="222" strokeDasharray="1 6"/>
            <circle cx="240" cy="240" r="164"/>
            {[-35,35,90].map(angle=><ellipse key={angle} cx="240" cy="240" rx="213" ry="93" transform={'rotate('+angle+' 240 240)'}/>)}
          </svg>
          <Brand dark/>
          <span><BrainCircuit/></span><span><Cloud/></span><span><Database/></span>
        </div>
      </div>
    </section>
    <Services lang={lang}/>
    <Perspectives lang={lang}/>

    <section className="shell block"><p className="label">{t("Notre démarche", "Our approach", "منهجنا")}</p><h2>{t("Du premier échange à la mise en service", "From first conversation to launch", "من اللقاء الأول إلى الإطلاق")}</h2>
      <div className="paths service-grid">{[['expertise',t("Comment se déroule un projet ?", "How does a project work?", "كيف ننفّذ المشروع؟")],['industries',t("Quels usages dans votre secteur ?", "What could this look like in your industry?", "كيف نطبّق الحلول في قطاعك؟")]].map(([path,label])=><Link href={url('/'+path)} key={path}>{label}<ArrowUpRight/></Link>)}</div>
    </section>
  </>
}
