import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/messenger_db');
        
        console.log(" Local MongoDB connected successfully");
        console.log(" Database:", mongoose.connection.name);
        console.log(" Address:", mongoose.connection.host);
    } catch (error) {
        console.error(" MongoDB connection error:", error.message);
        process.exit(1);
    }
};

/*import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection Error:", error.message);
    }
};*/