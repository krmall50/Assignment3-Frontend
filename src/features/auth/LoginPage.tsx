import { useLocation, useNavigate } from 'react-router-dom'
import { ShieldCheck, Sprout } from 'lucide-react'
import { useAppDispatch } from '../../app/hooks'
import { demoUsers, loginAs } from './authSlice'
export default function LoginPage() {
  const dispatch = useAppDispatch(), navigate = useNavigate(), location = useLocation()
  const destination = (location.state as { from?: string } | null)?.from || '/dashboard'
  return <div className="auth-screen"><section className="auth-card">
    <div className="auth-brand"><Sprout size={25}/> GrainYield</div>
    <span className="eyebrow">DEMO ACCESS</span><h1>Choose a demo account</h1>
    <p>Sign in as one of the three roles to explore role-based permissions.</p>
    <div className="role-options">{demoUsers.map(user=><button className="role-option" key={user.id} onClick={()=>{dispatch(loginAs(user));navigate(destination,{replace:true})}}>
      <span className="role-avatar"><ShieldCheck size={18}/></span><span><b>{user.role}</b><small>{user.name}</small></span><span className="role-enter">Continue →</span>
    </button>)}</div>
    <small className="auth-note">Demo authentication only. There is no password or production identity provider.</small>
  </section></div>
}
