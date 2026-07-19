const mongoose=require("mongoose");
const userSchema = mongoose.Schema({
    email:{
        type:String,
        required:[true,"Please add the E-mail"]
    },

    username:{
        type:String,
        required:[true,"Please add the username"]
    },
    password:{
        type:String,
        required:[true,"Please add the password"]
    }
},
{
    timestamps:true,
})

module.exports = mongoose.model("User",userSchema);