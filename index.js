require('dotenv').config()
const  express =  require('express');
const app = express();

const port = 3000;

app.get('/',(req, res)=>{
    res.send("hello word")
})

app.get('/login', (req, res)=>{
    res.send("<h1>You are login successfully!</h1>")
})

POrt = process.env.Port
app.listen(POrt,()=>{
    console.log(`your server is running on localhost:${POrt}`)
})


