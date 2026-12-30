import express from 'express';

const app = express();



app.get('/health',(req,res)=>{

    res.send('<h1>every thing is running smooth');
})

app.listen(8080,()=>{
    console.log('server is running of port 8080');
})  