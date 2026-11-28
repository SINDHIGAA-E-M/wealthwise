import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import AddInvestment from './pages/AddInvestment.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Investments from './pages/Investments.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Transactions from './pages/Transactions.jsx'
import './App.css'

const initialInvestments = [
  { id: 1, symbol: 'TCS', name: 'Tata Consultancy Services', shares: 12, averagePrice: 3725, currentPrice: 3850 },
  { id: 2, symbol: 'INFY', name: 'Infosys', shares: 20, averagePrice: 1390, currentPrice: 1480 },
  { id: 3, symbol: 'RELIANCE', name: 'Reliance Industries', shares: 8, averagePrice: 2840, currentPrice: 2920 },
]

function App() {
  const [investments, setInvestments] = useState(initialInvestments)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    document.title = 'WealthWise – Intelligent Investment & Portfolio Management Platform'
  }, [])

  function addInvestment(newInvestment) {
    setInvestments((currentInvestments) => [
      ...currentInvestments,
      { ...newInvestment, id: Date.now() },
    ])
  }

  return (
    <div className="app-shell">
      <Sidebar isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      {menuOpen && (
        <button
          aria-label="Close navigation menu"
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
          type="button"
        />
      )}
      <div className="app-content">
        <Navbar onMenuClick={() => setMenuOpen(true)} />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard investments={investments} />} />
            <Route path="/portfolio" element={<Portfolio investments={investments} />} />
            <Route path="/investments" element={<Investments investments={investments} />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route
              path="/add-investment"
              element={<AddInvestment onAddInvestment={addInvestment} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
