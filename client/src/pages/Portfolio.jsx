import InvestmentCard from '../components/InvestmentCard.jsx'

function Portfolio({ investments }) {
  return (
    <>
      <h2 className="page-heading">Portfolio</h2>
      <p className="page-description">See the shares and estimated values in your portfolio.</p>
      <section aria-label="Portfolio investments" className="investment-grid">
        {investments.map((investment) => (
          <InvestmentCard investment={investment} key={investment.id} />
        ))}
      </section>
    </>
  )
}

export default Portfolio
