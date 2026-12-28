import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { api } from '../../shared/api/client'
import type { Field } from './types'

export const fetchFields = createAsyncThunk('fields/fetch', async (_, { signal }) =>
  (await api.get<Field[]>('/fields', { signal })).data
)
export const searchFields = createAsyncThunk('fields/search', async (query: string, { signal }) => {
  const response = await api.get<Field[]>('/fields', { params: query.trim() ? { q: query.trim() } : {}, signal })
  return response.data
})
interface State { items:Field[]; status:'idle'|'loading'|'succeeded'|'failed'; error:string|null; activeRequestId?: string }
const initialState:State={items:[],status:'idle',error:null}
const slice=createSlice({name:'fields',initialState,reducers:{},extraReducers:b=>b
 .addCase(fetchFields.pending,s=>{s.status='loading';s.error=null})
 .addCase(fetchFields.fulfilled,(s,a)=>{s.status='succeeded';s.items=a.payload})
 .addCase(fetchFields.rejected,(s,a)=>{if(!a.meta.aborted){s.status='failed';s.error=a.error.message||'Request failed'}})
 .addCase(searchFields.pending,(s,a)=>{s.status='loading';s.error=null;s.activeRequestId=a.meta.requestId})
 .addCase(searchFields.fulfilled,(s,a)=>{if(s.activeRequestId!==a.meta.requestId)return;s.status='succeeded';s.items=a.payload;s.activeRequestId=undefined})
 .addCase(searchFields.rejected,(s,a)=>{if(s.activeRequestId!==a.meta.requestId)return;s.activeRequestId=undefined;if(!a.meta.aborted){s.status='failed';s.error=a.error.message||'Search failed'}})
})
export default slice.reducer
