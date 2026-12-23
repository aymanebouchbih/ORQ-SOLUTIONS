import type { Metadata } from 'next';
import { localize, type Route } from '../language';
import {Intro,ContactLink} from '../components/Intro';
export function generateMetadata({params:{lang}}:Route): Metadata {
  const {t}=localize(lang);
  return {title:t("Produits SaaS | ORQ SOLUTIONS", "SaaS products | ORQ SOLUTIONS", "منتجات سحابية | ORQ SOLUTIONS"),description:t("Découvrez les fonctions envisagées pour mieux coordonner la réception, les équipes d’étage et la maintenance.", "Explore proposed features for reception, housekeeping and maintenance teams.", "اكتشف الوظائف المقترحة لفرق الاستقبال والتدبير الفندقي والصيانة.")};
}
export default function Products({params:{lang="fr"}}:Route){
  const {t,url}=localize(lang);

  return <div className="shell inside">
    <Intro label={t("SaaS Products","SaaS Products","منتجات البرمجيات السحابية")} title={t("Nos produits SaaS","Our SaaS products","منتجاتنا السحابية")}>{t("ORQ SOLUTIONS conçoit et développe ses propres logiciels en ligne. Nous partons d’un besoin commun à plusieurs entreprises d’un secteur pour créer un produit qui évolue avec ses utilisateurs.", "ORQ SOLUTIONS designs and develops its own cloud software. We start with needs shared by businesses in an industry and refine each product with its users.", "تصمّم ORQ SOLUTIONS وتطوّر برمجياتها السحابية الخاصة. ننطلق من احتياجات مشتركة بين شركات القطاع ونطوّر المنتج مع مستخدميه.")}</Intro>
    <div className="intro"><p className="label">{t("En conception","In design","قيد التصميم")}</p><h2>ORQ Hospitality</h2><p>{t("À chaque changement d’équipe, une demande peut se perdre entre deux messages. Nous étudions une plateforme pour suivre les interventions jusqu’à leur clôture.", "Requests can get lost during shift changes. We’re exploring a platform to track each task through to completion.", "قد تضيع بعض الطلبات عند تبديل المناوبات. ندرس منصة لمتابعة كل مهمة حتى إنجازها.")}</p></div>
    <h2>{t("Fonctionnalités à l’étude", "Features under consideration", "وظائف قيد الدراسة")}</h2>
    <div className="tiles">{[[t("Réception", "Front desk", "الاستقبال"),t("Consulter les chambres prêtes avant de remettre les clés.", "Check which rooms are ready before handing over keys.", "التحقق من الغرف الجاهزة قبل تسليم المفاتيح.")],[t("Équipes d’étage", "Housekeeping", "التدبير الفندقي"),t("Signaler depuis un téléphone la fin du ménage ou un incident à traiter.", "Use a phone to mark cleaning complete or report an issue.", "الإبلاغ عبر الهاتف عن اكتمال التنظيف أو وجود مشكلة.")],[t("Maintenance", "Maintenance", "الصيانة"),t("Attribuer une intervention et prévenir la réception dès sa résolution.", "Assign a job and notify reception when it’s resolved.", "إسناد المهمة وإبلاغ الاستقبال فور حل المشكلة.")]].map(([title,copy])=><article key={title}><h2>{title}</h2><p>{copy}</p></article>)}</div>
    <p>{t("Le produit est en phase de conception et n’est pas commercialisé. Vous travaillez dans l’hôtellerie ? Vos contraintes de terrain nous intéressent.", "This product is in design and is not yet available for sale. If you work in hospitality, we’d like to hear about your daily challenges.", "المنتج قيد التصميم ولم يُطرح للبيع بعد. إن كنت تعمل في الفندقة، يهمنا معرفة التحديات التي تواجهك.")}</p>
    <ContactLink lang={lang}/>
  </div>
}
