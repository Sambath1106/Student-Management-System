require('dotenv').config();
const express  = require('express');
const pool = require('./Configs/db');

const app = express();

app.use(express.json());

const studentRouter = require('./Routes/studentMangement');
app.use('/students', studentRouter);

// app.use(cors());
app.get('/',(req,res)=>{
    res.send('hello world');
});
const DATAbase = async () =>{
    try{
        const resufl = await pool.query("SELECT NOW()");
        console.log(resufl.rows);
        console.log("Server is Connection.")
    }catch(err){
        console.error(err);
        console.log("Database is not connection");
    }
}
DATAbase();

const PORT = 5000;

app.listen(PORT,()=>{
    console.log(`SERVER is Runing on http://localhost:${PORT}`);
});



///// I don't create a database table yet ....