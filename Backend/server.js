const express= require("express");
const app=express();
const connectDb=require("./config/dbConnection");
const dotenv= require("dotenv");
const errorHandler=require("./middleware/errorHandler")
const cors = require("cors");
dotenv.config();

connectDb();

const port = process.env.PORT || 5000;

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ["http://localhost:5173"];

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

app.use(express.json());
app.use("/api/user",require("./routes/userRoutes"));
app.use("/api/movies",require("./routes/movieRoutes"));
app.use("/api/wishlist",require("./routes/wishlistRoutes"));
app.use(errorHandler);

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})