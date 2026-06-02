import dotenv from "dotenv";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import User from "./src/models/User.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});