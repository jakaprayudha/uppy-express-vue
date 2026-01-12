const express = require('express')
const cors = require('cors')
const path = require('path')

const uploadRoutes = require('./routes/upload')

const app = express()
const PORT = 8000

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use('/', uploadRoutes)

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})