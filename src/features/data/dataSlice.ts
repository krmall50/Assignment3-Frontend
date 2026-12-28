import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { api } from '../../shared/api/client'
export interface Weather { id:number; fieldId:number; period:string; avgTemp:number; precipitation:number; humidity:number; windSpeed:number }
export interface Agro { id:number; fieldId:number; sowingDate:string; seedVariety:string; fertilizerKgHa:number; irrigationMm:number; tillage:string }
export const fetchWeather=createAsyncThunk('data/weather',async()=> (await api.get<Weather[]>('/weather')).data)
export const fetchAgro=createAsyncThunk('data/agro',async()=> (await api.get<Agro[]>('/agrotechnology')).data)
interface State { weather:Weather[]; agro:Agro[]; weatherStatus:string; agroStatus:string; error:string|null }
const initialState:State={weather:[],agro:[],weatherStatus:'idle',agroStatus:'idle',error:null}
const slice=createSlice({name:'data',initialState,reducers:{},extraReducers:b=>b
 .addCase(fetchWeather.pending,s=>{s.weatherStatus='loading';s.error=null})
 .addCase(fetchWeather.fulfilled,(s,a)=>{s.weatherStatus='succeeded';s.weather=a.payload})
 .addCase(fetchWeather.rejected,(s,a)=>{s.weatherStatus='failed';s.error=a.error.message||'Weather request failed'})
 .addCase(fetchAgro.pending,s=>{s.agroStatus='loading';s.error=null})
 .addCase(fetchAgro.fulfilled,(s,a)=>{s.agroStatus='succeeded';s.agro=a.payload})
 .addCase(fetchAgro.rejected,(s,a)=>{s.agroStatus='failed';s.error=a.error.message||'Agrotechnology request failed'})})
export default slice.reducer