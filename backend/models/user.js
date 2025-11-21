const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    last_seen:{
        type:String
    },
    is_online:{
        type:Boolean,
        default:false
    }
})

module.exports = mongoose.model('user', userSchema)