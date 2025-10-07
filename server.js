const express = require('express')
const app = express()
const PORT = 4578

app.use(express.json())

const weatherRoute = require('./route')

app.use(weatherRoute)

app.listen(PORT,()=>{
    console.log(`Server is running on port:${PORT} yeahhhhhhh Boiiiiiii`);
})