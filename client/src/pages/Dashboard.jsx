import { Link } from 'react-router-dom'
import InvestmentCard from '../components/InvestmentCard.jsx'

function formatCurrency(value) {
  return `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
}

function Dashboard({ investments }) {
  const investedTotal = investments.reduce(
    (total, investment) => total + investment.shares * investment.averagePrice,
    0,
  )
  const currentTotal = investments.reduce(
    (total, investment) => total + investment.shares * investment.currentPrice,
    0,
  )

  return (
    <>
      <h2 className="page-heading">Dashboard</h2>
      <p className="page-description">A simple overview of your sample investments.</p>
      <section aria-label="Account summary" className="summary-grid">
        <article className="summary-card">
          <span className="summary-label">Total invested</span>
          <strong className="summary-value">{formatCurrency(investedTotal)}</strong>
        </article>
        <article className="summary-card">
          <span className="summary-label">Current value</span>
          <strong className="summary-value">{formatCurrency(currentTotal)}</strong>
        </article>
        <article className="summary-card">
          <span className="summary-label">Investments held</span>
          <strong className="summary-value">{investments.length}</strong>
        </article>
      </section>
      <div className="section-heading">Your investments</div>
      <section aria-label="Your investments" className="investment-grid">
        {investments.slice(0, 3).map((investment) => (
          <InvestmentCard investment={investment} key={investment.id} />
        ))}
      </section>
      <Link className="button" to="/portfolio">View portfolio</Link>
    </>
  )
}

export default Dashboard
