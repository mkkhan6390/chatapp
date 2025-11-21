const mongoose = require('mongoose')

const chatSchema = new mongoose.Schema({
    sender_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    receiver_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    message: {
        type: String,
        required:true
    },
    status:{
        type:String,
        default:'unread'
    },
    received_time:{
        type:String
    },
    read_time:{
        type:String,
    }
},
{ timestamps: true }
)

module.exports = mongoose.model('chat', chatSchema)