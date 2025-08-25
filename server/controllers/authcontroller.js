const User=require('../models/User')
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')

exports.register= async(req,res)=>{
    const {username,email,password}=req.body
    const hashedPassword=await bcrypt.hash(password,10)

    try{
       const user=await User.create({username,email,password:hashedPassword});
       res.status(201).json({message:'User registered'})
    }
    catch(err){
       res.status(400).json({err:'Username already exists'})
    }
}

exports.login=async(req,res)=>{
    const {email,password}=req.body
    const user=await User.findOne({email})

    if(!user) return res.status(401).json({error:"User not found"})

    const isMatch=await bcrypt.compare(password,user.password)
    if(!isMatch) return res.status(401).json({error:"Invalid credentials"})

    const token =jwt.sign({ userId:user._id,role:user.role},
        process.env.JWT_SECRET,{expiresIn:'1h'}
    )
    res.json({token,role:user.role})
}