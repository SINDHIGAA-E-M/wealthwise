function formatCurrency(value) {
  return `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
}

function InvestmentCard({ investment }) {
  const currentValue = investment.shares * investment.currentPrice
  const investedValue = investment.shares * investment.averagePrice

  return (
    <article className="card">
      <h2 className="card-title">{investment.name}</h2>
      <p className="muted">{investment.symbol}</p>
      <p className="card-value">{formatCurrency(currentValue)}</p>
      <p className="muted">
        {investment.shares} shares · Average price {formatCurrency(investment.averagePrice)}
      </p>
      <p className="muted">Invested: {formatCurrency(investedValue)}</p>
    </article>
  )
}

export default InvestmentCard
