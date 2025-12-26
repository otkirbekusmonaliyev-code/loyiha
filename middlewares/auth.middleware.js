require('dotenv').config()
const jwt = require('jsonwebtoken')
const { User } = require('../models/users.model.js')
const SECRET_KEY = process.env.SECRET_KEY

const checkToken = async (req, res, next) =>{
    let token = req.headers['authorization']

    if(!token) return res.json({
      message: 'Unauthorized',
		  statusCode: 401,
    })

    token = token.split(' ')[1]
    const data = jwt.verify(token, SECRET_KEY)

    const isExist = await User.findOne({_id: data._id})
    
    if (!isExist)
		return res.json({
			status: 401,
			message: 'User does not exist',
		})
    req.user = data

	next()

}

module.exports = {
  checkToken
}