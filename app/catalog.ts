import { localize, type Language } from './language';
import {getServices} from './services';

export function catalog(lang:Language){
const {t}=localize(lang);
const services = getServices(lang);
const sectors = [
  [t("Hôtellerie et tourisme", "Hospitality and tourism", "الفندقة والسياحة"),t("Partager le statut des chambres entre la réception et les équipes d’étage pour préparer les arrivées.", "Share room status between reception and housekeeping to prepare for arrivals.", "مشاركة حالة الغرف بين الاستقبال وفريق التنظيف استعداداً لوصول النزلاء."),3],
  [t("Immobilier", "Real estate", "العقارات"),t("Rassembler les demandes de visite, les pièces reçues et les relances dans un dossier par bien.", "Track viewing requests, documents and follow-ups in one file per property.", "جمع طلبات الزيارة والوثائق والمتابعات في ملف لكل عقار."),1],
  [t("Commerce et distribution", "Retail and distribution", "التجارة والتوزيع"),t("Synchroniser les stocks du magasin et de la boutique en ligne après chaque vente.", "Sync in-store and online stock after each sale.", "مزامنة مخزون المتجر الفعلي والإلكتروني بعد كل عملية بيع."),2],
  [t("Finance et assurance", "Finance and insurance", "التمويل والتأمين"),t("Repérer les pièces manquantes d’un dossier pour faciliter le contrôle par un conseiller.", "Flag missing documents to help an adviser review a file.", "تحديد الوثائق الناقصة لتسهيل مراجعة الملف على المستشار."),0],
  [t("Logistique", "Logistics", "الخدمات اللوجستية"),t("Alerter le service client dès qu’une livraison risque de prendre du retard.", "Alert customer service when a delivery may be late.", "تنبيه خدمة العملاء عند احتمال تأخر التوصيل."),2],
  [t("Services aux entreprises", "Business services", "خدمات الشركات"),t("Réunir devis, échéances et livrables dans un espace accessible à chaque client.", "Bring quotes, deadlines and deliverables together in a client workspace.", "جمع عروض الأسعار والمواعيد والتسليمات في مساحة خاصة بكل عميل."),1],
  [t("Industrie", "Manufacturing", "الصناعة"),t("Vérifier que les contrôles obligatoires restent actifs après une mise à jour du logiciel de production.", "Verify that required checks still run after production software updates.", "التحقق من استمرار الفحوصات الإلزامية بعد تحديث برنامج الإنتاج."),1]
] as const;
const processSteps = [
  [t("Analyse métier", "Business analysis", "تحليل الأعمال"),t("Nous suivons une opération réelle avec votre équipe et choisissons un indicateur de progrès.", "We follow a real task with your team and choose a measure of progress.", "نتابع مهمة فعلية مع فريقك ونختار مؤشراً لقياس التقدّم.")],
  [t("Stratégie et architecture", "Strategy and architecture", "الاستراتيجية وهندسة النظام"),t("Nous définissons les priorités, les outils à conserver et les données à protéger.", "We agree on priorities, tools to keep and data to protect.", "نحدّد الأولويات والأدوات التي سنحتفظ بها والبيانات التي يجب حمايتها.")],
  [t("Conception et prototype", "Design and prototyping", "التصميم والنمذجة"),t("Vos utilisateurs essaient une maquette sur un cas concret et signalent les étapes qui posent problème.", "Users try a prototype on a real task and flag difficult steps.", "يجرّب المستخدمون نموذجاً في مهمة واقعية ويحدّدون الخطوات الصعبة.")],
  [t("Développement", "Development", "التطوير"),t("Nous livrons par étapes. Vous vérifiez les fonctions disponibles et décidez des ajustements.", "We deliver in stages. You review each feature and decide what to adjust.", "نسلّم العمل على مراحل وتراجعون الوظائف وتحدّدون التعديلات.")],
  [t("Tests et mise en service", "Testing and launch", "الاختبار والإطلاق"),t("Nous testons les parcours critiques, préparons la reprise des données et accompagnons les utilisateurs.", "We test key workflows, plan data migration and support users.", "نختبر العمليات الأساسية ونجهّز نقل البيانات وندعم المستخدمين.")],
  [t("Amélioration continue", "Continuous improvement", "التحسين المستمر"),t("Nous comparons les usages à l’objectif initial et planifions les prochaines améliorations avec vous.", "We compare usage with your initial goal and plan improvements together.", "نقارن الاستخدام بالهدف الأول ونخطّط للتحسينات معك.")]
];

return {services,sectors,processSteps};
}
