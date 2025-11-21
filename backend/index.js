//imports
const mongoose = require('mongoose')
const express = require('express')
const http = require('http')
const bodyparser= require('body-parser')
const session = require('express-session')
const socket = require('socket.io')
//db settings
mongoose.connect('mongodb://localhost:27017/chatapp')
const usermodel = require('./models/user')

const user = require('./routes/user')
const chat = require('./routes/chat')

const app = express()
const server = http.createServer(app)
const io = socket(server)
const room = io.of('room-space')

room.on('connection', async socket => {
    console.log('New room created', socket.id)
    const user_id = socket.handshake.auth.token;

    await usermodel.updateOne(
        { _id: user_id },
        { $set: { is_online: true }}
    );

    socket.on('disconnect', async ()=>{
        console.log('Room Closed', socket.id)

        await usermodel.updateOne(
            { _id: user_id },
            { $set: { is_online: false }}
        );
    })
})

//middleware settings
app.use(bodyparser.json())
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'))
console.log('secret:',process.env.SESSION_SECRET)
app.use(session({ secret:process.env.SESSION_SECRET}))

//views settings
app.set("view engine", "ejs");
app.set("views", "./views"); 

//routes
app.use('/user', user)
app.use('/chat', chat)

//main
server.listen(5000, ()=>{
    console.log("Server Started")
})