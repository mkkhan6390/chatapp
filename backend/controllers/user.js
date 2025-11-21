const bcrypt = require('bcrypt')
const usermodel = require('../models/user')

const registerLoad = async (req, res) => {
    try {
        console.log(1)
        return res.render('register')
    } catch (error) {
        console.log(error)
    }
}

const register = async (req, res) => {
    const hashed = await bcrypt.hash(req.body.password, 10)

    try {
        const user = new usermodel({
            name:req.body.name,
            email:req.body.email,
            image:'images/'+req.file.filename,
            password:hashed
        })
    
        await user.save()
        return res.render('register', {message:"Registered Successfully"})
        
    } catch (error) {
        console.log(error)
        if(error.message.includes('duplicate key'))
            return res.render('register', {error:"User Already registered"})

        return res.render('register', {error:"Something Went Wrong"})
    }
}

const loginLoad = async (req, res) => {
    try {
        return res.render('login')
    } catch (error) {
        console.log(error)
        return res.render('login', {error:error.message})
    }
}

const login = async (req, res) => {
    
    try {
        const user = await usermodel.findOne({email:req.body.email})

        if(user){
            const match = await bcrypt.compare(req.body.password, user.password)
            if(match){
                req.session.user = user
                // await usermodel.updateOne(
                //     { _id: user._id },
                //     { $set: { is_online: true }}
                // );
                return res.redirect('/user/dashboard')
            }else{
                console.log('wrong password')
                return res.render('login', {error:"Wrong Password"})
            }
        }else{
            console.log('user not found')
            return res.render('login', {error:"User Not found"})
        }
    } catch (error) {
        console.log(error)
        return res.render('login', {error:error.message})
    }
}

const logout = async (req, res) => {
    req.session.destroy()
    // await usermodel.updateOne(
    //     { _id: user._id },
    //     { $set: { is_online: false }}
    // );
    return res.redirect('/user/login')
}


const dashboard = async (req, res) => {
    try {
        const users = await usermodel.find({_id:{$nin:[req.session.user._id]}})
        console.log(users)
        return res.render('dashboard', {id:req.session.user._id, email:req.session.user.email, users:users})
    } catch (error) {
        console.log(error)
        return res.redirect('/user/login')
    }
}
module.exports = { registerLoad, register, loginLoad, login, logout, dashboard }