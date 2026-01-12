import express from 'express';
import 'dotenv/config';
import cors from 'cors';

const PORT  = process.env.PORT || 5000;
const app = express()
app.use(cors())
app.use(cors())


app.get('/',(req,res) => {
    res.json({message: 'Server is running'})
})
app.get('/api',(req,res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        service: 'blog-api'
    })
})
app.get('/api/gealth',(req,res) =>{
    res.send({database: 'not connected ,server:up'})
})
app.get('/api/test/:name',(req,res) => {
    res.send({hello: "name",timeStamp: '...'})
})

app.listen(PORT,() => {
    console.log(`Example app listening on port ${PORT}`);
    
})