import mongoose from "mongoose";


const connectDB =  async () => {
    try{
        await mongoose.connect("mongodb://localhost:27017/chatApp");
        console.log("MongoDB connected successfully!")
    }catch(error){
        console.log("Mongo connection failed!");
        process.exit(1)
    }
};

export default connectDB;