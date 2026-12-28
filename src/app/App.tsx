import { lazy, Suspense } from 'react'
import { Navigate, NavLink, Outlet, Route, Routes, useNavigate } from 'react-router-dom'
import { Sprout, LayoutDashboard, MapPinned, CloudSun, Tractor, ChartNoAxesCombined, Users, LogOut } from 'lucide-react'
import { useAppDispatch, useAppSelector } from './hooks'
import { logout } from '../features/auth/authSlice'
import { hasPermission, type AppPermission } from '../features/auth/permissions'
import ProtectedRoute from '../features/auth/ProtectedRoute'
const Dashboard = lazy(() => import('../features/dashboard/Dashboard'))
const FieldsPage = lazy(() => import('../features/fields/FieldsPage'))
const FieldDetailsPage = lazy(() => import('../features/fields/FieldDetailsPage'))
const WeatherPage = lazy(() => import('../features/data/WeatherPage'))
const AgroPage = lazy(() => import('../features/data/AgroPage'))
const ForecastPage = lazy(() => import('../features/forecast/ForecastPage'))
const LoginPage = lazy(() => import('../features/auth/LoginPage'))
const ForbiddenPage = lazy(() => import('../features/auth/ForbiddenPage'))
const UsersPage = lazy(() => import('../features/auth/UsersPage'))

const links: { to:string; label:string; icon:typeof LayoutDashboard; permission:AppPermission; end?:boolean }[] = [
 {to:'/dashboard',label:'Overview',icon:LayoutDashboard,permission:'dashboard:view',end:true},
 {to:'/dashboard/fields',label:'Fields',icon:MapPinned,permission:'fields:view'},
 {to:'/dashboard/weather',label:'Weather data',icon:CloudSun,permission:'weather:view'},
 {to:'/dashboard/agrotechnology',label:'Agrotechnology',icon:Tractor,permission:'agro:view'},
 {to:'/dashboard/forecast',label:'Yield forecast',icon:ChartNoAxesCombined,permission:'forecast:view'},
 {to:'/dashboard/users',label:'Users & roles',icon:Users,permission:'users:manage'}
]
function DashboardLayout() {
 const user=useAppSelector(s=>s.auth.user), dispatch=useAppDispatch(), navigate=useNavigate()
 return <div className="app-shell">
  <aside className="sidebar">
   <div className="brand"><span className="brand-icon"><Sprout size={21}/></span><span>Grain<span className="brand-light">Yield</span><small>FIELD INTELLIGENCE</small></span></div>
   <div className="nav-caption">WORKSPACE</div>
   <nav>{links.filter(link=>hasPermission(user?.role,link.permission)).map(({to,label,icon:Icon,end})=><NavLink key={to} to={to} end={end} className={({isActive})=>isActive?'nav-link active':'nav-link'}><Icon size={18}/>{label}</NavLink>)}</nav>
   <div className="sidebar-note"><span className="status-dot"/> Demo environment <small>Mock REST API connected</small></div>
  </aside>
  <main className="main-area">
   <header className="topbar"><div><span className="eyebrow">AGRICULTURAL ANALYTICS</span><strong>Grain crop intelligence</strong></div>
    <div className="user-controls"><span className="user-pill">{user?.name} · {user?.role}</span><button className="logout-btn" onClick={()=>{dispatch(logout());navigate('/login')}}><LogOut size={15}/> Sign out</button></div>
   </header>
   <div className="page-content"><Suspense fallback={<div className="async-state">Loading page module…</div>}><Outlet/></Suspense></div>
   <footer>GrainYield prototype · Illustrative data only · Client-side demo access control</footer>
  </main>
 </div>
}
function App() {
 return <Suspense fallback={<div className="async-state">Loading…</div>}><Routes>
  <Route path="/login" element={<LoginPage/>}/>
  <Route path="/forbidden" element={<ForbiddenPage/>}/>
  <Route element={<ProtectedRoute permission="dashboard:view"/>}>
   <Route path="/dashboard" element={<DashboardLayout/>}>
    <Route index element={<Dashboard/>}/>
    <Route element={<ProtectedRoute permission="fields:view"/>}>
     <Route path="fields" element={<FieldsPage/>}/>
     <Route path="fields/:id" element={<FieldDetailsPage/>}/>
    </Route>
    <Route element={<ProtectedRoute permission="weather:view"/>}><Route path="weather" element={<WeatherPage/>}/></Route>
    <Route element={<ProtectedRoute permission="agro:view"/>}><Route path="agrotechnology" element={<AgroPage/>}/></Route>
    <Route element={<ProtectedRoute permission="forecast:view"/>}><Route path="forecast" element={<ForecastPage/>}/></Route>
    <Route element={<ProtectedRoute permission="users:manage"/>}><Route path="users" element={<UsersPage/>}/></Route>
   </Route>
  </Route>
  <Route path="/" element={<Navigate to="/dashboard" replace/>}/>
  <Route path="/fields" element={<Navigate to="/dashboard/fields" replace/>}/>
  <Route path="/weather" element={<Navigate to="/dashboard/weather" replace/>}/>
  <Route path="/agrotechnology" element={<Navigate to="/dashboard/agrotechnology" replace/>}/>
  <Route path="/forecast" element={<Navigate to="/dashboard/forecast" replace/>}/>
  <Route path="*" element={<Navigate to="/dashboard" replace/>}/>
 </Routes></Suspense>
}
export default App
