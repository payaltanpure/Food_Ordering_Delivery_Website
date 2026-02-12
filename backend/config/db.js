import mongoose from "mongoose";

export const connectDB = async () => {
    const uri = process.env.MONGO_URI || "your_mongodb_connection_string_here";
    try {
        await mongoose.connect(uri);
        console.log("DB Connected");
    } catch (err) {
        console.error("DB connection error:", err);
        process.exit(1);
    }
};

// Set your MongoDB connection string in `backend/.env` as `MONGO_URI`.
// Example: MONGO_URI="mongodb+srv://<user>:<password>@cluster0.example.mongodb.net/mydb"