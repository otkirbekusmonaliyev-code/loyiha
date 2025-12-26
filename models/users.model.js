const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    phone: Number,
    password: {
        type: String,
        required: true
    },
    posts: [
        {
            type: mongoose.Types.ObjectId,
            ref: "posts" 
        }
    ] 
})

const User = mongoose.model("users", userSchema)

module.exports = {
    User
}