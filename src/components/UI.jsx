import {Link} from 'react-router-dom';
export function Heading({title,description,children}){return <div className="page-heading"><div><h1>{title}</h1><p>{description}</p></div>{children}</div>}
export function Badge({status}){return <span className={'status status--'+({'Aprobado':'success','Con cambios':'error','En revisión':'warning'}[status]||'neutral')}>{status}</span>}
export function Empty({children}){return <div className="card empty">{children}</div>}
export function NewReview(){return <Link className="button" to="/revisiones/nueva">+ Crear revisión</Link>}
export function downloadText(name,text){const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
