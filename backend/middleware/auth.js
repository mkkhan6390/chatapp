const isloggedin = async (req, res, next) => {
    
    try {
        console.log(req.session.user)
        if (!req.session || !req.session.user) {
            return res.redirect('/user/login')
        }

        return next()
    } catch (error) {
        console.log(error)
    }
}

const isloggedout = async (req, res, next) => {
    
    try {
        if (req.session && req.session.user) {
            return res.redirect('/user/dashboard')
        }

        return next()
    } catch (error) {
        console.log(errosr)
    }
}

module.exports = {isloggedin, isloggedout}