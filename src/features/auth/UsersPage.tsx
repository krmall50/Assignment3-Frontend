import { demoUsers } from './authSlice'
import { rolePermissions } from './permissions'
export default function UsersPage() {
 return <><div className="page-heading"><div><span className="eyebrow">ADMINISTRATION</span><h1>Demo users and permissions</h1><p>Role matrix for the GrainYield prototype.</p></div></div>
 <section className="panel"><div className="table-wrap"><table><thead><tr><th>User</th><th>Role</th><th>Permissions</th></tr></thead><tbody>{demoUsers.map(u=><tr key={u.id}><td><b>{u.name}</b></td><td>{u.role}</td><td>{rolePermissions(u.role).join(', ')}</td></tr>)}</tbody></table></div></section></>
}
