require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Route = require('./Routes/route.js')

const app = express();


const Port = 5000;


//Middleware

app.use(express.json());
app.use(cors());
app.use('/api/content', Route);

//MongoDb Connection

mongoose.connect(process.env.MONGODB_URI).then(() => {

    // console.log(`MongoDB connected: ${process.env.MONGODB_URI}`);
    
    console.log(`DB name: ${mongoose.connection.db.databaseName}`); 
    app.listen(Port, () => {
    console.log(`Server is running on port: ${Port}` );
});
}).catch((error) => {
        console.log("MongoDB connection failed:", error.message);
        process.exit(1);
    })


app.get("/api/health", (req, res) => {
    res.json({status: "ok"}) ;
});

