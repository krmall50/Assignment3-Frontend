import { AlertCircle, LoaderCircle } from 'lucide-react'
export default function AsyncState({status,error}:{status:string,error?:string}) {
  if (status==='loading') return <div className="async-state"><LoaderCircle className="spin"/> Loading data from mock API…</div>
  if (status==='failed') return <div className="error-state"><AlertCircle size={18}/>{error || 'Unable to load data. Check that the mock API is running.'}</div>
  return null
}