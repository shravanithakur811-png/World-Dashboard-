const express = require('express')
const cors = require('cors')
require('dotenv').config()
const dbconn = require('./config/db')
const worldRoute = require('./routes/worldRoute')


const app = express()
const port = process.env.PORT || 7000

app.use(express.json())
app.use(cors())



app.use('/', worldRoute)



app.listen(port , ()=>{
    console.log(`server started on port :${port}`)
});

// http://localhost:7000/totalPopulation
// http://localhost:7000/topTenPopCountry