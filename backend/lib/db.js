import mongoose from "mongoose";

export const connectDB = async () => {

    try{

        mongoose.connection.on("connected", () => {

            console.log("Database Connected Successfully");

        });

        await mongoose.connect(process.env.MONGODM_URI);
    }
    catch(err){
        console.error(err);
    }
    
}