const transactions = [
  { date: '2026-11-20', type: 'Buy', company: 'TCS', shares: 12, price: 3725 },
  { date: '2026-11-18', type: 'Buy', company: 'Infosys', shares: 20, price: 1390 },
  { date: '2026-11-15', type: 'Buy', company: 'Reliance', shares: 8, price: 2840 },
]

function Transactions() {
  return (
    <>
      <h2 className="page-heading">Transactions</h2>
      <p className="page-description">Example purchase activity for your sample portfolio.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Company</th>
              <th>Shares</th>
              <th>Price per share</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={`${transaction.company}-${transaction.date}`}>
                <td>{transaction.date}</td>
                <td>{transaction.type}</td>
                <td>{transaction.company}</td>
                <td>{transaction.shares}</td>
                <td>₹{transaction.price.toLocaleString('en-IN')}</td>
                <td>₹{(transaction.shares * transaction.price).toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default Transactions
