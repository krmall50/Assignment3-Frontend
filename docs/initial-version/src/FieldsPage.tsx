import { useEffect } from 'react'
import { useAppDispatch,useAppSelector } from '../../app/hooks'
import { fetchFields } from './fieldsSlice'
import AsyncState from '../../shared/components/AsyncState'
export default function FieldsPage(){
 const dispatch=useAppDispatch(),{items,status,error}=useAppSelector(s=>s.fields)
 useEffect(()=>{if(status==='idle')dispatch(fetchFields())},[dispatch,status])
 return <><div className="page-heading"><div><span className="eyebrow">FIELD MANAGEMENT</span><h1>Field registry</h1><p>Reference information for grain crop production areas.</p></div></div><AsyncState status={status} error={error||undefined}/><section className="panel"><div className="panel-heading"><div><h2>Registered fields</h2><p>{items.length} fields in the sample dataset</p></div></div><div className="table-wrap"><table><thead><tr><th>Field</th><th>Region</th><th>Crop</th><th>Area</th><th>Soil</th><th>Season</th></tr></thead><tbody>{items.map(f=><tr key={f.id}><td><b>{f.name}</b></td><td>{f.location}</td><td><span className="crop-chip">{f.crop}</span></td><td>{f.areaHa} ha</td><td>{f.soil}</td><td>{f.season}</td></tr>)}</tbody></table></div></section></>
}