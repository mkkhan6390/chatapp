const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const controller = require('../controllers/chat')
 
router.post('/message', auth.isloggedin, controller.sendmessage)
router.get('/history', auth.isloggedin, controller.chathistory)

module.exports = router