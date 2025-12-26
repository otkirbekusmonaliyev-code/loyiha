const { User } = require('../models/users.model.js')
const bcrypt = require('bcrypt')

const GET_USERS = async (req, res) => {
    const users = await User.find().populate("")
    if(!users) return res.json({
        status: 404,
        message: "Users not found or required"
    })

    return res.json({
        message: "Success",
        data: users
    })
}

const POST_USER = async (req, res) => {
    const {name, phone, age, password} = req.body

    const newUser = await User.create({
        name,
        phone,
        age,
        password: bcrypt.hash(password, 12)
    })

    await newUser.save()

    return res.json({
        message: "Success",
        data: newUser
    })
}

const UPDATE_USER = async (req, res) => {
    const data = req.body
    const _id = req.user._id

    const updateUser = await User.findByIdAndUpdate({_id}, data)
    if(!updateUser) return res.json({
        status: 404,
        message: "User not found"
    })

    return res.json({
        message: "Successfully updated",
        data: await User.findById(_id)
    })
}

const DELETE_USER = async (req, res) => {
    const id = req.params.user_id

    let data = await User.findById(id)

    if(!data) return res.json({
        status: 404,
        message: "User does not exist or already deleted!"
    })
    
    let result = await User.findByIdAndDelete(id) 

    return res.json({
        message: "Successfully deleted",
        data: result
    })
}

const GET_ME= async (req, res) => {
    const data = await User.findById(req.user._id).populate({path: "posts", options: {strictPopulate: false}}).exec()
    if(!data) return res.json({
        message: "User not found"
    })

    return res.json({
        message: "Success",
        data: data
    })
}

module.exports = {
	GET_USERS,
    POST_USER,
    UPDATE_USER,
    DELETE_USER,
    GET_ME
}
