import { Link } from 'react-router-dom'

function Investments({ investments }) {
  return (
    <>
      <h2 className="page-heading">Investments</h2>
      <p className="page-description">Current sample holdings: TCS, Infosys and Reliance.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Symbol</th>
              <th>Shares</th>
              <th>Average price</th>
              <th>Current price</th>
            </tr>
          </thead>
          <tbody>
            {investments.map((investment) => (
              <tr key={investment.id}>
                <td>{investment.name}</td>
                <td>{investment.symbol}</td>
                <td>{investment.shares}</td>
                <td>₹{investment.averagePrice.toLocaleString('en-IN')}</td>
                <td>₹{investment.currentPrice.toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p><Link className="button" to="/add-investment">Add an investment</Link></p>
    </>
  )
}

export default Investments
