import express from 'express'

import { routes } from './routes'
import { errorHandling } from './midllewares/error-handling'

const PORT = 5555
const app = express()
app.use(express.json())
app.use(routes)

app.use(errorHandling)

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))
