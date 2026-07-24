import mongoose from "mongoose";

export const connectDB =async ()=>{
    await mongoose.connect("mongodb+srv://shubhpandey0507_db_user:cFXFUOTlLTOix3y4@cluster0.lmfasrd.mongodb.net/RealState")
    .then(()=>{
        console.log("DB succesfully connected");
    })
}