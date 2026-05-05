const express = require('express')
const cors = require('cors')
const loginRouter = require('./routes/login')
const registerRouter = require('./routes/register')
const medicinesRouter = require('./routes/medicines')
const transactionRouter = require('./routes/transaction')
const searchcustomerRouter = require('./routes/searchcustomer')
const forgotpasswordRouter = require('./routes/forgotpassword')
const adminUpdateRouter = require('./routes/adminUpdate')

const app = express()
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send("Server is working")
})

app.use('/signin', loginRouter)
app.use('/register', registerRouter)
app.use('/medicines', medicinesRouter)
app.use('/transaction', transactionRouter)
app.use('/searchcustomer', searchcustomerRouter)
app.use('/forgotpassword', forgotpasswordRouter)
app.use('/adminUpdate', adminUpdateRouter)

app.listen(1300, () => {
  console.log("listening to 1300")
})