const chatmodel = require('../models/chat')
const usermodel = require('../models/user')

const sendmessage = async (req, res) => {

    const message = new chatmodel({
            sender_id:req.body.senderId,
            receiver_id:req.body.receiverId,
            message:req.body.message
    })
    
    await message.save()

    await req.app.get("io").of("/room-space").to(req.body.receiverId).emit("newMessage", {
        sender_id:req.body.senderId,
        receiver_id:req.body.receiverId,
        message:req.body.message
    });

    return  res.json({ success: true });
}

const chathistory = async (req, res) => {
    const receiver_id = req.query.rid
    const sender_id = req.query.sid

    const receiver = await usermodel.findOne({_id:receiver_id})
    const history = await chatmodel.find({
            $or: [
                { sender_id: sender_id, receiver_id: receiver_id },
                { sender_id: receiver_id, receiver_id: sender_id }
            ]
        }).sort({ createdAt: 1 });
    console.log(history[0])
    return res.render('chat', {messages:history, chatUser:receiver, currentUserId:sender_id})
}

module.exports = {chathistory, sendmessage}