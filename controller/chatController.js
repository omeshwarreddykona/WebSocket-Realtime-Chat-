import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const secret = process.env.secret;


export default {

    async registerUser(req,res){
        try{
            const username = req.body.username;
            const password = req.body.password;
            if(!username){
                res.json({code : 400, message: "Please enter the username"})
            }
            if(!password){
                res.json({code : 400,message : "please enter the password"})
            }
            let existingUser  = await User.findOne({username:username});
            if(existingUser){
                return res.json({code : 400, message:"user already exists"})
            }

            let hashpassword = await bcrypt.hash(password,10);
            let user = await User.create({username,password:hashpassword});
            if(user){
                return  res.json({code : 201,message:"User registered successfully"})
            }
        }catch(error){
            throw {code : 500, message : error.message}
        }
    },

    async loginUser(req,res){
        try{
        const username = req.body.username;
        const password = req.body.password;
        if(!username){
            res.status(400).json({success:false,message:"Please enter the username"})
        }
        if(!password){
            res.status(400).json({success:false,message:"please enter the password"})
        }
        let user = await User.findOne({username : username});
        if(!user){
            res.status(404).json({success:false,message:"User not found"})
        }
        let compare = await bcrypt.compare(password,user.password);
        if(!compare){
            res.status(400).json({success:false,message: "wrong password"})
        }
        let token = jwt.sign({id : user._id,username:user.username},secret,{expiresIn : "1d"}) ;
        if(token){
            return res.status(200).json({success:true,message:"User login successfully",token:token})
        }
    }catch(error){
        res.status(500).json({success:false,message:error.message})
    }
}
}