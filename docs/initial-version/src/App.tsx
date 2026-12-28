import { NavLink, Route, Routes } from 'react-router-dom'
import { Sprout, LayoutDashboard, MapPinned, CloudSun, Tractor, ChartNoAxesCombined } from 'lucide-react'
import Dashboard from '../features/dashboard/Dashboard'
import FieldsPage from '../features/fields/FieldsPage'
import WeatherPage from '../features/data/WeatherPage'
import AgroPage from '../features/data/AgroPage'
import ForecastPage from '../features/forecast/ForecastPage'

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/fields', label: 'Fields', icon: MapPinned },
  { to: '/weather', label: 'Weather data', icon: CloudSun },
  { to: '/agrotechnology', label: 'Agrotechnology', icon: Tractor },
  { to: '/forecast', label: 'Yield forecast', icon: ChartNoAxesCombined }
]
export default function App() {
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><Sprout size={21}/></span><span>Grain<span className="brand-light">Yield</span><small>FIELD INTELLIGENCE</small></span></div>
      <div className="nav-caption">WORKSPACE</div>
      <nav>{links.map(({to,label,icon:Icon}) => <NavLink key={to} to={to} end={to==='/'} className={({isActive})=>isActive?'nav-link active':'nav-link'}><Icon size={18}/>{label}</NavLink>)}</nav>
      <div className="sidebar-note"><span className="status-dot"/> Demo environment <small>Mock REST API connected</small></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div><span className="eyebrow">AGRICULTURAL ANALYTICS</span><strong>Grain crop intelligence</strong></div><div className="season-pill">2026 growing season</div></header>
      <div className="page-content"><Routes>
        <Route path="/" element={<Dashboard/>}/><Route path="/fields" element={<FieldsPage/>}/>
        <Route path="/weather" element={<WeatherPage/>}/><Route path="/agrotechnology" element={<AgroPage/>}/>
        <Route path="/forecast" element={<ForecastPage/>}/>
      </Routes></div>
      <footer>GrainYield prototype · Illustrative data only · Not for operational agronomic decisions</footer>
    </main>
  </div>
}