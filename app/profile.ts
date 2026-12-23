import {localize, type Language} from './language';

export function companyProfile(lang:Language){
  const {t}=localize(lang);
  return t(
    "ORQ SOLUTIONS est une entreprise technologique spécialisée dans la conception et le développement de solutions intelligentes pour les entreprises. Nous combinons intelligence artificielle, ingénierie logicielle, automatisation des processus et innovation digitale.",
    "ORQ SOLUTIONS is a technology company that designs and develops intelligent business solutions. We combine artificial intelligence, software engineering, process automation and digital innovation.",
    "ORQ SOLUTIONS شركة تكنولوجية متخصصة في تصميم وتطوير حلول ذكية للشركات. نجمع بين الذكاء الاصطناعي وهندسة البرمجيات وأتمتة العمليات والابتكار الرقمي."
  );
}
