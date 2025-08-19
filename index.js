const express=require('express');
const app=express();
app.get('/gree',(request,response)=>
{
    response.send('Hello world');
})



app.listen(3002);