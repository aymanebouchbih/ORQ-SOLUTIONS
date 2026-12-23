'use client';
import { localize, type Language } from '../language';
import {useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight} from 'lucide-react';
import {getServices} from '../services';
import Link from 'next/link';
import styles from './Services.module.css';

export function Services({lang}:{lang:Language}){
  const {t,url}=localize(lang);
  const services=getServices(lang);


  const [active,setActive]=useState(0);
  const track=useRef<HTMLDivElement>(null);
  const current=services[active];
  useEffect(()=>{
    const row=track.current;
    if(!row) return;
    const sync=()=>{
      const width=row.firstElementChild?.getBoundingClientRect().width;
      if(width && width>=row.clientWidth-1){
        const step=row.children[1].getBoundingClientRect().left-row.children[0].getBoundingClientRect().left;
        setActive(Math.max(0,Math.min(services.length-1,Math.round(row.scrollLeft/step))));
      }
    };
    row.addEventListener('scrollend',sync);
    return ()=>row.removeEventListener('scrollend',sync);
  },[]);
  function select(index:number){
    const next=(index+services.length)%services.length;
    setActive(next);
    track.current?.children[next]?.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  return <section className="shell block" id="solutions" aria-labelledby="service-heading">
    <p className="label">{t("Nos services", "Our services", "خدماتنا")}</p>
    <h2 id="service-heading">{t("Nos quatre domaines d’activité", "Our four areas of expertise", "مجالات عملنا الأربعة")}</h2>
    <div className="carousel">
      <button aria-label={t("Service précédent", "Previous service", "المجال السابق")} onClick={()=>select(active-1)}><ArrowLeft/></button>
      <div className={styles.choices} ref={track} role="group" aria-label={t("Choisir un service", "Choose a service", "اختر مجالاً")}>
        {services.map(({title:label,icon:Icon},i)=><button key={label} aria-pressed={active===i}
          aria-controls="response" onClick={()=>select(i)}>
          <Icon aria-hidden size={21}/>{label}
        </button>)}
      </div>
      <button aria-label={t("Service suivant", "Next service", "المجال التالي")} onClick={()=>select(active+1)}><ArrowRight/></button>
    </div>
    <div className={styles.panel} id="response">
      <div aria-live="polite" aria-atomic="true">
        <h3>{current.goal}</h3>
        <p>{current.copy}</p>
        <Link className="inline" href={url("/contact")}>{t("Parlons de votre projet ", "Let’s discuss your project ", "لنتحدث عن مشروعك ")}<ArrowUpRight size={17}/></Link>
      </div>
      <div className={styles.example}>
        <div className={styles.flow} key={active} aria-hidden="true">
          {current.flow.map(([Icon,name])=><span key={name}><Icon size={22}/>{name}</span>)}
        </div>
        <p>{current.example}</p>
      </div>
    </div>
  </section>
}
