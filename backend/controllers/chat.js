const chatmodel = require('../models/chat')
const usermodel = require('../models/user')

const sendmessage = async (req, res) => {
    
}

const chathistory = async (req, res) => {
    const receiver_id = req.query.rid
    const sender_id = req.query.sid

    const receiver = await usermodel.findOne({_id:receiver_id})
    const history = await chatmodel.find({sender_id:sender_id, receiver_id:receiver_id})
    console.log(history[0])
    return res.render('chat', {messages:history, chatUser:receiver, currentUserId:sender_id})
}

module.exports = {chathistory, sendmessage}