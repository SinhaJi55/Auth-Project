import mongoose from 'mongoose'
const userschema = new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    profileImg:String,
    createdat:{
        type:Date,
        default:Date.now,
    }
})
export const users=mongoose.model("Authenticate",userschema);