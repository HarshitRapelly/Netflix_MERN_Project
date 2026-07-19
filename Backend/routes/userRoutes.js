const express = require("express");
const {registerUser,loginUser, deleteUser} =require("../controllers/userController");
const router=express.Router();
const validateToken = require("../middleware/validateTokenHandler");

router.post("/register",registerUser);
router.post("/login",loginUser);
router.delete("/delete", validateToken, deleteUser);
router.get("/me", validateToken, (req, res) => {
  res.json(req.user);
});

module.exports=router;
