import cors from 'cors'
import express from 'express'

const app = express()
const port = 5000

app.use(
  cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  }),
)
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ message: 'WealthWise server is running successfully' })
})

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err)
  }

  console.error(err)
  res.status(500).json({ message: 'Something went wrong on the server.' })
})

app.listen(port, () => {
  console.log(`WealthWise server is running at http://localhost:${port}`)
})
