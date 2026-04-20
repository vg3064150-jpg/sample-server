import mongoose from "mongoose";

const connectDB = async() => {
    console.log(process.env.MONGO_DB_URL);
    try {
        await mongoose.connect(process.env.MONGO_DB_URL); 
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}

export default connectDB;