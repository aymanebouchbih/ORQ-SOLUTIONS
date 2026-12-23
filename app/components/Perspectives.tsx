import {BrainCircuit, Workflow, Layers3} from 'lucide-react';
import {localize, type Language} from '../language';
import styles from './Perspectives.module.css';

export function Perspectives({lang}:{lang:Language}) {
  const {t}=localize(lang);
  const topics=[
    {
      Icon:BrainCircuit,
      title:t('Des agents IA spécialisés par métier','AI agents for specific roles','وكلاء ذكاء اصطناعي حسب المهنة'),
      copy:t('Nous voulons permettre aux équipes de déléguer le tri des demandes et la préparation des réponses, tout en gardant la décision finale.',
        'We want teams to be able to delegate request sorting and draft replies to AI agents while keeping the final decision.',
        'نسعى إلى تمكين الفرق من تفويض فرز الطلبات وصياغة الردود الأولية لوكلاء أذكياء مع الاحتفاظ بالقرار النهائي.')
    },
    {
      Icon:Workflow,
      title:t('Intégration des outils et automatisation des processus','Tool integration and process automation','تكامل الأدوات وأتمتة العمليات'),
      copy:t('Nous relions vos applications pour que les données circulent automatiquement entre vos équipes, sans saisies répétées.',
        'We connect your applications so teams can share data automatically without entering it twice.',
        'نربط تطبيقاتكم لتنتقل البيانات تلقائياً بين فرقكم دون الحاجة إلى إدخالها أكثر من مرة.')
    },
    {
      Icon:Layers3,
      title:t('Des produits SaaS pour tous les secteurs','SaaS products for every industry','منتجات سحابية لجميع القطاعات'),
      copy:t('Nous travaillons avec des entreprises de tous les secteurs pour concevoir des logiciels adaptés à leurs métiers. Notre ambition est de tester chaque prototype avec les équipes qui utiliseront le produit.',
        'We work with businesses across all industries to design software around their needs. We aim to test each prototype with the teams who will use the product.',
        'نعمل مع شركات من جميع القطاعات لتصميم برمجيات تناسب طبيعة عملها. نسعى إلى اختبار كل نموذج أولي مع الفرق التي ستستخدم المنتج.')
    }
  ];

  return <section id="perspectives" className={'shell '+styles.section} aria-labelledby="perspectives-title">
    <div className={styles.heading}>
      <h2 id="perspectives-title">{t('Nos perspectives','Our outlook','آفاقنا')}</h2>
      <p>{t('Trois pistes que nous explorons pour simplifier le quotidien des équipes.',
        'We’re exploring three ways to make everyday work easier for teams.',
        'ثلاثة مسارات نستكشفها لتبسيط العمل اليومي للفرق.')}</p>
      <svg viewBox="0 0 400 150" aria-hidden="true" fill="none">
        {Array.from({length:18},(_,i)=>
          <path key={i} d={`M0 ${46+i*5} C130 ${-60+i*10} 202 ${240-i*10} 400 ${24+i*6}`}
            stroke={i===8?'var(--lime)':'#93acff'} strokeWidth={i===8?2:1} opacity={i===8?1:0.48}/>)}
      </svg>
    </div>
    <ul>{topics.map(({Icon,title,copy})=>
      <li key={title}>
        <Icon size={25} strokeWidth={1.7} aria-hidden="true"/>
        <div><h3>{title}</h3><p>{copy}</p></div>
      </li>
    )}</ul>
  </section>;
}
