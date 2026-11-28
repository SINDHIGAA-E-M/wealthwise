function Navbar({ onMenuClick }) {
  return (
    <header className="topbar">
      <button className="menu-button" onClick={onMenuClick} type="button">
        Menu
      </button>
      <h1 className="topbar-title">Investment overview</h1>
      <span className="topbar-note">Sample account</span>
    </header>
  )
}

export default Navbar
