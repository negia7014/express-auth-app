// create instance of mongooose
const mongoose = require("mongoose");
 // load the env file and store in process
require('dotenv').config();

exports.dbconnect = ()=>{
    mongoose.connect(process.env.MONGODB_URL
    ).then(()=>{
        console.log("DB Connection Successfully")
   }).catch((err)=>{
        console.log("DB Connection Issues")
        console.error(err);
        process.exit(1);
   })
}

