const express = require('express')
const cors = require('cors')
const router = require('./routes/router')
require('dotenv').config()
require('./Db/dbConnection')

// create express server
const server=express()

// enable cors server
server.use(cors())

// use default middlewares
server.use(express.json())
server.use('/uploads',express.static('./uploads'))

// use router
server.use(router)

// create port for server
const PORT = process.env.PORT || 3000

server.listen(PORT,()=>console.log("server running in " ,PORT))

// server.get('/',(req,res)=>{
//     res.status(200).send(`<h1 style="color:'red'">server running and waiting for client request</h1>`)
// })

