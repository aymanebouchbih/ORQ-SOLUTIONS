import {emails} from '../emails';
import type { Metadata } from 'next';
import { localize, type Route } from '../language';
import {Intro} from '../components/Intro';
import {ArrowUpRight} from 'lucide-react';
import {ContactForm} from './ContactForm';
export function generateMetadata({params:{lang}}:Route): Metadata {
  const {t}=localize(lang);
  return {title:t("Contact | ORQ SOLUTIONS", "Contact | ORQ SOLUTIONS", "تواصل معنا | ORQ SOLUTIONS"),description:t("Parlez à ORQ SOLUTIONS de vos besoins en IA, logiciels sur mesure, transformation digitale ou produits SaaS, même sans cahier des charges.", "Discuss AI, custom software, digital transformation or SaaS with ORQ SOLUTIONS, even without a technical brief.", "ناقش احتياجاتك البرمجية مع ORQ SOLUTIONS حتى دون وثيقة متطلبات تقنية.")};
}
export default function Contact({params:{lang="fr"}}:Route){
  const {t}=localize(lang);
  const contacts = [
    [t("Demandes générales","General enquiries","استفسارات عامة"), emails.office],
    [t("Projets et devis","Projects and quotes","المشاريع وعروض الأسعار"), emails.sales],
    [t("Assistance technique","Technical support","الدعم التقني"), emails.technical],
    [t("Facturation","Billing","الفواتير"), emails.finance],
  ];

  return <div className="shell inside">
    <Intro label={t("Contact", "Contact", "تواصل معنا")} title={t("Parlons de votre projet", "Let’s discuss your project", "لنتحدث عن مشروعك")}>{t("Décrivez votre activité, la difficulté rencontrée et ce que vous aimeriez améliorer. Vous pouvez commencer sans cahier des charges.", "Tell us about your business, the problem and what you want to improve. You can start without technical specifications.", "صف نشاطك والمشكلة وما ترغب في تحسينه. يمكنك البدء دون إعداد مواصفات تقنية.")}</Intro>
    <section className="contact-layout" aria-label={t("Formulaire de contact", "Contact form", "نموذج التواصل")}>
      <ContactForm lang={lang}/>
      <aside className="mailbox contact-direct">
        <h2>{t("Nos coordonnées","Contact details","بيانات التواصل")}</h2>
        {contacts.map(([label,email])=>
          <a key={email} href={'mailto:'+email}>
            <strong>{label} <ArrowUpRight size={16}/></strong>
            <bdi dir="ltr">{email}</bdi>
          </a>
        )}
      </aside>
    </section>
  </div>
}
