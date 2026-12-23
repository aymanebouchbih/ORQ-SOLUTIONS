'use client';

import {emails} from '../emails';
import {getServices} from '../services';
import {FormEvent, useState} from 'react';
import {ArrowUpRight, Check} from 'lucide-react';
import {localize, type Language} from '../language';

export function ContactForm({lang}:{lang:Language}){
  const {t}=localize(lang);
  const [sent,setSent]=useState(false);

  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const subject=String(data.get('subject')||'ORQ SOLUTIONS — Nouveau projet');
    const body=[
      `${t('Nom','Name','الاسم')} : ${data.get('name')||''}`,
      `${t('E-mail','Email','البريد الإلكتروني')} : ${data.get('email')||''}`,
      `${t('Entreprise','Company','الشركة')} : ${data.get('company')||''}`,
      `${t('Besoin','Need','الاحتياج')} : ${data.get('subject')||''}`,
      `${t('Message','Message','الرسالة')} : ${data.get('message')||''}`
    ].join('\n');
    window.location.href=`mailto:${emails.sales}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return <form className="contact-form" onSubmit={submit} onChange={()=>setSent(false)}>
    <div className="form-heading"><span className="label">{t('VOTRE PROJET','YOUR PROJECT','مشروعك')}</span><h2>{t('Parlons de votre besoin.', 'Tell us what you need.', 'أخبرنا بما تحتاج إليه.')}</h2><p>{t('Quelques informations suffisent pour commencer.', 'A few details are enough to get started.', 'تكفي بعض المعلومات للبدء.')}</p></div>
    <div className="form-grid">
      <label>{t('Nom complet','Full name','الاسم الكامل')}<input name="name" autoComplete="name" required placeholder={t('Votre nom','Your name','اسمك الكامل')} /></label>
      <label>{t('E-mail professionnel','Work email','البريد الإلكتروني المهني')}<input name="email" type="email" autoComplete="email" required placeholder={t('vous@entreprise.com','you@company.com','name@company.com')} dir="ltr" /></label>
      <label>{t('Entreprise','Company','الشركة')}<input name="company" autoComplete="organization" placeholder={t('Nom de votre entreprise','Your company name','اسم شركتك')} /></label>
      <label>{t('Votre besoin','Your need','احتياجك')}<select name="subject" defaultValue=""><option value="" disabled>{t('Choisir un sujet','Choose a topic','اختر موضوعًا')}</option>{getServices(lang).map(({title})=><option key={title}>{title}</option>)}<option>{t('Autre besoin','Something else','احتياج آخر')}</option></select></label>
    </div>
    <label>{t('Votre message','Your message','رسالتك')}<textarea name="message" required rows={5} placeholder={t('Parlez-nous simplement de votre situation…','Tell us briefly about your situation…','اكتب لنا باختصار عن وضعك…')} /></label>
    <div className="form-submit"><button className="button" type="submit">{sent?<><Check size={17}/>{t('E-mail préparé','Email prepared','تم إعداد الرسالة')}</>:<>{t('Préparer mon e-mail','Prepare email','إعداد الرسالة')}<ArrowUpRight size={17}/></>}</button><small>{t('Vérifiez le message dans votre messagerie, puis envoyez-le.','Review and send the message in your email app.','راجع الرسالة وأرسلها من تطبيق البريد.')}</small></div>
  </form>
}
