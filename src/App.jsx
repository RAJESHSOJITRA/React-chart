import './App.css'
import Header from './components/Header'
import FilterPanel from './components/FilterPanel'
import DashboardEmbed from './components/DashboardEmbed'
import ChartGrid from './components/ChartGrid'
import { DASHBOARD_CONFIG } from './config/supersetConfig'

function App() {
  return (
    <div className="app">
      <Header />
      <div className="app-container">
        {DASHBOARD_CONFIG.enableFilters && <FilterPanel />}
        <main className="main-content">
          <DashboardEmbed dashboardId={DASHBOARD_CONFIG.dashboardId} />
          <ChartGrid chartIds={DASHBOARD_CONFIG.chartIds} />
        </main>
      </div>
    </div>
  )
}

export default App
