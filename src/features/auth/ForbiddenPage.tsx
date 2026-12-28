import { Link } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'
export default function ForbiddenPage() {
 return <div className="page-heading"><div><span className="eyebrow">ACCESS CONTROL</span><h1>Access denied</h1><p>Your current role does not have permission to open this module.</p><Link className="primary-btn" to="/dashboard">Return to dashboard</Link></div><ShieldAlert size={42}/></div>
}
