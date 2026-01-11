const userModel = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

async function registerUser(req, res){
   const {username, email, password, fullName:{firstName, lastName}} = req.body

   const isUserAlreadyExists = await userModel.findOne({
       $or: [
        {username},
        {email}
       ]
   })
   if(isUserAlreadyExists){
    return res.status(409).json({message: "Username or email already exists"})
   }

   const hash = await bcrypt.hash(password, 10)
   const newUser = await userModel.create({
    username,
    email,
    password: hash,
    fullName:{firstName, lastName}
   })

   const token = jwt.sign({
    id: newUser._id,
    username: newUser.username,
    email: newUser.email,
    role: newUser.role
   
   }, process.env.JWT_SECRET,{expiresIn: '7d'})
   res.cookie('token', token,{
    httponly: true,
    secure:true,
    maxAge: 7*24*60*60*1000

   })
   res.status(201).json({
    message: "User registered successfully",
    user:{
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        fullName: newUser.fullName,
        role: newUser.role,
        addresses: newUser.addresses
    
    }
   })

}

async function loginUser(req, res){

    const {username, email, password}= req.body

    const user = await userModel.findOne({ $or:[{email},{username}]}). select('+password')

    if(!user){
        return res.status(401).json({message: "Invalid credentials"})
    }
    const isMatch = await bcrypt.compare(password, user.password || '')
    if(!isMatch){
        return res.status(401).json({message: "Invalid credentials"})
    }

    const token = jwt.sign({
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
    }, process.env.JWT_SECRET,{expiresIn: '7d'})

    res.cookie('token', token,{
        httpOnly: true,
        secure: true,
        maxAge: 7*24*60*60*1000
    })
    return res.status(200).json({
        message: "Login successful",
        user:{
            id: user._id,
            username: user.username,
            email: user.email,
            fullName: user.fullName,
            role: user.role,
            addresses: user.addresses
        }
    })
}

async function getCurrentUser(req, res) {
    return res.status(200).json({
        message: "Current user fetched successfully",
        user: req.user
    });
}

module.exports = {
    registerUser,
    loginUser,
    getCurrentUser
}