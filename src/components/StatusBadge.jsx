const styles={'En revisión':'warning','Con cambios':'error','Aprobado':'success'};
export default function StatusBadge({status}){return <span className={'status status--'+styles[status]}>{status}</span>}
