const {User} = require('../models/users.model.js')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const SECRET_KEY = process.env.SECRET_KEY

const REGISTER = async (req, res)=> {
    const {name, age, phone, password} = req.body

    if(!(name && age && phone && password)) return res.json({
        status: 404,
        message: "All fields are required"
    })

    const newUser = await User.create({
        name,
        age,
        phone,
        password: await bcrypt.hash(password, 12)
    })

    return res.json({
        message: "Successfully registered",
        data: newUser
    })
}

const LOGIN = async (req, res) => {
    const { phone, password } = req.body
    let foundUser = await User.findOne({ phone })

    if(!foundUser) return res.json({
        status: 404,
        message: "User not found"
    })

    const isCorrectPassword = bcrypt.compare(password, foundUser.password)

    if(!isCorrectPassword) return res.json({
        status: 404,
        message: "Wrong password"
    })
    const payload = {
        _id: foundUser._id,
        phone: foundUser.phone,
        name: foundUser.name
    }

    const token = jwt.sign(
        payload,
        SECRET_KEY
    )

    return res.json({
        message: "Successfully logged in",
        token
    })
}

module.exports = {
	LOGIN,
	REGISTER
}