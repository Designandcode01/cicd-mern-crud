import mongoose from 'mongoose'
import dotenv from 'dotenv';
dotenv.config()



async function connectDB() {

    try {
         await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB database is connected")
    } catch (error) {
        console.error({message: "Database connection is failed"});
    }
   
}


export default connectDB;