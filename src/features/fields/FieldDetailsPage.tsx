import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { fetchFields } from './fieldsSlice'
export default function FieldDetailsPage() {
 const { id }=useParams(), dispatch=useAppDispatch()
 const {items,status}=useAppSelector(s=>s.fields)
 useEffect(()=>{if(!items.length&&status==='idle')dispatch(fetchFields())},[dispatch,items.length,status])
 const field=items.find(item=>String(item.id)===id)
 if(!field) return <div className="page-heading"><div><span className="eyebrow">FIELD DETAILS</span><h1>{status==='loading'?'Loading field…':'Field not found'}</h1><p>{status==='loading'?'Retrieving field information.':'Load the field registry first or return to the list.'}</p><Link className="primary-btn" to="/dashboard/fields">Back to fields</Link></div></div>
 return <><div className="page-heading"><div><span className="eyebrow">FIELD DETAILS / {field.id}</span><h1>{field.name}</h1><p>{field.location}</p></div><Link className="primary-btn" to="/dashboard/fields">Back to fields</Link></div>
 <section className="panel detail-grid">{[['Location',field.location],['Crop',field.crop],['Area',`${field.areaHa} ha`],['Soil',field.soil],['Season',field.season]].map(([label,value])=><div className="detail-item" key={label}><small>{label}</small><b>{value}</b></div>)}</section></>
}
