const express = require('express')
const { database } = require('./config/database.js')
let path = require('path')
const authRoute = require('./routes/auth.route.js')
const postRoute = require('./routes/posts.route.js')
const userRoute = require('./routes/users.route.js')

const app = express()

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.use("/uploads", express.static(path.join(__dirname, "uploads")))

async function start(){
    await database()

    app.use('/auth', authRoute)
    app.use(postRoute)
    app.use(userRoute)

    app.listen(3000, () => console.log("http://localhost:3000"))
}

start()