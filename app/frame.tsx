import {companyProfile} from './profile';
import { localize, type Route } from './language';
import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import './globals.css';
import './cursor-modern.css';
import './languages.css';
import './route-pages.css';
import { SiteNav } from './components/SiteNav';
import { SiteFooter } from './components/SiteFooter';

export function generateMetadata({params:{lang}}:Route): Metadata {
  const {t}=localize(lang);
  return {
  title: t("ORQ SOLUTIONS | IA, logiciels, transformation digitale et SaaS", "ORQ SOLUTIONS · AI, software, digital transformation and SaaS", "ORQ SOLUTIONS · الذكاء الاصطناعي والبرمجيات والتحول الرقمي والمنتجات السحابية"),
  description: companyProfile(lang ?? "fr"),
  icons: {icon:'/images/orq.svg?v=6'}
};
}
export default function RootLayout({children,params:{lang="fr"}}: Route & {children: React.ReactNode}) {
  const {t,url}=localize(lang);

  return <html lang={lang} dir={lang==="ar"?"rtl":"ltr"}><body id="top">
    <a className="skip" href="#contenu">{t("Aller au contenu", "Skip to content", "انتقل إلى المحتوى")}</a>
    {/* Map navy to white on dark surfaces, keeping the lime Q and alpha. */}
    <svg width="0" height="0" aria-hidden="true" style={{position:'absolute'}}>
      <defs>
        <filter id="orq-on-dark" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 -0.298 0 0 1.019
            0 -0.112 0 0 1.007
            0 -0.814 0 0 1.051
            0 0 0 1 0"/>
        </filter>
      </defs>
    </svg>
    <SiteNav lang={lang}/><main id="contenu">{children}</main><SiteFooter lang={lang}/>
  </body></html>
}
