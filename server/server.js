const express = require("express"); // a framework for building api and servers being required 
const app = express(); // now we calling the express module
const cors = require("cors"); // a security feature that determines how resources can be used from another webpage;
const bodyparser = require("body-parser");
const pool = require("./db"); //this is the database connection

app.use(express.json());// tells express tp parse incoming json so we can access with req.body 
app.use(cors());//express can use cors
app.use(bodyparser.json());
app.options("*", cors()); // allow preflight requests for all routes


app.use(cors({
    origin: "http://localhost:3000",  // allow React dev server
    methods: ["GET", "POST"],         // allow GET and POST
    allowedHeaders: ["Content-Type"]  // allow headers
  }));
// route 

app.post("/upload", async(req,res)=>{
    try {
       const {name,email} =req.body;
        const newData = await pool.query(
            'INSERT INTO snitch(name,email) VALUES ($1,$2) RETURNING *',[name,email]
        )
        res.status(201).json(newData.rows[0])
    } catch (error) {
        console.error("error executing querry",error)
        
    }
})


const PORT = process.env.PORT || 5050
app.listen(PORT,()=>{
    console.log(`port is runnin on port ${PORT}`)
})