const express = require("express");
const app = express();

// load the env file and store cofig into process
require('dotenv').config();
const PORT = process.env.PORT || 4000

// parsing the value
app.use(express.json());

// import the routes and mount it 
const user = require("./routes/user");
const { dbconnect } = require("./config/database");
app.use("/api/v1", user)


// live the server
app.listen(PORT,()=>{
    console.log(`App is listening at ${PORT}`);
})
// db connecton

dbconnect();