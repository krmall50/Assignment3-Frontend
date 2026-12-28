import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { api } from '../../shared/api/client'
export interface Forecast { id:number; fieldId:number; season:string; predictedYield:number; createdAt:string; status:string }
export const fetchForecasts=createAsyncThunk('forecast/fetch',async()=> (await api.get<Forecast[]>('/forecasts')).data)
export const requestForecast=createAsyncThunk('forecast/request',async(input:{fieldId:number;season:string})=>{
  // Demo-only deterministic placeholder. Replace with a validated model API.
  const existing=(await api.get<Forecast[]>('/forecasts')).data.find(f=>f.fieldId===input.fieldId)
  const value=existing?.predictedYield ?? 3.1
  return (await api.post<Forecast>('/forecasts',{...input,predictedYield:value,createdAt:new Date().toISOString().slice(0,10),status:'Demo prediction'})).data
})
interface State { items:Forecast[]; status:string; requestStatus:string; error:string|null; latest:Forecast|null }
const initialState:State={items:[],status:'idle',requestStatus:'idle',error:null,latest:null}
const slice=createSlice({name:'forecasts',initialState,reducers:{clearLatest:s=>{s.latest=null;s.requestStatus='idle'}},extraReducers:b=>b
 .addCase(fetchForecasts.pending,s=>{s.status='loading';s.error=null})
 .addCase(fetchForecasts.fulfilled,(s,a)=>{s.status='succeeded';s.items=a.payload})
 .addCase(fetchForecasts.rejected,(s,a)=>{s.status='failed';s.error=a.error.message||'Forecast request failed'})
 .addCase(requestForecast.pending,s=>{s.requestStatus='loading';s.error=null;s.latest=null})
 .addCase(requestForecast.fulfilled,(s,a)=>{s.requestStatus='succeeded';s.latest=a.payload;s.items.push(a.payload)})
 .addCase(requestForecast.rejected,(s,a)=>{s.requestStatus='failed';s.error=a.error.message||'Forecast request failed'})})
export const {clearLatest}=slice.actions
export default slice.reducer