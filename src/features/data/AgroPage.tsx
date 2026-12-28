import { useEffect } from 'react'
import { CalendarDays, Sprout, Tractor } from 'lucide-react'
import { useAppDispatch,useAppSelector } from '../../app/hooks'
import { fetchAgro } from './dataSlice'
import { fetchFields } from '../fields/fieldsSlice'
import AsyncState from '../../shared/components/AsyncState'
export default function AgroPage(){
 const dispatch=useAppDispatch(),data=useAppSelector(s=>s.data),fields=useAppSelector(s=>s.fields.items)
 useEffect(()=>{if(data.agroStatus==='idle')dispatch(fetchAgro());if(!fields.length)dispatch(fetchFields())},[dispatch,data.agroStatus,fields.length])
 return <><div className="page-heading"><div><span className="eyebrow">MODEL INPUTS / 02</span><h1>Agrotechnological data</h1><p>Crop management practices that may influence grain productivity.</p></div></div><AsyncState status={data.agroStatus} error={data.error||undefined}/><div className="data-grid">{data.agro.map(a=><article className="panel agro-card" key={a.id}><div className="panel-heading"><div><h2>{fields.find(f=>f.id===a.fieldId)?.name||`Field ${a.fieldId}`}</h2><p>Growing season management</p></div><span className="weather-icon"><Tractor/></span></div><div className="agro-list"><div><CalendarDays/><span>Sowing date</span><b>{a.sowingDate}</b></div><div><Sprout/><span>Seed variety</span><b>{a.seedVariety}</b></div><div><span className="mini-symbol">N</span><span>Fertilizer application</span><b>{a.fertilizerKgHa} kg/ha</b></div><div><span className="mini-symbol">H₂O</span><span>Irrigation</span><b>{a.irrigationMm} mm</b></div><div><Tractor/><span>Tillage</span><b>{a.tillage}</b></div></div></article>)}</div><div className="notice">The listed management values are synthetic examples for demonstrating data flow, not recommendations.</div></>
}