const { hashPassword, comparePassword } = require("../helper/authHelper")
const authModel = require("../models/authModel")
const jwt=require("jsonwebtoken")
const createNewUserController=async (req,res)=>{
    try
    {
        let {name,email,password,address,answer,phone}=req.body
        if(!name)
            return res.send({Error:"Name is required"})
        if(!email)
            return res.send({Error:"Email is required"})
        if(!password)
            return res.send({Error:"Password is required"})
        if(!phone)
            return res.send({Error:"Phone is required"})
        if(!address)
            return res.send({Error:"Address is required"})
        if(!answer)
            return res.send({Error:"Answer is required"})
        let existinguser=await authModel.findOne({email})
        if(existinguser)
        {
            res.status(200).send({
                success:true,
                message:"User already exists"
            })
        }
        const hashedPassword=await hashPassword(password)
        const user=await new authModel({name,email,password:hashedPassword,phone,address,answer}).save()
        res.status(201).send({
            success:true,
            message:"New user created successfully",
            user
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while creating new user",
            error
        })
    }
}

const loginController=async (req,res)=>{
    try{
        const {email,password}=req.body
        if(!email || !password)
        {
            return res.send({Error:"Invalid Email or Password"})
        }
        const user=await authModel.findOne({email})
        if(!user)
        {
            res.status(404).send({
                success:false,
                message:"Email is not registered"
            })
        }
        const match=await comparePassword(password,user.password)
        if(!match)
        {
            res.status(404).send({
                success:false,
                message:"Invalid Password"
            })
        }
        let token=jwt.sign({_id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"})
        res.status(201).send({
            success:true,
            message:"Login Successful",
            user:{
                name:user.name,
                email:user.email,
                password:user.password,
                phone:user.phone,
                address:user.address,
                answer:user.answer,
                role:user.role
            },
            token
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while login user",
            error
        })
    }
}

module.exports={createNewUserController,loginController}