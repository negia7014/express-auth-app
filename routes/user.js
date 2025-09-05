const express = require("express");
const  router = express.Router();

// import controllers 
const {login,signup} = require("../Controllers/Auth");
 // mapping the controllers with router
const {auth, isStudent,isAdmin} = require("../middleware/auth")
 // mapping handler
router.post("/login", login)
router.post("/signup", signup)

// protected route -> jinke pass role hai uske pass hee access control hai 
router.get("/student", auth,isStudent,(req,res)=>{
    res.json({
        success:true,
        message:"Welcome to the protected route for students"
    });
});

// protected route for admin
router.get("/admin",auth,isAdmin,(req,res)=>{
    res.json({
        success:true,
        message:"Welcome to the Admin Route "
    })
})
module.exports = router; 


