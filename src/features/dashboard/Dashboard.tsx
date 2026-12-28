import { useEffect } from 'react'
import { ArrowUpRight, CloudRain, Map, Wheat } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useAppDispatch,useAppSelector } from '../../app/hooks'
import { fetchFields } from '../fields/fieldsSlice'
import { fetchForecasts } from '../forecast/forecastSlice'
import AsyncState from '../../shared/components/AsyncState'
export default function Dashboard(){
 const dispatch=useAppDispatch(), fields=useAppSelector(s=>s.fields), forecasts=useAppSelector(s=>s.forecasts)
 useEffect(()=>{dispatch(fetchFields());dispatch(fetchForecasts())},[dispatch])
 const chart=forecasts.items.map(f=>({name:fields.items.find(x=>x.id===f.fieldId)?.name||`Field ${f.fieldId}`,yield:f.predictedYield}))
 const mean=forecasts.items.length?forecasts.items.reduce((a,b)=>a+b.predictedYield,0)/forecasts.items.length:0
 const weatherCount=useAppSelector(s=>s.data.weather.length)||3
 return <><div className="page-heading"><div><span className="eyebrow">OVERVIEW</span><h1>Field performance</h1><p>Monitor field records and illustrative grain yield forecasts.</p></div><Link className="primary-btn" to="/dashboard/forecast">New forecast <ArrowUpRight size={16}/></Link></div>
 <AsyncState status={fields.status==='loading'||forecasts.status==='loading'?'loading':fields.status==='failed'||forecasts.status==='failed'?'failed':'succeeded'} error={fields.error||forecasts.error||undefined}/>
 <div className="stat-grid">
  <div className="stat-card"><span className="stat-icon green"><Map/></span><span className="stat-label">Registered fields</span><strong>{fields.items.length}</strong><small>Across the demo dataset</small></div>
  <div className="stat-card"><span className="stat-icon gold"><Wheat/></span><span className="stat-label">Mean forecast</span><strong>{mean.toFixed(1)} <em>t/ha</em></strong><small>Illustrative prediction</small></div>
  <div className="stat-card"><span className="stat-icon blue"><CloudRain/></span><span className="stat-label">Weather records</span><strong>{weatherCount}</strong><small>Seasonal summaries</small></div>
 </div>
 <div className="content-grid"><section className="panel chart-panel"><div className="panel-heading"><div><h2>Yield forecast by field</h2><p>Predicted yield · tonnes per hectare</p></div><span className="tag">DEMO DATA</span></div>
 {chart.length?<ResponsiveContainer width="100%" height={260}><BarChart data={chart} margin={{top:10,right:10,left:-18,bottom:5}}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9eee7"/><XAxis dataKey="name" tickLine={false} axisLine={false}/><YAxis tickLine={false} axisLine={false}/><Tooltip/><Bar dataKey="yield" fill="#477a4d" radius={[7,7,0,0]} /></BarChart></ResponsiveContainer>:<div className="empty">Forecast data will appear here.</div>}</section>
 <section className="panel"><div className="panel-heading"><div><h2>Quick access</h2><p>Manage model input data</p></div></div><div className="quick-links"><Link to="/dashboard/fields"><span className="quick-icon"><Map size={18}/></span><span><b>Field registry</b><small>Locations, area and crop types</small></span><ArrowUpRight size={16}/></Link><Link to="/dashboard/weather"><span className="quick-icon"><CloudRain size={18}/></span><span><b>Meteorological data</b><small>Weather variables by field</small></span><ArrowUpRight size={16}/></Link><Link to="/dashboard/agrotechnology"><span className="quick-icon"><Wheat size={18}/></span><span><b>Agrotechnology</b><small>Crop management inputs</small></span><ArrowUpRight size={16}/></Link></div></section></div>
 <div className="notice"><b>Research prototype:</b> Forecast figures are seeded mock values. They do not come from a trained or validated yield forecasting model.</div>
 </>}
