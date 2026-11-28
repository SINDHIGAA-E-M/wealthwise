import { NavLink } from 'react-router-dom'

const navigationItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Investments', path: '/investments' },
  { label: 'Transactions', path: '/transactions' },
  { label: 'Add Investment', path: '/add-investment' },
]

function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`sidebar${isOpen ? ' open' : ''}`}>
      <NavLink className="brand" onClick={onClose} to="/">
        WealthWise
      </NavLink>
      <nav aria-label="Main navigation">
        {navigationItems.map((item) => (
          <NavLink
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            end={item.path === '/'}
            key={item.path}
            onClick={onClose}
            to={item.path}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
