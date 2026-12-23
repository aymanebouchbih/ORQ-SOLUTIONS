import {localize, type Language} from '../language';

const languages = [
  ['fr', 'Français'],
  ['en', 'English'],
  ['ar', 'العربية'],
] as const;

function Flag({code}:{code:Language}) {
  return <svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true">
    {code==='fr' ? <>
      <path fill="#fff" d="M0 0h36v36H0z"/>
      <path fill="#002395" d="M0 0h12v36H0z"/>
      <path fill="#ed2939" d="M24 0h12v36H24z"/>
    </> : code==='en' ? <>
      <path fill="#012169" d="M0 0h36v36H0z"/>
      <path stroke="#fff" strokeWidth="6" d="M0 0l36 36M36 0 0 36"/>
      <path stroke="#c8102e" strokeWidth="2" d="M0 0l36 36M36 0 0 36"/>
      <path stroke="#fff" strokeWidth="10" d="M18 0v36M0 18h36"/>
      <path stroke="#c8102e" strokeWidth="6" d="M18 0v36M0 18h36"/>
    </> : <>
      <path fill="#c1272d" d="M0 0h36v36H0z"/>
      <path fill="none" stroke="#006233" strokeWidth="1.8" d="M18 8.5 23.6 25.7 9 15.1H27L12.4 25.7Z"/>
    </>}
  </svg>;
}

export function LanguageIcons({lang,path}:{lang:Language;path:string}) {
  const {t}=localize(lang);
  const page=path.replace(/^\/(en|ar)(?=\/|$)/,'') || '/';
  return <div className="language-icons" role="group" aria-label={t('Langue','Language','اللغة')}>
    {languages.map(([code,name])=>
      <button type="button" key={code} lang={code} title={name} aria-label={name}
        aria-pressed={code===lang} onClick={()=>{
          if(code!==lang) window.location.assign(localize(code).url(page)+location.search+location.hash);
        }}>
        <Flag code={code}/>
      </button>
    )}
  </div>;
}
