import {localize, type Language} from './language';
import {BrainCircuit,Code2,Workflow,Cloud,Mail,ListFilter,UserCheck,ShoppingCart,Package,Truck,FileCheck2,Bell,Lightbulb,PanelsTopLeft} from 'lucide-react';

export function getServices(lang:Language){
  const {t}=localize(lang);
  return [
    {
      icon:BrainCircuit, title:t("AI Solutions", "AI Solutions", "حلول الذكاء الاصطناعي"),
      summary:t("Assistants intelligents, agents IA et solutions métier.", "Intelligent assistants, AI agents and business solutions.", "مساعدون أذكياء ووكلاء ذكاء اصطناعي وحلول للأعمال."),
      goal:t("Des assistants et agents IA pour vos équipes", "AI assistants and agents for your teams", "مساعدون ووكلاء أذكياء لفرقك"),
      copy:t("Nous développons des assistants et des agents IA qui consultent vos documents, classent les demandes et préparent des réponses adaptées à votre métier.", "We build AI assistants and agents that search your documents, sort requests and draft replies tailored to your business.", "نطوّر مساعدين ووكلاء أذكياء يبحثون في وثائقكم ويصنّفون الطلبات ويقترحون ردوداً تناسب نشاطكم."),
      example:t("Le support repère une panne urgente parmi les demandes courantes et valide son transfert au bon technicien.", "Support staff spot an urgent outage among routine requests and approve its transfer to the right technician.", "يكتشف فريق الدعم عطلاً عاجلاً بين الطلبات العادية ويوافق على إحالته إلى الفني المناسب."),
      flow:[[Mail,t("Message", "Message", "رسالة")],[ListFilter,t("Tri par IA", "AI sorting", "فرز ذكي")],[UserCheck,t("Validation", "Approval", "اعتماد")]]
    },
    {
      icon:Code2, title:t("Software Engineering", "Software Engineering", "هندسة البرمجيات"),
      summary:t("Applications et systèmes sur mesure.", "Custom applications and systems.", "تطبيقات وأنظمة حسب الطلب."),
      goal:t("Des applications et systèmes sur mesure", "Custom applications and systems", "تطبيقات وأنظمة حسب الطلب"),
      copy:t("Nous concevons avec vos équipes des applications et des systèmes adaptés à vos règles de gestion et à vos outils existants.", "We work with your teams to build applications and systems around your business rules and existing tools.", "نصمّم مع فرقكم تطبيقات وأنظمة تتوافق مع قواعد عملكم وأدواتكم الحالية."),
      example:t("Un vendeur retrouve la date d’expédition pendant son appel avec le client, sans solliciter l’entrepôt.", "A salesperson can check shipping dates during a call without contacting the warehouse.", "يتحقّق البائع من موعد الشحن أثناء مكالمة العميل دون الاتصال بالمستودع."),
      flow:[[ShoppingCart,t("Vente", "Sale", "بيع")],[Package,t("Préparation", "Packing", "تجهيز")],[Truck,t("Expédition", "Shipping", "شحن")]]
    },
    {
      icon:Workflow, title:t("Digital Transformation", "Digital Transformation", "التحول الرقمي"),
      summary:t("Automatisation, intégration et optimisation des processus.", "Process automation, integration and optimisation.", "أتمتة العمليات وتكاملها وتحسينها."),
      goal:t("Des outils connectés et des tâches automatisées", "Connected tools and automated tasks", "ربط الأدوات وأتمتة المهام"),
      copy:t("Nous analysons vos processus, intégrons vos outils et automatisons les étapes répétitives pour réduire les délais et les erreurs de saisie.", "We review your processes, integrate your tools and automate repetitive steps to cut delays and data entry errors.", "نحلّل عملياتكم ونربط أدواتكم ونؤتمت الخطوات المتكررة لتقليل التأخير وأخطاء الإدخال."),
      example:t("Dès que le client signe son devis, la commande est créée et l’équipe de livraison reçoit une notification.", "Once a customer signs a quote, an order is created and the delivery team is notified.", "بمجرد توقيع العميل على عرض السعر، يُنشأ الطلب ويصل إشعار إلى فريق التوصيل."),
      flow:[[FileCheck2,t("Signature", "Signature", "توقيع")],[Package,t("Commande", "Order", "طلب")],[Bell,t("Alerte", "Alert", "تنبيه")]]
    },
    {
      icon:Cloud, title:t("SaaS Products", "SaaS Products", "منتجات البرمجيات السحابية"),
      summary:t("Conception et développement de produits logiciels propriétaires.", "Design and development of our own proprietary software products.", "تصميم وتطوير منتجاتنا البرمجية الخاصة."),
      goal:t("Nos propres logiciels en ligne", "Our own cloud software", "برمجياتنا السحابية الخاصة"),
      copy:t("Nous concevons et développons nos propres produits SaaS à partir des besoins que nous identifions auprès des professionnels de chaque secteur.", "We design and develop our own SaaS products based on the needs of professionals in each industry.", "نصمّم ونطوّر منتجاتنا السحابية الخاصة انطلاقاً من احتياجات المهنيين في كل قطاع."),
      example:t("Un portail partagé peut permettre aux équipes de centraliser les demandes, de les attribuer et de suivre leur traitement.", "A shared portal can help teams collect, assign and track requests.", "يمكن لبوابة مشتركة أن تتيح للفرق جمع الطلبات وتوزيعها ومتابعة معالجتها."),
      flow:[[Lightbulb,t("Besoin", "Need", "حاجة")],[PanelsTopLeft,t("Maquette", "Prototype", "نموذج")],[Code2,t("Logiciel", "Software", "برنامج")]]
    }
  ] as const;
}
