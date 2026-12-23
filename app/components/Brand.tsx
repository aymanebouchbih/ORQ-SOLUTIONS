export function Brand({dark=false}:{dark?:boolean}) {
  return <img className="brand" src="/images/orq-navy-lime.png"
    width={2176} height={723} alt="ORQ SOLUTIONS"
    style={dark ? {filter:'url(#orq-on-dark)'} : undefined}/>;
}
