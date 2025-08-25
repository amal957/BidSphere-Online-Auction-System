const express=require('express')
const { register, login } = require('../controllers/authcontroller')

const router=express.Router()

router.get('/',(req,res)=>{
    res.send("Authentication Page")
})

router.post('/register',register)
router.post('/login',login)

module.exports=router