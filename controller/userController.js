const jwt = require("jsonwebtoken");
const users = require("../Models/userModel");

exports.registerController = async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      res.status(406).json("User already registered");
    } else {
      const newUser = new users({ username, email, password });
      await newUser.save();
      res.status(200).json({ message: "user added successfully", newUser });
    }
  } catch (error) {
    res.status(401).json(error);
  }
};

exports.loginController = async (req, res) => {
  const { email, password } = req.body;
  try {
    const existingUser = await users.findOne({ email, password });
    if (existingUser) {
      const token = jwt.sign(
        { userId: existingUser._id },
        process.env.JWT_PASSWORD
      );
      res.status(200).json({ user: existingUser, token });
    } else {
      res.status(404).json("Invalid email/password");
    }
  } catch (error) {
    res.status(401).json(error);
  }
};

exports.updateUserProfileController = async (req, res) => {
  const userId = req.userId;
  try {
    const {   username, email, password, github, linkedin, profilePic } =
      req.body;
    const uploadImage = req.file ? req.file.filename : profilePic;
    // console.log("req.body",username,email,password)

    const updatedUser = await users.findByIdAndUpdate(
      { _id: userId },
      { username, email, password, github, linkedin, profilePic: uploadImage },
      { new: true }
    );

    await updatedUser.save()
    res.status(200).json({message:"user updated sucessfully:",userDetails:updatedUser});
    console.log(updatedUser)
  } catch (error) {
    console.log("error to update user profile (userController.js) : ", error);
    res.status(401).json(error)
  }
};
