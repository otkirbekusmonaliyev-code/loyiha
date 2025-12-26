const {Post} = require("../models/posts.model.js")
const {User} = require("../models/users.model.js")

const CREATE_POST = async (req, res) => {
let reqBody = req.body.body
  reqBody = JSON.parse(reqBody)


  const { title, body } = reqBody;
  const userId = req.user._id;

    const newPost = await Post.create({
        title,
        body,
        img_name: "/uploads/" + req.imgName,
        user: userId
    })
    await User.findByIdAndUpdate({ _id: userId }, { $push: { posts: newPost } });

    return res.json({
        message:"Success",
        data: newPost
    })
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
  const { id } = req.params.id;
  await Post.findByIdAndDelete(id);
  await User.findByIdAndUpdate(req.user._id, { $pull: { posts: id } });
  return res.json({
    message: "deleted",
  });
};

const UPDATE_POST = async (req, res) => {
  const { id } = req.params.id;
  const { title, body } = req.body;
  const data = await Post.findByIdAndUpdate(id, { title, body }, { new: true });
  res.json({
    message: "Successfully updated",
    data: data,
  });
};

const GET_ONE= async (req, res) => {
    const data = await Post.findById(req.user._id).populate({path: "posts", options: {strictPopulate: false}}).exec()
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