import { useState } from 'react'
import { Navbar } from './components/Navbar.jsx'
import { Sidebar } from './components/Sidebar.jsx'
import { Dashboard } from './components/Dashboard.jsx'
import './App.css'

function App() {
  const [activeNav, setActiveNav] = useState('Dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  function handleNavigation(item) {
    setActiveNav(item)
    setSidebarOpen(false)
  }

  return (
    <div className="app-shell min-h-screen bg-[#f7f8fa] text-slate-900">
      <Sidebar
        activeNav={activeNav}
        isOpen={sidebarOpen}
        onNavigate={handleNavigation}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="app-main min-h-screen min-w-0">
        <Navbar
          onSearch={setSearchQuery}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="mx-auto w-full max-w-[1600px] px-4 pb-10 pt-7 sm:px-6 lg:px-9 lg:pt-9">
          <Dashboard activeNav={activeNav} searchQuery={searchQuery} />
        </main>
      </div>
    </div>
  )
}

export default App
