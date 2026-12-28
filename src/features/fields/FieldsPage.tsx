import { memo, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { fetchFields, searchFields } from './fieldsSlice'
import AsyncState from '../../shared/components/AsyncState'
import VirtualizedFields from './components/VirtualizedFields'

const FieldCount = memo(function FieldCount({ count }: { count: number }) {
 return <p>{count.toLocaleString()} matching fields in the sample dataset</p>
})
export default function FieldsPage() {
 const dispatch=useAppDispatch(), {items,status,error}=useAppSelector(s=>s.fields)
 const [params,setParams]=useSearchParams()
 const query=params.get('q')||''
 const [input,setInput]=useState(query)
 const pending=useRef<{abort:()=>void}|null>(null)

 useEffect(()=>{setInput(query)},[query])
 useEffect(()=>{
   if(!query.trim()){ if(status==='idle'||status==='failed') dispatch(fetchFields()); return }
   const timer=window.setTimeout(()=>{
     pending.current?.abort()
     pending.current=dispatch(searchFields(query)) as unknown as {abort:()=>void}
   },350)
   return ()=>window.clearTimeout(timer)
 },[dispatch,query])

 const filteredFields=useMemo(()=>items,[items])
 const onSearch=(value:string)=>{
   setInput(value)
   const next=new URLSearchParams(params)
   if(value.trim()) next.set('q',value.trim()); else next.delete('q')
   setParams(next,{replace:true})
 }
 return <>
  <div className="page-heading"><div><span className="eyebrow">FIELD MANAGEMENT</span><h1>Field registry</h1><p>Search and browse a large dataset of grain crop production areas.</p></div></div>
  <AsyncState status={status} error={error||undefined}/>
  <section className="panel">
   <div className="panel-heading"><div><h2>Registered fields</h2><FieldCount count={filteredFields.length}/></div>
    <label className="field-search"><Search size={16}/><input value={input} onChange={e=>onSearch(e.target.value)} placeholder="Search fields, regions, crops…" aria-label="Search fields"/></label>
   </div>
   {status==='succeeded'&&<><VirtualizedFields fields={filteredFields}/><div className="field-detail-hint">Select a field by opening <Link to={filteredFields[0]?`/dashboard/fields/${filteredFields[0].id}`:'/dashboard/fields'}>the first field's details</Link>.</div></>}
  </section>
 </>
}
