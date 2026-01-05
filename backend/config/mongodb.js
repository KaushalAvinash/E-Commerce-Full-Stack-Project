import mongoose from "mongoose";


const connectDB = async () => {

  mongoose.connection.on("connected", () => {
    console.log("MongoDB connected successfully");
  });
  try{
    await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`) 
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
}

export default connectDB;