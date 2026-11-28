import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'

const companies = {
  TCS: { name: 'Tata Consultancy Services', currentPrice: 3850 },
  INFY: { name: 'Infosys', currentPrice: 1480 },
  RELIANCE: { name: 'Reliance Industries', currentPrice: 2920 },
}

const investmentSchema = z.object({
  symbol: z.enum(['TCS', 'INFY', 'RELIANCE']),
  shares: z.coerce.number().int().positive('Enter a whole number greater than zero.'),
  averagePrice: z.coerce.number().positive('Enter a price greater than zero.'),
})

function AddInvestment({ onAddInvestment }) {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(investmentSchema),
    defaultValues: { symbol: 'TCS', shares: '', averagePrice: '' },
  })

  function submitInvestment(values) {
    onAddInvestment({
      ...values,
      name: companies[values.symbol].name,
      currentPrice: companies[values.symbol].currentPrice,
    })
    navigate('/portfolio')
  }

  return (
    <>
      <h2 className="page-heading">Add investment</h2>
      <p className="page-description">Add a sample holding to your portfolio.</p>
      <form className="form-card" onSubmit={handleSubmit(submitInvestment)}>
        <label className="form-field">
          Company
          <select {...register('symbol')}>
            <option value="TCS">TCS</option>
            <option value="INFY">Infosys</option>
            <option value="RELIANCE">Reliance</option>
          </select>
          {errors.symbol && <span className="field-error">{errors.symbol.message}</span>}
        </label>
        <label className="form-field">
          Number of shares
          <input min="1" step="1" type="number" {...register('shares')} />
          {errors.shares && <span className="field-error">{errors.shares.message}</span>}
        </label>
        <label className="form-field">
          Purchase price per share (₹)
          <input min="0.01" step="0.01" type="number" {...register('averagePrice')} />
          {errors.averagePrice && (
            <span className="field-error">{errors.averagePrice.message}</span>
          )}
        </label>
        <button className="button" type="submit">Save investment</button>
      </form>
    </>
  )
}

export default AddInvestment
