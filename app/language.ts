export type Language = 'fr' | 'en' | 'ar';
export type Route = {params: {lang?: Language}};

export function localize(lang:Language = 'fr'){
  return {
    t: (fr:string,en:string,ar:string) => ({fr,en,ar})[lang] ?? fr,
    url: (path:string) => lang==='fr' ? path : '/'+lang+(path==='/'?'':path)
  };
}
