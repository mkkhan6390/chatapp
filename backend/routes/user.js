const express = require('express')
const router = express.Router()
const path = require('path')
const multer = require('multer')

 
const controller = require('../controllers/user')
const auth = require('../middleware/auth')

const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, path.join(__dirname, '../public/images'))
    },
    filename:function(req, file, cb){
        const name = Date.now() + '-' + file.originalname;
        cb(null, name)
    }
})

const upload = multer({storage:storage})

router.get('/register', auth.isloggedout, controller.registerLoad)
router.post('/register', upload.single('image'), controller.register)

router.get('/login', auth.isloggedout, controller.loginLoad)
router.post('/login', controller.login)

router.get('/logout',auth.isloggedin, controller.logout)

router.get('/dashboard', auth.isloggedin, controller.dashboard)

module.exports = router