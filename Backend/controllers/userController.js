const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser= asyncHandler(async(req,res)=>{
    const {email,username,password} = req.body;
    if(!email|| !username || !password){
        res.status(400);
        throw new Error("All fields are empty");
    }

    const userAvailable = await User.findOne({email});
    if (userAvailable){
        res.status(400);
        throw new Error("User already registered");
    }

    const hashedPassword = await bcrypt.hash(password,10);
    console.log("Hashed Password: ",hashedPassword);
    const user= await User.create({
        email,
        username,
        password:hashedPassword,
    });

    console.log(`User created ${user}`)
    if(user){
        res.status(201).json({
            _id:user.id,
            email:user.email
        })
    } else{
        res.status(400);
        throw new Error("User data is not valid");
    }
    res.json({message:"Register the user"});
}
)


const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body; 

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required");
  }

  const user = await User.findOne({ email });


  if (!user) {
    res.status(404); 
    throw new Error("No such email found. Please register with a new email.");
  }

  
  const isPasswordMatch = await bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    res.status(401);
    throw new Error("Password is incorrect.");
  }

  const accessToken = jwt.sign(
    { user: { username: user.username, email: user.email, id: user.id } },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "20m" }
  );

  return res.status(200).json({ accessToken });
});


const deleteUser = asyncHandler(async (req, res) => {
  const userId = req.user.id; // coming from validateToken middleware

  const deletedUser = await User.findByIdAndDelete(userId);

  if (!deletedUser) {
    res.status(404);
    throw new Error("User not found");
  }

  res.status(200).json({ message: "Account deleted successfully" });
});


module.exports={registerUser,loginUser, deleteUser};