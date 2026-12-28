import { useEffect } from 'react'
import { CloudRain, Droplets, Thermometer, Wind } from 'lucide-react'
import { useAppDispatch,useAppSelector } from '../../app/hooks'
import { fetchWeather } from './dataSlice'
import { fetchFields } from '../fields/fieldsSlice'
import AsyncState from '../../shared/components/AsyncState'
export default function WeatherPage(){
 const dispatch=useAppDispatch(),data=useAppSelector(s=>s.data),fields=useAppSelector(s=>s.fields.items)
 useEffect(()=>{if(data.weatherStatus==='idle')dispatch(fetchWeather());if(!fields.length)dispatch(fetchFields())},[dispatch,data.weatherStatus,fields.length])
 return <><div className="page-heading"><div><span className="eyebrow">MODEL INPUTS / 01</span><h1>Meteorological data</h1><p>Seasonal weather summaries associated with registered fields.</p></div></div><AsyncState status={data.weatherStatus} error={data.error||undefined}/><div className="data-grid">{data.weather.map(w=><article className="panel weather-card" key={w.id}><div className="panel-heading"><div><h2>{fields.find(f=>f.id===w.fieldId)?.name||`Field ${w.fieldId}`}</h2><p>{w.period}</p></div><span className="weather-icon"><CloudRain/></span></div><div className="weather-metrics"><div><Thermometer/><span>Average temperature</span><b>{w.avgTemp} °C</b></div><div><Droplets/><span>Precipitation</span><b>{w.precipitation} mm</b></div><div><Droplets/><span>Relative humidity</span><b>{w.humidity}%</b></div><div><Wind/><span>Wind speed</span><b>{w.windSpeed} m/s</b></div></div></article>)}</div><div className="notice">These are sample seasonal summaries. A production system should retain observation dates, station/source identifiers, missing-data flags and units.</div></>
}