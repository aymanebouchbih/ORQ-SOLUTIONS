import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {localize, type Language} from '../language';
import {getServices} from '../services';

export function ServiceLinks({lang}:{lang:Language}){
  const {t,url}=localize(lang);
  return <section className="domains">
    <h2>{t("Nos quatre domaines d’activité","Our four areas of expertise","مجالات عملنا الأربعة")}</h2>
    <div className="paths service-grid">
      {getServices(lang).map(({title,summary,icon:Icon},i)=>
        <Link key={title} href={url('/solutions#solution-'+i)}>
          <Icon/><span>{title}<span>{summary}</span></span><ArrowUpRight size={18}/>
        </Link>)}
    </div>
  </section>
}
