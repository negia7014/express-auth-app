const bcrypt = require("bcrypt");
const User = require("../models/user");
const jwt = require("jsonwebtoken");
require("dotenv").config()
// signup Route Handler 
exports.signup = async(req,res)=>{
    // For Signup
    // first we need to fecth data from request
    // then check if user already exist or not 
    //if exist then return it with bad status
    // if user does not exist then hash the password means encypt the password
    // then entry the user in db
    try{
        // fetch or get the data  from request
        const{name,email,password,roles}=req.body;
        // checked if user already exist 
        const existUser =    await User.findOne({email});
        if(existUser){
            return res.status(400).json({
                success:false,
                message:'User  Already Exist '
            })
        }
        // secure password 
        let hashedPassword;
        try{
        hashedPassword = await bcrypt.hash(password, 10) // hashing is a asynchronous operationonous
        }catch(err){
           return res.status(500).json({
                success:false,
                message:"Error occur in hashing password",

            })
           }
            // create  entry for user in db
            const user = await User.create({name,email,password:hashedPassword,roles});
            return res.status(200).json({
                success:true,
                message:"Users Entry Successfully in DB"
            });
        }catch(err){
        console.error(err);
        return res.status(500).json({
            success:false,
            message:"User can not be registered, Please try again later"
        })
    }
}
        
// for login 
//  first we need to get the data from req
// then validate the email and password if user does not enter but login
// then check if user is signup or not
// verfiy the password and if true then generate token


exports.login = async (req,res)=>{
    try{
        // fetch the data from req
        const{email,password} = req.body;
        // validation on email and password
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"field can-not be empty"
            })
        }
        // check user signup or not
        var user = await User.findOne({email});
        // if user not signup
        if(!user){
           return  res.status(401).json({
                success:false,
                message:"please Signup First",
            });
        }
            //verify password and generate JWT TOKEN
            const payload = {
                email:user.email,
                id: user._id,
                
            }
            if(await bcrypt.compare(password,user.password)){
                // when password match then generate token 
                const token =jwt.sign(payload,process.env.JWT_SECRET,{
                    expiresIn:"3h",
                });
                // User is not pure js obj but it look like so we need to convert it into object 
                user = user.toObject();
                user.token = token;
                // to security we exclude password in user when we pass user in req to server
                user.password=undefined;

                const option = {
                    expires: new Date(Date.now()+3*24*60*60*1000),
                    httpOnly:true,
                }
                 // give cookies wiht response 
                return res.cookie("token",token,option).status(200).json({
                    success:true,
                    token,
                    user,
                    message:"User Logged In Successfully"
                 });
            }
            else{
                // password do not match
               return res.status(401).json({
                    success:false,
                    message:"Password Incorrect"
                })
            }

        }
    
    catch(err){
        return  res.status(401).json({
            success:false,
            message:"User can-not be login "
        })
    }
}