import userModel from "../models/UserModel.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


const signup = async(req,res)=>{
    try{
         const {email,firstName,lastName,password} = req.body;
         if(!email || !firstName || !lastName || !password){
            return res.status(400).json({message:"All fields are required"})}
    
        const exist = await  userModel.findOne({email})
        if(exist){
           return res.status(409).json({ message: "User already exist" });
        }
        const hashPassword = await bcrypt.hash(password,10)
        const user = await userModel.create({
            firstName,lastName,email,password:hashPassword
        })
        return res.status(201).json({
          message: "Signup Successful",
          User: {
            name: `${user.firstName} ${user.lastName}`,
            email: user.email,
          },
        });
    }
    catch(error){
        return res.status(500).json({message:"Signup Error",error:{
            message:err.message
        }})
    }
}

const login = async(req,res)=>{
try{
          const {email,password} = req.body
          if(!email || !password) {
            return res.status(400).json({message:"All fields are required"})
          }
           const user = await userModel.findOne({email})
           if(!user){
            return res
              .status(401)
              .json({ message: "Invalid Credentials,Please try again" });
           }
           const isPasswordMatch = await bcrypt.compare(
             password,
             user.password
           );
           if (!isPasswordMatch) {
             return res
               .status(401)
               .json({ message: "Invalid Credentials,Please try again " });
           }
          const token = jwt.sign({_id:user._id,email:user.email},process.env.SECRET_KEY,{expiresIn:"1d"})
          res.cookie("token", token, {
            httpOnly: true,
            maxAge: 1 * 24 * 60 * 60 * 1000,
          });

           return res.status(200).json({
             message: "Login Successful",
             user: {
               name: `${user.firstName} ${user.lastName}`,
               email: user.email,
             },token});
}
catch(err){
    return res.status(500).json({message:"Login Error",error:err.message,
    })
}
}

const logout = async(req,res)=>{
   try{
         res.clearCookie("token",{
          httpOnly:true,
         })
         return res.status(200).json({message:"User Logout Successful"})
   }
   catch(err){
    return res.status(500).json({message:"Logout error",error:err.message});
   }
}

export { signup, login, logout };