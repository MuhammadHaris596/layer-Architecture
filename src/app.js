const express = require('express')
const cors  = require('cors')

const config = require('./config')


const app = express()

const apiRoutes = require('./routes/index.routes')


app.use(cors({
    origin : config.cors.origin ,
    credentials : config.cors.credentials,
    methods  : config.cors.methods
}))


//Body Parse middleware

app.use(express.json({limit : "10mb"}))
app.use(express.urlencoded({extended : true , limit : "10mb"}))


app.use(config.api.prefix,apiRoutes)



module.exports = app