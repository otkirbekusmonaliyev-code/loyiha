const {Post} = require("../models/posts.model.js")
const {User} = require("../models/users.model.js")

const CREATE_POST = async (req, res) => {
  let reqBody = req.body.body
  reqBody = JSON.parse(reqBody)

  const { title, body } = reqBody;
  const userId = req.user._id;
  const newData = await Post.create({
    title,
    body,
    img_name: "/uploads/" + req.imgName,
    user: userId,
  });
  await User.findByIdAndUpdate({ _id: userId }, { $push: { posts: newData } });
  return res.json({
    message: "Success",
    data: newData,
  });
}

const GET_POSTS = async (req, res) => {
  const data = await Post.find();
  if(!data) return res.json({
    status: 404,
    message: "Posts not found or required"
  })
   return res.json({
    message: "Success",
    data: data,
  });
};

const DELETE_POST = async (req, res) => {
  const { id } = req.params;
  await Post.findByIdAndDelete(id);
  await User.findByIdAndUpdate(req.user._id, { $pull: { posts: id } });
  return res.json({
    message: "deleted",
  });
};

const UPDATE_POST = async (req, res) => {
  const { id } = req.params
  const { title, body } = req.body
  const data = await Post.findByIdAndUpdate(id, { title, body }, { new: true })

  return res.json({
    message: "Successfully updated",
    data
  })
}

const GET_ONE= async (req, res) => {
  const { id } = req.params
    const data = await Post.findById(id).populate('')

    if (!data) return res.json({
            status: 404,
            message: "Post not found"
        })

    return res.json({
        message: "Success",
        data: data
    })
}

module.exports = {
  CREATE_POST,
  GET_POSTS,
  DELETE_POST,
  UPDATE_POST,
  GET_ONE
}